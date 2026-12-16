import { answer, duration, isCorrect, mistakes, newRound, topTen, verdict } from './quiz.js'
import { languages, messages, preferredLanguage } from './languages.js'
import { languageMenu } from './language-menu.js'

const $ = selector => document.querySelector(selector)
const shortcuts = 'ABCD'
const screens = [$('#home'), $('#game'), $('#result')]
const languageKey = 'codequiz.language'
const scoresKey = 'codequiz.scores'
const picker = $('#language')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
let language
let round
let audio
let changingPage = false

function element(tag, text) {
  const node = document.createElement(tag)
  node.textContent = text
  return node
}

function show(screen) {
  for (const panel of screens) panel.hidden = panel !== screen
  window.scrollTo(0, 0)
}

// The score, meter and controls move between positions while only the question slides away.
$('#status-row').style.viewTransitionName = 'score'
$('.meter').style.viewTransitionName = 'meter'
$('#controls').style.viewTransitionName = 'controls'

function changePage(update, direction = 1) {
  if (reducedMotion.matches || !document.startViewTransition) {
    update()
    return
  }
  if (changingPage) return
  changingPage = true
  const main = $('main')
  main.style.viewTransitionName = 'outgoing'
  document.documentElement.style.setProperty('--travel', direction * 24 + 'px')
  document.startViewTransition(() => {
    main.style.viewTransitionName = 'incoming'
    changingPage = false
    update()
  })
}

function read(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return undefined
  }
}

function save(key, value) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
    return true
  } catch {
    return false
  }
}

function scores() {
  const saved = read(scoresKey)
  if (saved === undefined) return null
  try {
    return topTen(JSON.parse(saved))
  } catch {
    return []
  }
}

function showScores() {
  const rows = scores()
  const date = new Intl.DateTimeFormat(language, { dateStyle: 'short' })
  $('#ranking-note').textContent = text(!rows ? 'unavailable' : rows.length ? 'local' : 'empty')
  $('table').hidden = !rows?.length
  $('tbody').replaceChildren()
  rows?.forEach((entry, index) => {
    const row = $('tbody').insertRow()
    for (const value of [index + 1, entry.points + '/10', duration(entry.seconds), date.format(entry.date)]) {
      row.insertCell().textContent = value
    }
  })
  if (!$('#ranking').open) $('#ranking').showModal()
}

function text(key) {
  return messages[key][languages.indexOf(language)]
}

function syncPicker() {
  const auto = language === 'ja' ? text('automatic') : 'Auto'
  updatePicker(text('language'), picker.value === 'auto' ? auto : language.split('-')[0].toUpperCase())
}

function applyLanguage() {
  language = preferredLanguage(picker.value, navigator.languages)
  document.documentElement.lang = language
  $('#subject').textContent = language === 'ja' ? 'フロントエンド' : 'Front-end'
  $('#title').textContent = language === 'ja' ? 'クイズ' : 'Quiz'
  document.title = $('#subject').textContent + ' ' + $('#title').textContent + ' | CodeQuiz'
  $('meta[name="description"]').content = text('intro')
  for (const node of document.querySelectorAll('[data-text]')) {
    node.textContent = text(node.dataset.text)
  }
  for (const [selector, key] of Object.entries({
    '.brand': 'home', nav: 'menu', '#rules': 'rules', '#scores': 'scores',
    '#sound': 'sound', progress: 'progress',
    'dialog button[aria-label]': 'close', '#manual-copy': 'manual'
  })) {
    for (const node of document.querySelectorAll(selector)) {
      node.setAttribute('aria-label', text(key))
    }
  }
  syncPicker()
  $('#sound').title = text(audio ? 'disable' : 'enable')
  if (!$('#game').hidden) renderQuestion()
  if (!$('#result').hidden) renderResult()
  if ($('#ranking').open) showScores()
}

function playNote(frequency) {
  if (!audio) return
  const oscillator = audio.createOscillator()
  const volume = audio.createGain()
  const now = audio.currentTime
  oscillator.frequency.value = frequency
  volume.gain.setValueAtTime(0.06, now)
  volume.gain.exponentialRampToValueAtTime(0.001, now + 0.18)
  oscillator.connect(volume).connect(audio.destination)
  oscillator.start()
  oscillator.stop(now + 0.2)
}

