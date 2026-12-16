import assert from 'node:assert/strict'
import { chromium, firefox, webkit } from 'playwright'
import { AxeBuilder } from '@axe-core/playwright'
import { preview } from 'vite'
import { settle, testDialogAlignment, testPicker, testReviewMotion } from './motion.js'
import { languages, messages } from '../languages.js'
import { html, css, javascript } from '../questions.js'

const bank = [...html, ...css, ...javascript]
const sizes = [[390, 844], [768, 1024], [1440, 900]]
const server = process.env.BASE_URL ? null : await preview({
  preview: { host: '127.0.0.1', port: 0 }
})
const url = process.env.BASE_URL ?? server.resolvedUrls.local[0]

async function audit(page) {
  const { violations } = await new AxeBuilder({ page }).analyze()
  assert.deepEqual(violations.map(v => [v.id, v.nodes.map(n => n.target)]), [])
}

async function check(browser, width, height, locale) {
  const motion = locale === 'en-US' && width !== 768
  const context = await browser.newContext({
    locale, viewport: { width, height }, reducedMotion: motion ? 'no-preference' : 'reduce'
  })
  const page = await context.newPage()
  const engine = browser.browserType().name()
  const label = [engine, width, locale].join('-')
  const problems = []
  const $ = selector => page.locator(selector)
  const click = selector => $(selector).click()
  async function pickLanguage(value) {
    await click('#language')
    if (thorough) {
      assert.equal(await page.evaluate(() => document.getAnimations().length), 0)
      await audit(page)
    }
    assert.equal(await $('#language').getAttribute('aria-expanded'), 'true')
    await click('#languages [value="' + value + '"]')
    await page.waitForFunction(selected => document.querySelector('#languages [aria-checked=true]').value === selected, value)
    assert.equal(await $('#language').getAttribute('aria-expanded'), 'false')
    assert.equal(await $('#languages [aria-checked=true]').getAttribute('value'), value)
  }
  const t = key => messages[key][languages.indexOf(locale)]
  const thorough = engine === 'chromium' && width === 390 && locale === 'nl'
  page.setDefaultTimeout(5000)
  page.setDefaultNavigationTimeout(15000)
  page.on('console', message => {
    if (['warning', 'error'].includes(message.type())) problems.push(message.text())
  })
  page.on('pageerror', error => problems.push(error.message))
  page.on('response', response => {
    if (response.status() >= 400) problems.push(response.status() + ' ' + response.url())
  })
  page.on('request', request => {
    const target = new URL(request.url())
    if (target.protocol.startsWith('http') && target.origin !== new URL(url).origin) problems.push(target.href)
  })

  async function inspect(name) {
    await page.evaluate(() => document.fonts.ready)
    if (motion) await settle(page)
    const overflow = await page.evaluate(() => [...document.querySelectorAll('body *')].filter(el => {
      const rect = el.getBoundingClientRect()
      return rect.width && (rect.left < -1 || rect.right > innerWidth + 1)
    }).map(el => el.id || el.tagName))
    assert.deepEqual(overflow, [], label + ' ' + name + ' overflow: ' + overflow)
    if (process.env.CAPTURE && engine === 'chromium') {
      await page.screenshot({ path: 'records/' + label + '-' + name + '.png', fullPage: true })
    }
    if (thorough) await audit(page)
  }

  async function pick(right) {
    const prompt = await $('#question').textContent()
    const snippet = await $('#snippet code').textContent()
    const card = bank.find(q => q[locale][0] === prompt && (q.code ?? '') === snippet)
    assert.ok(card, prompt)
    const choices = await $('#answers code').allTextContents()
    assert.deepEqual(choices.toSorted(), card.options.toSorted())
    const index = choices.indexOf(card.options[right ? 0 : 1])
    assert.deepEqual(await $('#answers kbd').allTextContents(), ['A', 'B', 'C', 'D'])
    if (locale === 'ja') await $('#answers button').nth(index).click()
    else await page.keyboard.press('abcd'[index])
    assert.equal(await $('#answers button:disabled').count(), 4)
    assert.equal(await $('.correct code').first().textContent(), card.options[0])
    assert.ok((await $('#feedback').textContent()).includes(card[locale][1]))
  }

  try {
    await page.goto(url)
    assert.match(await page.title(), /[|] CodeQuiz$/, 'Expected CodeQuiz at ' + url)
    assert.equal(await $('html').getAttribute('lang'), locale)
    assert.equal(await $('#languages [aria-checked=true]').getAttribute('value'), 'auto')
    assert.equal(await $('#start').innerText(), t('start'))
    await inspect('start')
    await click('#rules')
    assert.equal(await $('#help-title').textContent(), t('rules'))
    await page.keyboard.press('Escape')
    await click('#scores')
    assert.equal(await $('#ranking-note').textContent(), t('empty'))
    await click('#ranking button')
    await click('#sound')
    assert.equal(await $('#sound').getAttribute('aria-pressed'), 'true')
    await click('#sound')
    await click('#start')
    await $('#game').waitFor()
    await inspect('question')
    if (motion) await testPicker(page)
    assert.ok(await $('#next').isDisabled())
    const firstOption = await $('#answers button').first().elementHandle()
    await pick(false)
    assert.ok(await firstOption.evaluate(node => node.isConnected))
    await inspect('feedback')
    await page.keyboard.press('Enter')
    await $('#answers button:enabled').first().waitFor()
    await pick(true)
    const other = locale === 'nl' ? 'ja' : 'nl'
    const options = await $('#answers code').allTextContents()
    const changeBrowser = async lang => page.evaluate(value => {
      Object.defineProperty(navigator, 'languages', { value: [value], configurable: true })
      window.dispatchEvent(new Event('languagechange'))
    }, lang)
    await changeBrowser(other)
    assert.equal(await $('html').getAttribute('lang'), other)
    assert.equal(await $('#languages [aria-checked=true]').getAttribute('value'), 'auto')
    await pickLanguage(other)
    await changeBrowser(locale)
    assert.equal(await $('html').getAttribute('lang'), other)
    assert.deepEqual(await $('#answers code').allTextContents(), options)
    assert.equal(await $('#answers button:disabled').count(), 4)
    await pickLanguage(locale)
    await click('#previous')
    await $('#answers .wrong').waitFor()
    await page.keyboard.press('b')
    assert.equal(await $('#answers .wrong').count(), 1)
    await click('#next')
    await $('#answers .wrong').waitFor({ state: 'detached' })
    assert.equal(await $('#answers button:disabled').count(), 4)
    assert.equal(await $('#points').textContent(), t('score') + ' 1 / 10')
    await click('#stop')
    if (motion) await testDialogAlignment(page)
    await click('#leave [value=cancel]')
    await click('#next')
    for (let i = 2; i < 10; i++) {
      await $('#answers button:enabled').first().waitFor()
      await pick(true)
      await page.keyboard.press('Enter')
    }
    await $('#result').waitFor()
    if (motion) await testReviewMotion(page)
    assert.equal(await $('#verdict').textContent(), t('passed'))
    assert.match(await $('#summary').textContent(), /9\/10/)
    assert.equal(await $('details').count(), 10)
    await click('details:first-child summary')
    await click('details:nth-child(2) summary')
    await pickLanguage(other)
    assert.equal(await $('details[open]').count(), 2)
    await pickLanguage(locale)
    await click('details:nth-child(2) summary')
    await inspect('result')
    await click('#copy')
    await $('#copy-status:not(:empty)').waitFor()
    await click('#retry')
    await $('#game').waitFor()
    assert.equal(await $('progress').getAttribute('max'), '1')
    await pick(true)
    await click('#next')
    await $('#result').waitFor()
    assert.equal(await $('#verdict').textContent(), t('practiced'))
    assert.ok(await $('#retry').isHidden())
    await click('#again')
    await $('#game').waitFor()
    await click('.brand')
    await click('#leave [value=stop]')
    await $('#home').waitFor()
    await page.reload()
    await click('#scores')
    assert.equal(await $('tbody tr').count(), 1)
    assert.equal(await $('tbody td:nth-child(2)').textContent(), '9/10')
    await inspect('scores')
    await click('#ranking button')
    await pickLanguage(other)
    await page.reload()
    assert.equal(await $('html').getAttribute('lang'), other)
    assert.equal(await $('#languages [aria-checked=true]').getAttribute('value'), other)
    await pickLanguage('auto')
    assert.equal(await $('html').getAttribute('lang'), locale)
    await page.reload()
    assert.equal(await $('#languages [aria-checked=true]').getAttribute('value'), 'auto')
    assert.equal(await $('html').getAttribute('lang'), locale)
    if (thorough) {
      await page.addInitScript(() => {
        Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Unavailable') } })
      })
      await page.reload()
      await page.keyboard.press('Enter')
      for (let i = 0; i < 10; i++) {
        await pick(true)
        await page.keyboard.press('Enter')
      }
      assert.equal(await $('#verdict').textContent(), t('perfect'))
      assert.ok(await $('#storage-note').isVisible())
    }
    assert.deepEqual(problems, [])
    process.stdout.write(label + ' passed\n')
  } catch (error) {
    process.stderr.write(label + ' ' + problems.join('\n') + '\n')
    throw error
  } finally {
    await context.close()
  }
}

try {
  const chrome = process.env.BROWSER === 'chrome'
  for (const engine of chrome ? [chromium] : [chromium, webkit, firefox]) {
    const browser = await engine.launch(chrome ? { channel: 'chrome' } : {})
    try {
      for (const [width, height] of sizes) {
        for (const locale of languages) await check(browser, width, height, locale)
      }
    } finally {
      await browser.close()
    }
  }
} finally {
  await server?.close()
}
