import assert from 'node:assert/strict'

export async function settle(page) {
  await page.evaluate(async () => {
    await new Promise(resolve => requestAnimationFrame(resolve))
    await Promise.allSettled(document.getAnimations().map(animation => animation.finished))
  })
}

export async function testPicker(page) {
  const trigger = page.locator('#language')
  const menu = page.locator('#languages')
  const key = value => page.keyboard.press(value)
  const focused = () => page.evaluate(() => document.activeElement.value)
  await trigger.focus()
  await key('Enter')
  assert.equal(await focused(), 'auto')
  await key('ArrowDown')
  assert.equal(await focused(), 'nl')
  await key('End')
  assert.equal(await focused(), 'ja')
  await key('Home')
  await key('ArrowUp')
  assert.equal(await focused(), 'ja')
  await key('a')
  assert.equal(await focused(), 'auto')
  await key('Escape')
  assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
  assert.ok(await trigger.evaluate(node => document.activeElement === node))
  await key('Space')
  await key('Tab')
  await menu.waitFor({ state: 'hidden' })
  await trigger.click()
  await page.mouse.click(5, 5)
  assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
  assert.equal(await page.locator('#answers button:enabled').count(), 4)
}

export async function testDialogAlignment(page) {
  const actions = page.locator('#leave button')
  await settle(page)
  for (const index of [-1, 0, 1]) {
    if (index >= 0) await actions.nth(index).hover()
    await settle(page)
    const [keep, quit] = await actions.evaluateAll(buttons => buttons.map(button => {
      const box = button.getBoundingClientRect()
      const range = document.createRange()
      range.selectNodeContents(button)
      const text = range.getBoundingClientRect()
      return [box.height, box.y + box.height / 2, text.y + text.height / 2]
    }))
    assert.deepEqual(keep, quit)
  }
}

export async function testReviewMotion(page) {
  await settle(page)
  const samples = await page.evaluate(async () => {
    const [first, second] = document.querySelectorAll('details')
    const toggle = () => first.querySelector('summary').click()
    const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
    const y = () => Math.round(second.offsetTop)
    async function positions() {
      const values = [y()]
      toggle()
      const start = performance.now()
      do {
        await frame()
        values.push(y())
      } while (performance.now() - start < 420)
      return values
    }
    const opening = await positions()
    const closing = await positions()
    toggle()
    await frame()
    await frame()
    toggle()
    return [opening, closing]
  })
  const [opening, closing] = samples
  assert.ok(new Set(opening).size > 2, 'The review must expand across frames')
  assert.ok(new Set(closing).size > 2, 'The review must collapse across frames')
  assert.equal(opening[0], closing.at(-1))
  assert.equal(closing[0], opening.at(-1))
  await settle(page)
  assert.equal(await page.locator('details[open]').count(), 0)
  assert.equal(await page.locator('details:nth-child(2)').evaluate(node => Math.round(node.offsetTop)), opening[0])
}
