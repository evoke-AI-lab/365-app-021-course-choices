import { test, expect } from 'vitest'
// @ts-expect-error Editable evidence and course model
import * as model from './model.js'
const {
  courses,
  choose,
  claim,
  questions,
  entry,
  initial,
  clean,
  manual,
  record,
  summary,
  compare,
  verifyPeriod,
  exercises,
} = model

test('same level can hide very different learning loads, distinct from class hours', () => {
  const a = compare(courses[0], courses[1])
  expect(a.levels).toBe(true)
  expect(a.hours).toEqual([720, 2400])
  expect(a.difference).toBe(1680)
  expect(a.contact).toEqual([144, 480])
  expect(compare(courses[0], courses[4]).difference).toBeNull()
  expect(compare(courses[3], courses[7]).hours).toEqual([1260, null])
})
test('all documents point to a provider and a matching registration level', () => {
  expect(courses).toHaveLength(9)
  for (const c of courses) {
    expect(c.url).toMatch(/^https:\/\/(cpe\.vtc|www\.hkct)\.edu\.hk\//)
    expect(c.qr.endsWith('/L' + c.level)).toBe(true)
    expect(questions(c)).toHaveLength(3)
    expect(c.start < c.end).toBe(true)
  }
  expect(verifyPeriod(courses[7])).toBe('ask')
  expect(verifyPeriod(courses[8])).toBe('ask')
  expect(verifyPeriod(courses[4])).toBe('within')
  expect(verifyPeriod(courses[0])).toBe('unknown')
})
test('the same course cannot occupy both desks. Notes follow the course when swapping sides', () => {
  const s = initial()
  const a = entry(s, 0)
  record(s, 0, 1).answer = '口頭資料'
  record(s, 0, 1).kind = 'spoken'
  expect(summary(s, a.id).written).toBe(0)
  expect(summary(s, a.id).spoken).toBe(1)
  choose(s, 1, 0)
  expect(s.selected).toEqual([1, 0])
  expect(record(s, 1, 1).answer).toBe('口頭資料')
  choose(s, 1, 8)
  expect(record(s, 1, 1).answer).toBe('')
  choose(s, 1, 0)
  expect(clean(s)).toEqual(s)
})
test('printed evidence needs a reply and an identifiable source before it counts', () => {
  const s = initial()
  const r = record(s, 0, 0)
  r.kind = 'printed'
  r.answer = '書面'
  expect(summary(s, 0).written).toBe(0)
  r.ref = '課程單張第2頁'
  expect(summary(s, 0).written).toBe(1)
  expect(summary(s, 0).pending).toBe(2)
})
test('reject fabricated figures and unknown course names when importing', () => {
  const custom = {
    name: '校內示例',
    org: '某機構',
    level: 3,
    credits: 55,
    contact: null,
    qr: '',
    source: '單張',
    requirement: '待問',
  }
  const s = initial()
  expect(manual(s, 0, { ...custom, level: 9 })).toBe(false)
  expect(manual(s, 0, { ...custom, credits: -5 })).toBe(false)
  expect(manual(s, 0, custom)).toBe(true)
  expect(s.selected[0]).toBe(9)
  expect(entry(s, 0).credits).toBe(55)
  expect(clean(s)).toEqual(s)
  expect(clean({ ...s, selected: [8, 10] })).toBeNull()
  expect(clean({ ...s, selected: [9, 9] })).toBeNull()
  expect(clean({ ...s, runs: [] })).toBeNull()
  record(s, 0, 0).date = '2026-02-29'
  expect(clean(s)).toBeNull()
})
test('case decisions are evidence based and first responses cannot be overwritten', () => {
  const s = initial()
  for (let i = 0; i < exercises.length; i++) {
    expect(claim(s, i, exercises[i].answer)).toBe(true)
    expect(claim(s, i, 2)).toBe(false)
  }
  expect(clean(s)).toEqual(s)
})
