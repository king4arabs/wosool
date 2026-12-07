import assert from 'node:assert/strict'
import { test } from 'node:test'
import { agendaClockValues, glanceAgenda } from './glance-agenda'

test('every agenda slot has Arabic text and an Arabic time without Latin letters or digits', () => {
  for (const item of glanceAgenda) {
    assert.ok(item.ar.trim() && item.timeAr.trim(), item.time)
    assert.doesNotMatch(item.timeAr, /[A-Za-z0-9]/, item.time)
    assert.match(item.timeAr, /(عصراً|مساءً)$/, item.time)
    assert.equal(Boolean(item.detailEn), Boolean(item.detailAr), item.time)
  }
})

test('Arabic and English agenda times give the same clock values', () => {
  assert.deepEqual(agendaClockValues('٩:٠٠–١١:٠٠ مساءً'), ['9:00', '11:00'])
  for (const item of glanceAgenda) {
    const english = agendaClockValues(item.time)
    assert.ok(english.length > 0, item.time)
    assert.deepEqual(agendaClockValues(item.timeAr), english, item.time)
  }
})

test('agenda runs in order within the 4:00–11:00 PM event hours and keys are unique', () => {
  const starts = glanceAgenda.map(item => {
    const [h, m] = agendaClockValues(item.time)[0].split(':').map(Number)
    return (h + 12) * 60 + m
  })
  assert.deepEqual([...starts].sort((a, b) => a - b), starts)
  assert.equal(starts[0], 16 * 60)
  assert.equal(agendaClockValues(glanceAgenda.at(-1)!.time).at(-1), '11:00')
  assert.equal(new Set(glanceAgenda.map(item => item.time)).size, glanceAgenda.length)
})