function toggleSound() {
  if (audio) {
    audio.close()
    audio = null
  } else {
    audio = new AudioContext()
    playNote(523)
  }
  $('#sound').setAttribute('aria-pressed', String(Boolean(audio)))
  $('#sound').title = text(audio ? 'disable' : 'enable')
}

function start(cards) {
  changePage(() => {
    $('#review').replaceChildren()
    round = newRound(cards)
    show($('#game'))
    renderQuestion()
    $('#question').focus({ preventScroll: true })
  })
}

function renderQuestion() {
  const { items, index, practice } = round
  const item = items[index]
  const { card } = item

  $('#counter').textContent = text(practice ? 'training' : 'question') + ' ' + (index + 1) + ' / ' + items.length
  $('#question').textContent = card[language][0]
  $('#snippet').hidden = !card.code
  $('#snippet code').textContent = card.code ?? ''

  $('#answers').replaceChildren(...item.options.map((option, i) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.dataset.index = i
    button.append(element('kbd', shortcuts[i]), element('code', option))
    return button
  }))
  $('#previous').disabled = index === 0
  $('#next span').textContent = text(index === items.length - 1 ? 'finish' : 'next')
  renderAnswer()
}

function renderAnswer() {
  const { items, index, points, answered } = round
  const item = items[index]
  const { card, choice } = item
  const locked = choice !== null
  $('#points').textContent = text('score') + ' ' + points + ' / ' + items.length
  const progress = $('progress')
  progress.max = items.length
  progress.value = answered
  progress.parentElement.style.setProperty('--completed', progress.position)

  for (const button of $('#answers').children) {
    const option = item.options[button.dataset.index]
    button.disabled = locked
    if (locked && (choice === option || option === card.options[0])) {
      const correct = option === card.options[0]
      button.className = correct ? 'correct' : 'wrong'
      const mark = element('span', correct ? '✓' : '×')
      mark.setAttribute('aria-hidden', 'true')
      button.append(mark)
      button.setAttribute('aria-description', text(correct ? 'correct' : 'chosen'))
    }
  }

  const feedback = $('#feedback')
  feedback.replaceChildren()
  if (locked) {
    const correct = isCorrect(item)
    const result = text(correct ? 'right' : 'wrong')
    const correction = correct ? '' : ' ' + text('correct') + ': ' + card.options[0] + '.'
    const note = document.createElement('p')
    note.append(element('strong', result + correction), ' ' + card[language][1])
    feedback.append(note)
  }
  $('#next').disabled = !locked
}

function slideFrom(node, distance) {
  if (distance) node.animate([{ transform: 'translateY(' + distance + 'px)' }, { transform: 'none' }], {
    duration: 260, easing: 'cubic-bezier(0.25, 0.65, 0.3, 1)'
  })
}

function choose(index) {
  if (!answer(round, index)) return
  playNote(isCorrect(round.items[round.index]) ? 660 : 220)
  const game = $('#game')
  const controls = $('#controls')
  const footer = $('footer')
  const move = !reducedMotion.matches
  const before = move && [game.offsetTop, controls.offsetTop, footer.offsetTop]
  renderAnswer()
  $('#next').focus({ preventScroll: true })
  $('#next').scrollIntoView({ block: 'nearest', behavior: move ? 'smooth' : 'instant' })
  if (move) {
    // The explanation can move both the centered quiz and its controls on short screens.
    const shift = before[0] - game.offsetTop
    const buttons = before[1] - controls.offsetTop - shift
    const bottom = before[2] - footer.offsetTop
    slideFrom(game, shift)
    slideFrom(controls, buttons)
    slideFrom(footer, bottom)
  }
}

