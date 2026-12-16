import { html, css, javascript } from './questions.js'

export const passMark = 6

function shuffle(values) {
  const deck = [...values]
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}

export function newRound(mistakes) {
  const cards = mistakes ?? [
    ...shuffle(html).slice(0, 3),
    ...shuffle(css).slice(0, 3),
    ...shuffle(javascript).slice(0, 4)
  ]
  const items = shuffle(cards).map(card => ({
    card,
    options: shuffle(card.options),
    choice: null
  }))
  return {
    items, index: 0, practice: Boolean(mistakes),
    answered: 0, points: 0, started: performance.now(), seconds: null
  }
}

export function isCorrect(item) {
  return item.choice === item.card.options[0]
}

export function answer(round, index) {
  const item = round.items[round.index]
  // KEEP: A783250 allowed a second try after going back. The navigation test locks the first choice.
  if (item.choice !== null || !Object.hasOwn(item.options, index) || !Number.isInteger(index)) return false
  item.choice = item.options[index]
  round.answered++
  if (isCorrect(item)) round.points++
  if (round.answered === round.items.length) {
    round.seconds = Math.ceil((performance.now() - round.started) / 1000)
  }
  return true
}

export function mistakes(round) {
  return round.items.filter(item => !isCorrect(item)).map(item => item.card)
}

export function verdict(round) {
  if (round.practice) return 'practiced'
  if (round.points === round.items.length) return 'perfect'
  return round.points >= passMark ? 'passed' : 'failed'
}

export function topTen(history) {
  if (!Array.isArray(history)) return []
  return history.filter(entry =>
    Number.isInteger(entry?.points) && entry.points >= 0 && entry.points <= 10 &&
    Number.isSafeInteger(entry.seconds) && entry.seconds >= 0 &&
    Number.isInteger(entry.date) && Number.isFinite(new Date(entry.date).getTime())
  ).sort((a, b) => b.points - a.points || a.seconds - b.seconds).slice(0, 10)
}

export function duration(seconds) {
  const minutes = Math.floor(seconds / 60)
  return [minutes, seconds % 60].map(n => String(n).padStart(2, '0')).join(':')
}
