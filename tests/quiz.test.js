import assert from 'node:assert/strict'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import { languages, messages, preferredLanguage } from '../languages.js'
import { html, css, javascript } from '../questions.js'
import { answer, duration, isCorrect, mistakes, newRound, topTen, verdict } from '../quiz.js'

test('all prompts have four distinct answers and explanations in each language', () => {
  for (const card of [...html, ...css, ...javascript]) {
    assert.equal(card.options.length, 4)
    assert.equal(new Set(card.options).size, 4)
    for (const language of languages) {
      assert.equal(card[language].length, 2)
      assert.ok(card[language].every(line => line.trim().length > 0))
    }
    assert.doesNotMatch(card.code ?? '', /…/)
  }
  for (const translations of Object.values(messages)) {
    assert.equal(translations.length, languages.length)
    assert.ok(translations.every(line => line.trim().length > 0))
  }
})

test('runnable JavaScript examples print their actual answer', () => {
  for (const { code, options } of javascript) {
    if (code.includes('console.log')) {
      const printed = []
      runInNewContext(code, { console: { log: value => printed.push(String(value)) } }, { timeout: 500 })
      assert.deepEqual(printed, [options[0]])
    } else if (code.startsWith('function')) {
      assert.equal(runInNewContext(code + '\n' + options[0]), 8)
    }
  }
})

test('rounds sample without replacement and never mutate the question bank', () => {
  const bank = [html, css, javascript]
  const before = structuredClone(bank)
  for (let i = 0; i < 50; i++) {
    const { items } = newRound()
    assert.equal(new Set(items.map(item => item.card)).size, 10)
    assert.deepEqual(bank.map(group => items.filter(item => group.includes(item.card)).length), [3, 3, 4])
    for (const { card, options } of items) {
      assert.deepEqual(options.toSorted(), card.options.toSorted())
    }
  }
  assert.deepEqual(bank, before)
})

function pick(round, right) {
  const { card, options } = round.items[round.index]
  return answer(round, options.indexOf(card.options[right ? 0 : 1]))
}

test('back and forward navigation cannot change the first choice or add a point', () => {
  const round = newRound()
  assert.equal(answer(round, -1), false)
  assert.equal(answer(round, 4), false)
  pick(round, true)
  assert.equal(round.points, 1)
  round.index++
  pick(round, false)
  round.index--
  assert.equal(pick(round, false), false)
  round.index++
  assert.equal(pick(round, true), false)
  assert.equal(isCorrect(round.items[1]), false)
  assert.equal(round.points, 1)
  assert.equal(round.answered, 2)
})

for (const [points, outcome] of [[0, 'failed'], [5, 'failed'], [6, 'passed'], [10, 'perfect']]) {
  test(points + '/10 gives the correct verdict and practice set', () => {
    const round = newRound()
    for (const i of round.items.keys()) {
      round.index = i
      assert.equal(round.seconds, null)
      pick(round, i < points)
    }
    assert.equal(verdict(round), outcome)
    assert.equal(round.points, points)
    assert.ok(round.seconds >= 0)
    const missed = mistakes(round)
    assert.equal(missed.length, 10 - points)
    if (missed.length) {
      const retry = newRound(missed)
      assert.equal(verdict(retry), 'practiced')
      assert.deepEqual(new Set(retry.items.map(item => item.card)), new Set(missed))
      assert.equal(retry.points, 0)
    }
  })
}

test('local ranking keeps up to ten scores, ranks ties by time and rejects invalid data', () => {
  const results = Array.from({ length: 11 }, (_, i) => ({ points: i, seconds: i + 10, date: 1 }))
  for (const count of [0, 6, 9, 10, 11]) {
    assert.equal(topTen(results.slice(0, count)).length, Math.min(10, count))
  }
  const fast = { points: 10, seconds: 16, date: 1 }
  assert.deepEqual(topTen([...results, fast]).slice(0, 2), [fast, results.at(-1)])
  assert.deepEqual(topTen([null, {}, { ...fast, points: 11 }, { ...fast, date: 1e17 }]), [])
  assert.deepEqual(topTen('bad data'), [])
  assert.equal(duration(3601), '60:01')
})

test('a saved language wins, then the first supported browser language, then Dutch', () => {
  assert.equal(preferredLanguage('ja', ['en']), 'ja')
  assert.equal(preferredLanguage(null, ['de-DE', 'en-GB']), 'en-US')
  assert.equal(preferredLanguage('xx', ['ja-JP', 'nl']), 'ja')
  assert.equal(preferredLanguage('auto', ['de', 'EN-us']), 'en-US')
  assert.equal(preferredLanguage(null, ['fr']), 'nl')
})