function navigate(step) {
  const target = round.index + step
  if (target < 0 || target > round.answered) return
  if (target === round.items.length) {
    changePage(finish)
    return
  }
  changePage(() => {
    round.index = target
    renderQuestion()
    $('#question').focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, step)
}

function finish() {
  $('#storage-note').hidden = true
  if (!round.practice) {
    const entry = { points: round.points, seconds: round.seconds, date: Date.now() }
    const rows = scores()
    $('#storage-note').hidden = rows !== null && save(scoresKey, JSON.stringify(topTen([...rows, entry])))
  }
  show($('#result'))
  renderResult()
  $('#verdict').focus()
}

function renderResult() {
  const { items, points, seconds } = round
  $('#verdict').textContent = text(verdict(round))
  $('#summary').textContent = text('score') + ' ' + points + '/' + items.length + '  |  ' + text('duration') + ' ' + duration(seconds)
  $('#retry').hidden = points === items.length
  $('#manual-copy').hidden = true
  $('#copy-status').textContent = ''
  const review = $('#review')
  const expanded = [...review.children].map(node => node.open)
  review.replaceChildren(...items.map(({ card, choice }, index) => {
    const [prompt, explanation] = card[language]
    const details = document.createElement('details')
    const right = choice === card.options[0]
    const summary = element('summary', (index + 1) + '. ' + prompt)
    const mark = element('span', right ? '✓' : '×')
    mark.className = right ? 'correct' : 'wrong'
    summary.append(mark)
    details.append(summary)
    const content = document.createElement('div')
    if (card.code) content.append(element('pre', card.code))
    if (!right) content.append(element('p', text('chosen') + ': ' + choice))
    content.append(element('p', text('correct') + ': ' + card.options[0]), element('p', explanation))
    details.append(content)
    details.open = Boolean(expanded[index])
    return details
  }))
}

async function copyScore() {
  const score = 'CodeQuiz — ' + $('#verdict').textContent + ' ' + $('#summary').textContent
  try {
    await navigator.clipboard.writeText(score)
    $('#copy-status').textContent = text('copied')
  } catch {
    const field = $('#manual-copy')
    field.value = score
    field.hidden = false
    field.select()
    $('#copy-status').textContent = text('manual')
  }
}

const updatePicker = languageMenu(picker, value => {
  save(languageKey, value === 'auto' ? null : value)
  if (preferredLanguage(value, navigator.languages) === language) {
    syncPicker()
    return
  }
  if (reducedMotion.matches || !document.startViewTransition) applyLanguage()
  else {
    $('main').style.viewTransitionName = 'none'
    document.startViewTransition(applyLanguage)
  }
})
window.addEventListener('languagechange', () => {
  if (picker.value === 'auto') applyLanguage()
})
async function dismissDialog(event) {
  if (reducedMotion.matches) return
  event.preventDefault()
  const dialog = event.currentTarget
  if (dialog.classList.contains('closing')) return
  dialog.classList.add('closing')
  await Promise.allSettled(dialog.getAnimations().map(animation => animation.finished))
  dialog.close(event.submitter?.value ?? '')
  dialog.classList.remove('closing')
}

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('cancel', dismissDialog)
  dialog.addEventListener('submit', dismissDialog)
}

$('#rules').addEventListener('click', () => $('#help').showModal())
$('#scores').addEventListener('click', showScores)
$('#sound').addEventListener('click', toggleSound)
$('#start').addEventListener('click', () => start())
$('#again').addEventListener('click', () => start())
$('#retry').addEventListener('click', () => start(mistakes(round)))
$('#copy').addEventListener('click', copyScore)
$('#answers').addEventListener('click', event => {
  const button = event.target.closest('button')
  if (button) choose(Number(button.dataset.index))
})
$('#previous').addEventListener('click', () => navigate(-1))
$('#next').addEventListener('click', () => navigate(1))
$('#stop').addEventListener('click', () => $('#leave').showModal())
$('.brand').addEventListener('click', event => {
  event.preventDefault()
  if (!$('#game').hidden) $('#leave').showModal()
  else if ($('#home').hidden) changePage(() => show($('#home')), -1)
})
$('#leave').addEventListener('close', () => {
  if ($('#leave').returnValue !== 'stop') return
  $('#leave').returnValue = ''
  round = null
  changePage(() => {
    show($('#home'))
    $('#start').focus({ preventScroll: true })
  }, -1)
})

document.addEventListener('keydown', event => {
  if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return
  if ($('dialog[open]') || event.target.closest('.locale, input, a, summary')) return
  if (!$('#game').hidden && event.key.length === 1) {
    const index = shortcuts.indexOf(event.key.toUpperCase())
    if (index >= 0) choose(index)
  }
  if (event.key !== 'Enter' || event.target.closest('button')) return
  if (!$('#home').hidden) start()
  else if (!$('#game').hidden && !$('#next').disabled) navigate(1)
})

const saved = read(languageKey)
picker.value = languages.includes(saved) ? saved : 'auto'
applyLanguage()
