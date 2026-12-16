import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import { preview } from 'vite'

const output = 'documentation/wireframes'
const devices = [['desktop', 1440, 900], ['tablet', 768, 1024], ['phone', 390, 844]]
const stages = ['Start', 'Language', 'Rules', 'Question', 'Feedback', 'Quit', 'Review', 'Scores']

// Read the actual layout. Keep type, code and illustration abstract so edits to
// the copy or the question order don't turn into hand-edits on three boards.
function measure() {
  const shapes = []
  function add(selector, label, kind = 'box') {
    for (const [i, node] of [...document.querySelectorAll(selector)].entries()) {
      const { x, y, width, height } = node.getBoundingClientRect()
      if (!width || !height || y >= innerHeight) continue
      const value = typeof label === 'function' ? label(node, i) : label
      shapes.push([kind, value, ...[x, y, width, height].map(Math.round)])
    }
  }

  add('.brand', 'CodeQuiz', 'heading')
  add('nav > button, #language', (_, i) => ['?', 'Top', 'Auto', '♫'][i])
  add('.headline', 'Front-end Quiz', 'heading')
  add('.poster p, .facts, .shortcut, footer', '', 'lines')
  add('.sticker', 'Mascot', 'image')
  add('#start', 'Start quiz', 'action')
  add('#counter, #points, #stop', node => node.innerText, 'text')
  add('progress', '', 'bar')
  add('#question', 'Question', 'heading')
  add('#snippet', 'Code example', 'code')
  add('#answers button', node => node.innerText.slice(0, 1) +
    (node.classList.contains('correct') ? '   Correct' : node.classList.contains('wrong') ? '   Chosen' : ''))
  add('#feedback:not(:empty)', 'Explanation', 'text')
  add('#previous, #next', node => node.innerText)
  add('#verdict', 'Result', 'heading')
  add('#summary', 'Points and time', 'text')
  add('#again', 'New quiz', 'action')
  add('#retry, #copy', node => node.innerText)
  add('#result h3', 'Review', 'heading')
  add('summary', (_, i) => 'Question ' + (i + 1))
  add('details[open] pre', 'Code example', 'code')
  add('details[open] p', '', 'lines')
  add('#languages:not([inert])', '', 'box')
  add('#languages:not([inert]) [aria-checked="true"]', node => node.innerText, 'action')
  add('#languages:not([inert]) [aria-checked="false"]', node => node.innerText, 'text')
  if (document.querySelector('dialog[open]')) {
    add('dialog[open]', '', 'modal')
    add('dialog[open] h2', node => node.innerText, 'heading')
    add('dialog[open] button[aria-label]', '×')
    add('#leave[open] [value="cancel"]', node => node.innerText, 'action')
    add('#leave[open] [value="stop"]', node => node.innerText)
    add('dialog[open] p', '', 'lines')
    add('dialog[open] tr', (_, i) => i ? 'Score entry' : 'Rank / Score / Time / Date')
  }
  return shapes
}

function shape([kind, label, x, y, w, h]) {
  const rect = (fill, stroke = 'none') =>
    `<rect width="${w}" height="${h}" rx="7" fill="${fill}" stroke="${stroke}"/>`
  let body = ''
  if (kind === 'lines') {
    for (let i = 0; i < Math.max(1, Math.floor(h / 24)); i++) {
      body += `<rect y="${10 + i * 24}" width="${i % 2 ? Math.round(w * 0.78) : w}" height="6" rx="3" fill="#c6c8c8"/>`
    }
  }
  if (kind === 'modal') body += `<rect x="${-x}" y="${-y}" width="1440" height="1024" fill="#d5d9de" opacity=".8"/>`
  if (kind === 'box' || kind === 'modal') body += rect('#ffffff', '#69747c')
  if (kind === 'image') {
    body += rect('#ecedef', '#a4a9ad')
    body += `<path d="M0 0L${w} ${h}M0 ${h}L${w} 0" stroke="#bfc6c9"/>`
  }
  if (kind === 'code' || kind === 'bar') body += rect('#dce2e5')
  if (kind === 'action') body += rect('#27323b')
  if (label) {
    const size = Math.floor(Math.min(kind === 'heading' ? 42 : 18, h * 0.68, w / (label.length * 0.59)))
    const safeLabel = label.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    const ink = kind === 'action' ? '#fff' : '#27323b'
    body += `<text x="${w / 2}" y="${Math.round(h / 2 + size * 0.34)}" fill="${ink}" font-size="${size}" font-weight="${kind === 'heading' ? 700 : 400}">${safeLabel}</text>`
  }
  return `<g transform="translate(${x} ${y})">${body}</g>`
}

async function draw(browser, url, device, width, height) {
  const page = await browser.newPage({ viewport: { width, height }, locale: 'en-US', reducedMotion: 'reduce' })
  await page.addInitScript(() => { Math.random = () => 0.2 })
  page.setDefaultTimeout(5000)
  await page.goto(url)
  await page.evaluate(() => document.fonts.ready)
  const shots = []
  async function capture() {
    await page.evaluate(() => window.scrollTo(0, 0))
    shots.push((await page.evaluate(measure)).map(shape).join('\n'))
  }

  await capture()
  await page.click('#language')
  await capture()
  await page.keyboard.press('Escape')
  await page.click('#rules')
  await capture()
  await page.keyboard.press('Escape')
  await page.click('#start')
  await capture()
  for (let i = 0; i < 10; i++) {
    await page.keyboard.press('a')
    if (i === 0) {
      await capture()
      await page.click('#stop')
      await capture()
      await page.click('#leave [value="cancel"]')
    }
    await page.click('#next')
  }
  await page.locator('summary').first().click()
  await capture()
  await page.click('#scores')
  await capture()
  await page.close()

  const columns = 2
  const gap = 48
  const boardWidth = (width + gap) * columns + gap
  const boardHeight = 120 + (height + 100) * (shots.length / columns)
  const frames = shots.map((shot, i) => {
    const x = gap + (i % columns) * (width + gap)
    const y = 160 + Math.floor(i / columns) * (height + 100)
    return `<g transform="translate(${x} ${y})">
  <text y="-20" text-anchor="start" font-size="26" font-weight="700">0${i + 1}   ${stages[i]}</text>
  <g clip-path="url(#screen)">
    <rect width="${width}" height="${height}" fill="#fff"/>
    ${shot}
  </g>
</g>`
  })
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${boardWidth}" height="${boardHeight}" viewBox="0 0 ${boardWidth} ${boardHeight}" font-family="Arial, sans-serif" text-anchor="middle" fill="#27323b">
<title>CodeQuiz / ${device} wireframes</title>
<desc>Start, language, rules, question, feedback, quit, review and scores. Each panel shows the first viewport.</desc>
<defs><clipPath id="screen"><rect width="${width}" height="${height}" rx="12"/></clipPath></defs>
<rect width="100%" height="100%" fill="#eef0f1"/>
<g text-anchor="start" font-size="38" font-weight="700"><text x="48" y="68">CodeQuiz   /   ${device}   /   ${width} × ${height}</text></g>
${frames.join('\n')}
</svg>\n`
}

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const browser = await chromium.launch()
try {
  const boards = new Map()
  for (const device of devices) {
    boards.set(device[0], await draw(browser, server.resolvedUrls.local[0], ...device))
  }
  await mkdir(output, { recursive: true })
  for (const [name, svg] of boards) await writeFile(output + '/' + name + '.svg', svg)
} finally {
  await browser.close()
  await server.close()
}
