import { courses, exercises } from './catalogue.js'
export { courses, exercises }
export function verifyPeriod(c) {
  if (!c.intake || !c.end || !c.start) return 'unknown'
  return c.intake + '-01' > c.end || c.intake + '-01' < c.start ? 'ask' : 'within'
}
export function compare(a, b) {
  const hours = [a, b].map((c) => (c.credits === null ? null : c.credits * 10))
  return {
    hours,
    contact: [a.contact, b.contact],
    levels: a.level !== null && b.level !== null ? a.level === b.level : null,
    difference: hours.includes(null) ? null : Math.abs(hours[1] - hours[0]),
  }
}
export function questions(c) {
  const notes = verifyPeriod(c) === 'ask'
  const entry = c.custom
    ? [
        '有哪些必須符合的入學條件？可以提供相關文件嗎？',
        'Which entry conditions are compulsory? May I see them in writing?',
      ]
    : c.experience
      ? [
          '怎樣才算相關工作經驗？應屆中六生有甚麼其他入學途徑？',
          'What counts as relevant experience? Are there routes for a new school leaver?',
        ]
      : [
          '文憑試成績怎樣計算？面試要準備甚麼證明或作品？',
          'How are HKDSE results counted? What evidence or work should I bring to the interview?',
        ]
  const info = notes
    ? [
        '可否出示涵蓋 2027 年 9 月新生的最新資歷名冊記錄及總學分？',
        'May I see the current QR record and total credits covering the September 2027 intake?',
      ]
    : c.credits === null
      ? [
          '可以出示資歷名冊的總學分，以及每週上課和實習時數嗎？',
          'What is the registered total of QF credits and the weekly class and placement schedule?',
        ]
      : [
          '每週實際要上課和自修多少小時？可否提供時間表？',
          'How many class and study hours should I plan each week? May I see a timetable?',
        ]
  const topic = c.ask || [
    '畢業後的銜接或認可安排有哪些書面條款？',
    'What written terms apply to progression or recognition?',
  ]
  return [info, entry, topic]
}
const blank = () => ({ kind: 'pending', answer: '', ref: '', date: '' })
const journal = () => [blank(), blank(), blank()]
export function initial() {
  return {
    selected: [0, 1],
    custom: [null, null],
    notes: Array.from({ length: 11 }, journal),
    lens: 'size',
    runs: exercises.map(() => -1),
    q: 0,
    side: 0,
    n: 0,
    mode: 'pair',
  }
}
export function course(s, id) {
  if (id < 9) return courses[id]
  const x = s.custom[id - 9]
  return (
    x && {
      ...x,
      id,
      custom: true,
      topic: [x.name, x.name],
      zh: x.name,
      en: x.name,
      kind: ['自訂課程', 'My course'],
      provider: [x.org, x.org],
    }
  )
}
export const entry = (s, k) => course(s, s.selected[k])
export const record = (s, k, n) => s.notes[s.selected[k]][n]
export function evidence(r) {
  const has = !!r.answer.trim()
  if (r.kind === 'spoken' && has) return 'spoken'
  if (r.kind === 'printed' && has && r.ref.trim()) return 'written'
  return 'pending'
}
export function summary(s, id) {
  const out = { written: 0, spoken: 0, pending: 0 }
  s.notes[id].forEach((v) => out[evidence(v)]++)
  return out
}
export function choose(s, k, id) {
  if (!course(s, id)) return
  if (s.selected[1 - k] === id) s.selected[1 - k] = s.selected[k]
  s.selected[k] = id
}
export function claim(s, i, value) {
  if (s.runs[i] !== -1) return false
  s.runs[i] = value
  return true
}
const int = (x, a, b) => Number.isInteger(x) && x >= a && x <= b
const str = (x, max) => typeof x === 'string' && x.length <= max
function data(x) {
  if (
    !x ||
    !str(x.name, 72) ||
    !x.name.trim() ||
    !str(x.org, 72) ||
    !x.org.trim() ||
    !str(x.qr, 40) ||
    !str(x.requirement, 200) ||
    !str(x.source, 180)
  )
    return null
  if (
    (x.level !== null && !int(x.level, 1, 7)) ||
    (x.credits !== null && !int(x.credits, 1, 2000)) ||
    (x.contact !== null && !int(x.contact, 1, 20000))
  )
    return null
  return {
    name: x.name,
    org: x.org,
    level: x.level,
    credits: x.credits,
    contact: x.contact,
    qr: x.qr,
    source: x.source,
    requirement: x.requirement,
  }
}
export function manual(s, idx, x) {
  const cleaned = data(x)
  if (!cleaned || !int(idx, 0, 1)) return false
  const id = idx + 9
  if (JSON.stringify(s.custom[idx]) !== JSON.stringify(cleaned)) s.notes[id] = journal()
  s.custom[idx] = cleaned
  choose(s, idx, id)
  return true
}
function note(r) {
  if (
    !r ||
    !['printed', 'spoken', 'pending'].includes(r.kind) ||
    !str(r.answer, 330) ||
    !str(r.ref, 160) ||
    !str(r.date, 10)
  )
    return null
  if (
    r.date &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(r.date) ||
      !Number.isFinite(Date.parse(r.date)) ||
      new Date(r.date).toISOString().slice(0, 10) !== r.date)
  )
    return null
  return { kind: r.kind, answer: r.answer, ref: r.ref, date: r.date }
}
export function clean(x) {
  if (
    !x ||
    !['size', 'entry', 'qr'].includes(x.lens) ||
    !['pair', 'play', 'visit'].includes(x.mode) ||
    !int(x.q, 0, exercises.length - 1) ||
    !int(x.side, 0, 1) ||
    !int(x.n, 0, 2)
  )
    return null
  if (!Array.isArray(x.runs) || x.runs.length !== exercises.length || !x.runs.every((n) => int(n, -1, 2)))
    return null
  if (!Array.isArray(x.custom) || x.custom.length !== 2 || !x.custom.every((v) => v === null || data(v)))
    return null
  const custom = x.custom.map((v) => v && data(v))
  if (
    !Array.isArray(x.selected) ||
    x.selected.length !== 2 ||
    x.selected[0] === x.selected[1] ||
    !x.selected.every((id) => int(id, 0, 10) && (id < 9 || custom[id - 9]))
  )
    return null
  if (
    !Array.isArray(x.notes) ||
    x.notes.length !== 11 ||
    !x.notes.every((a) => Array.isArray(a) && a.length === 3 && a.every((r) => note(r)))
  )
    return null
  return {
    selected: x.selected.slice(),
    custom,
    notes: x.notes.map((a) => a.map(note)),
    lens: x.lens,
    runs: x.runs.slice(),
    q: x.q,
    side: x.side,
    n: x.n,
    mode: x.mode,
  }
}
