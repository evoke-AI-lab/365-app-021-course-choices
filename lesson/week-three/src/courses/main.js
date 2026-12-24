// icons: GraduationCap LibraryBig CalendarDays Quote NotebookPen ListChecks Tickets FileCheck2 BookOpenCheck MessageCircleQuestion Layers3 ScanSearch PenLine Scale MessagesSquare FileSearch2 Goal CircleDashed ArrowUpRight NotepadText FileClock ClipboardCheck Sparkles ClipboardList TicketCheck Copy
import {
  run,
  $,
  $$,
  tx,
  en,
  btn,
  ib,
  icon,
  chosen,
  segments,
  select,
  listen,
  esc,
  toast,
  modal,
  dismiss,
  show,
  page,
} from '../shared/ui.js'
import { poster, box, text, mono, picture, loadImage, lines, line } from '../shared/art.js'
import {
  courses,
  exercises,
  questions,
  initial,
  clean,
  compare,
  verifyPeriod,
  course,
  entry,
  record,
  manual,
  summary,
  choose,
  claim,
  evidence,
} from './model.js'
import images from '../../data/courses.webp'
const qrHome = 'https://www.hkqr.gov.hk/'
const qf = 'https://www.hkqf.gov.hk/tc/qf-credit'
const qfLevel = 'https://www.hkqf.gov.hk/tc/the-framework'
let s = initial()
const letter = (i) => 'AB'[i]
const topic = (c) => tx(...c.topic)
const name = (c) => (c.custom ? c.zh : en() ? c.en + ' · ' + c.kind[1] : c.zh)
const org = (c) => tx(...c.provider)
const level = (c) => (c.level === null ? 'QF ?' : 'QF ' + c.level)
const number = (v) => (v == null ? tx("ke41442dd21be") : v.toLocaleString('en-US'))
const raw = (i) => entry(s, i)
const kind = () => [tx("k9677e48db11a"), tx("k744bbd4645c7"), tx("k2c8f053da1b0")]
const lenses = () => [
  ['size', kind()[0]],
  ['entry', kind()[1]],
  ['qr', kind()[2]],
]
const qKinds = () => [
  tx("k6bb0c60fa52c"),
  tx("k8d4dcb4a62b8"),
  tx("k5ea1e17fa3f1"),
]
const status = () => ({
  pending: tx("kf801aa0f4187"),
  spoken: tx("k8ee3e44438d6"),
  written: tx("kcbe6bffe503c"),
})
const fLink = (label, url) =>
  `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)}${icon('ArrowUpRight', 15)}</a>`
const sourceLink = (c) =>
  c.custom ? `<span>${esc(c.source || number(null))}</span>` : fLink(tx("k1621ce92e2c6"), c.url)
document.body.style.setProperty('--course-series', 'url("' + images + '")')
const tile = (c) =>
  c.custom
    ? `<div class="tile own">${icon('GraduationCap', 52)}</div>`
    : `<div class="tile" style="background-position:${(c.id % 3) * 50}% ${Math.floor(c.id / 3) * 50}%" aria-hidden="true"></div>`
function requirement(c) {
  if (c.custom) return c.requirement || tx("kbc435c5fe5c1")
  const text = tx("kf6dbb222f17b")
  if (c.experience)
    return (
      text +
      tx("k039508c38784") +
      c.experience +
      tx("k38bc1e92c9ed")
    )
  return (
    text +
    tx("k1c63974c828f")
  )
}
function quantity(c) {
  const hours = c.credits === null ? null : c.credits * 10
  return `<div class="figures">
  <div><span>${tx("k1d3c1154623d")}</span><b>${number(c.credits)}</b></div>
  <div><span>${tx("kfb0ac8c1edf7")}</span><b>${number(hours)}</b></div>
  <div><span>${tx("k5216f7759e3a")}</span><b>${number(c.contact)}</b></div></div>`
}
function detail(c, lens, max) {
  if (lens === 'entry')
    return `<div class="measure routeInfo"><strong>${c.custom ? tx("k005ec9899e95") : tx("ka7053ea67084")}</strong><p>${esc(requirement(c))}</p></div>`
  if (lens === 'qr')
    return `<div class="measure registered"><span>${tx("k5768daadc4fa")}</span>
 <b class="num">${esc(c.qr || number(null))}</b>
 <p>${c.custom ? tx("k85f0873191f2") : c.start + ' → ' + c.end}</p>
 ${c.intake ? `<span>${tx("k3ff650c15ffc")}　${c.intake}</span>` : ''}
 ${verifyPeriod(c) === 'ask' ? `<div class="attention">${icon('CircleAlert', 16)}${tx("k18b6371ba2a7")}</div>` : ''}</div>`
  return `<div class="measure">${quantity(c)}
 ${c.credits ? `<div class="loadBar" aria-hidden="true"><i style="width:${(100 * c.credits) / max}%"></i></div>` : `<div class="missing">${c.duration ? tx("k7ed1930f6283") : tx("k2db0eea3d93e")}</div>`}
 </div>`
}
function ticket(c, i, lens, max, fixed = false) {
  return `<article class="panel ticket tone${i}"><div class="ticketHeader"><span class="badge">${letter(i)}</span><span class="grow">${esc(org(c))}</span><small class="compactOrg">${c.custom ? tx("k6757959b00cd") : c.id < 4 ? 'VTC' : 'HKCT'}</small>
 ${fixed ? `<span class="num">${level(c)}</span>` : btn('pick:' + i, tx("k1e9a45058d0c"), 'LibraryBig', 'small')}</div>
 <div class="titleArt">${tile(c)}<div><span class="rank">${level(c)}　·　${tx(...c.kind)}</span><h3>${esc(topic(c))}</h3><p>${esc(name(c))}</p></div></div>
 ${detail(c, lens, max)}
 <div class="ticketFooter"><span>${esc(c.qr || tx("k990f301ab521"))}</span>${sourceLink(c)}</div></article>`
}
function pairView(list, lens, fixed = false) {
  const max = Math.max(1, ...list.map((c) => c.credits || 0))
  return `<div class="pair tickets">${list.map((c, i) => ticket(c, i, lens, max, fixed)).join('')}</div>`
}
function insight() {
  const [a, b] = s.selected.map((id) => course(s, id))
  const v = compare(a, b)
  if (s.lens === 'entry') {
    if (!a.custom && !b.custom && (a.experience === null) !== (b.experience === null))
      return tx("k69ccaa65616c")
    return tx("ke3093f446fd8")
  }
  if (s.lens === 'qr')
    return [a, b].some((c) => verifyPeriod(c) === 'ask')
      ? tx("kd19896862a0c")
      : tx("k53c95d5b1324")
  if (v.difference === null)
    return tx("k128fc14361bf")
  if (v.difference === 0)
    return tx("k1756e8a0ecec")
  return (
    letter(v.hours[0] > v.hours[1] ? 0 : 1) +
    tx("k2365cf725aa0") +
    number(v.difference) +
    tx("k2a6657513af8")
  )
}
function desk() {
  return `<div class="titleRow"><div><span class="over">${tx("kbf67a4d9c6e2")}</span><h2>${s.lens === 'size' ? tx("k0a0ae1c99995") : s.lens === 'entry' ? tx("k5127c5de7315") : tx("k5fedc90636db")}</h2></div>
 ${segments('lens', lenses(), s.lens)}</div>
 ${pairView([raw(0), raw(1)], s.lens)}
 <div class="panel takeaway"><span class="round">${icon('Scale', 24)}</span><div class="grow">
 <h3>${insight()}</h3>
 <p class="note">${s.lens === 'size' ? tx("kc7c05243390e") : tx("k03d08ccbd6c3")}</p></div>
 ${btn('_tab:visit', tx("kdd54f9bf4abf"), 'NotebookPen', 'solid')}</div>
 <div class="pairsBar">${btn('preset:0', tx("kf82aa3b9a0bc"), '', 'small')}
 ${btn('preset:1', tx("kf20835a8cf5f"), '', 'small')}${btn('preset:2', tx("k0785038955fe"), '', 'small')}
 ${btn('preset:3', tx("kd61102da0696"), '', 'small')}</div>
 <p class="note disclaimer">${tx("kd9faac724e99")}　${fLink(tx("kdb3d82cf8711"), qrHome)}</p>`
}
function picker(i) {
  const vals = [...courses, ...s.custom.map((v, k) => (v ? course(s, k + 9) : null))].filter(Boolean)
  modal(
    tx("kc9c407e667b3") + letter(i),
    `<div class="stack">
 <div class="offers">${vals.map((c) => `<button type="button" class="programme tone${i}" data-act="choose:${i}:${c.id}" ${chosen(s.selected[i] === c.id)}>${tile(c)}<b>${esc(topic(c))}</b><span>${esc(c.custom ? c.org : c.id < 4 ? 'VTC' : 'HKCT')}　·　${level(c)}</span></button>`).join('')}</div>
 ${btn('custom:' + i, tx("k364adce7a741"), 'PenLine', 'tinted')}
 <p class="note">${tx("k1df571273b38")}</p></div>`,
    true,
  )
}
const inputs = ['name', 'org', 'level', 'credits', 'contact', 'qr', 'requirement', 'source']
function custom(idx) {
  const v = s.custom[idx] || {}
  const labels = [
    tx("k4f2eda860487"),
    tx("k33a1cdeea34f"),
    tx("kbf16c27cca22"),
    tx("k1d3c1154623d"),
    tx("k5216f7759e3a"),
    tx("k0d15c7c40c95"),
    tx("kf7af03857a5a"),
    tx("ke58f26529c50"),
  ]
  const max = [72, 72, 1, 4, 5, 40, 200, 180]
  modal(
    tx("kabac5637db5e") + letter(idx),
    `<div class="stack">
 <p class="note">${tx("k23f035632142")}</p>
 <div class="pair customFields">${inputs.map((id, j) => `<label class="field"><span>${labels[j]}</span><input id="my${id}" ${[2, 3, 4].includes(j) ? 'inputmode="numeric"' : ''} maxlength="${max[j]}" value="${esc(v[id] ?? '')}" autocomplete="off"></label>`).join('')}</div>
 <p id="alert" role="alert"></p>
 ${s.custom[idx] ? `<p class="note">${tx("kaa729793766b")}</p>${btn('_save', tx("k97dd8d6de73f"), 'Download')}` : ''}
 ${btn('apply:' + idx, tx("k9a53205fd58c"), 'Plus', 'solid')}</div>`,
    true,
  )
}

const labels = () => [
  tx("ke8cb745668f4"),
  tx("k0dd9f4f70aeb"),
  tx("k460941e5e24f"),
]
const attempts = () => s.runs.filter((v) => v !== -1).length
const correct = () => s.runs.filter((v, k) => v === exercises[k].answer).length
function play() {
  const q = exercises[s.q],
    done = s.runs[s.q] !== -1
  const same = s.runs[s.q] === q.answer
  return `<div class="quizHead"><div class="between"><b class="over">${tx("k91d19ae2de7b")}　/　${s.q + 1} · ${exercises.length}</b>
 <span class="note">${tx("k2e2430929c10")}　${correct()} / ${attempts()}</span></div>
 <h2>${tx(...q.say)}</h2>
 <div class="quizRail">${exercises.map((e, i) => `<button type="button" data-act="task:${i}" class="${s.runs[i] === e.answer ? 'correct' : s.runs[i] >= 0 ? 'revise' : ''}" ${chosen(i === s.q)} aria-label="${tx("k1ed9d3a14a87")}${i + 1}">${i + 1}</button>`).join('')}</div></div>
 <div class="compact">${pairView(
   q.pair.map((i) => courses[i]),
   q.lens,
   true,
 )}</div>
 <div class="claims">${labels()
   .map((t, i) =>
     btn(
       'claim:' + i,
       t,
       ['Check', 'X', 'CircleHelp'][i],
       done && i === q.answer ? 'truth' : done && i === s.runs[s.q] ? 'revise' : '',
       done ? 'disabled' : '',
     ),
   )
   .join('')}</div>
 ${
   done
     ? `<div class="panel takeaway conclusion"><span class="round">${icon(same ? 'CircleCheck' : 'FileSearch2', 23)}</span><div class="grow"><h3>${labels()[q.answer]}</h3><p>${tx(...q.why)}</p></div>
 ${attempts() === exercises.length ? btn('again', tx("k4f856c3d4417"), 'RotateCcw') : btn('next', tx("k3c3c3deda02f"), 'ArrowRight', 'solid')}</div>`
     : ''
 }
 <div class="pairsBar">${btn('inspect', tx("kea45246f67c4"), 'Scale', 'small')}${btn('booth', tx("k1ef86add1ee5"), 'NotebookPen', 'small')}</div>`
}
function visit() {
  const side = s.side,
    c = raw(side),
    r = record(s, side, s.n),
    list = questions(c),
    state = summary(s, c.id)
  const selected = list[s.n]
  return `<div class="titleRow"><div><span class="over">${tx("k70ef5550a3ad")}</span><h2>${tx("k0f78d6f1cb08")}</h2></div>
 ${btn('_export', tx("kd2355615673b"), 'Download', 'solid')}</div>
 <div class="desks">${[raw(0), raw(1)].map((v, i) => `<button type="button" data-act="side:${i}" class="tone${i}" ${chosen(i === s.side)}><span class="badge">${letter(i)}</span><b>${esc(topic(v))}</b></button>`).join('')}</div>
 <div class="visit tone${side}">
  <section class="panel pad stack itinerary"><div class="row"><div class="grow"><b>${esc(org(c))}</b><h3>${esc(name(c))}</h3></div>${tile(c)}</div>
  <div class="between references"><span class="num">${esc(c.qr || number(null))}</span>${sourceLink(c)}</div>
  <div class="stages">${list
    .map((q, i) => {
      const progress = evidence(record(s, side, i))
      return `<button type="button" data-act="item:${i}" ${chosen(i === s.n)}><span class="serial">0${i + 1}</span><span class="grow"><b>${qKinds()[i]}</b><small>${status()[progress]}</small></span>${icon(progress === 'written' ? 'FileCheck2' : progress === 'spoken' ? 'MessagesSquare' : 'CircleDashed', 22)}</button>`
    })
    .join('')}</div>
  <p class="note" id="counter">${status().written} ${state.written} / 3</p>
  </section>
  <section class="panel pad stack question">
  <div class="questionText"><div class="over">${qKinds()[s.n]}　/　0${s.n + 1}</div><h3 lang="zh-HK">${selected[0]}</h3><p lang="en">${selected[1]}</p></div>
  ${segments(
    'kind',
    [
      ['pending', tx("kf801aa0f4187")],
      ['spoken', tx("k8ee3e44438d6")],
      ['printed', tx("kc895f5a747ff")],
    ],
    r.kind,
  )}
  <label class="field"><span>${tx("k5a5ce86a655a")}</span><textarea id="response" rows="3" maxlength="330" placeholder="${tx("kd1b6414c4a1c")}">${esc(r.answer)}</textarea></label>
  <div class="evidenceRow"><label class="field"><span>${tx("k48904a2e2247")}</span><input id="ref" value="${esc(r.ref)}" maxlength="160" autocomplete="off"></label><label class="field"><span>${tx("k217a4f9c71f4")}</span><input id="when" type="date" value="${esc(r.date)}" min="1900-01-01" max="9999-12-31"></label></div>
  <p class="note" id="evidenceNote" aria-live="polite">${evidenceNote(r)}</p>
  <div class="actions">${btn('forward', s.n < 2 ? tx("k18d29d0c8a9f") : side === 0 ? tx("k98e0430fd928") : tx("kea6c55f005af"), 'ArrowRight', 'solid grow')}${btn('_save', tx("k8cc389cd2d19"), 'Save')}</div>
  </section>
 </div>`
}
function evidenceNote(r) {
  if (r.kind === 'printed' && evidence(r) !== 'written')
    return tx("kb5b932422362")
  if (evidence(r) === 'written')
    return tx("kafb44f0d70ef")
  if (r.kind === 'spoken')
    return tx("k7621ebae5c9b")
  return tx("k1807c254038f")
}
function updateNotes() {
  const r = record(s, s.side, s.n)
  $('#counter').textContent = status().written + ' ' + summary(s, raw(s.side).id).written + ' / 3'
  $('#evidenceNote').textContent = evidenceNote(r)
  const node = $('.stages [aria-pressed=true]')
  $('small', node).textContent = status()[evidence(r)]
  $('svg', node).outerHTML = icon(
    evidence(r) === 'written' ? 'FileCheck2' : evidence(r) === 'spoken' ? 'MessagesSquare' : 'CircleDashed',
    22,
  )
}
function help() {
  return {
    intro: tx("kff0df6cd442d"),
    steps: [
      [
        tx("k0ed87ab388bd"),
        tx("kd9989f90b4aa"),
      ],
      [
        tx("k4761b53adcd1"),
        tx("kde99baa6636e"),
      ],
      [
        tx("k3e09405a17dd"),
        tx("k1c5aeb443449"),
      ],
    ],
    limit: tx("k00deef5f62cb"),
    sources: [
      ['香港資歷架構 · 資歷學分', qf],
      ['香港資歷架構 · 級別與學習成果', qfLevel],
      ['資歷名冊 · Qualifications Register', qrHome],
      ...courses.map((c) => [c.zh + ' · ' + c.qr, c.url]),
    ],
    credit: tx("k336a4ca3f52a"),
  }
}

async function card() {
  const sheet = await loadImage(images)
  const quiz = s.mode === 'play',
    item = exercises[s.q]
  const selected = quiz ? item.pair.map((i) => courses[i]) : [raw(0), raw(1)]
  const rows = []
  const compareData = compare(...selected)
  for (let i = 0; i < 2; i++) {
    const c = selected[i],
      label = letter(i) + ' · ' + topic(c)
    rows.push([label, name(c) + '　·　' + org(c) + '　·　' + (c.qr || '—')])
    if (quiz || s.mode === 'pair') {
      rows.push([
        level(c),
        number(c.credits) +
          tx("ke5677e239e9a") +
          number(compareData.hours[i]) +
          tx("k517a1eff789f") +
          number(c.contact) +
          tx("k91a010caa510"),
      ])
      rows.push([tx("k7fc2da42f585"), requirement(c)])
      rows.push([
        tx("k1708797f98b0"),
        c.custom
          ? c.source || '—'
          : c.start + ' → ' + c.end + (c.intake ? '　·　' + tx("ke7dc57fd4c9f") + ' ' + c.intake : ''),
      ])
    } else {
      for (const [j, pair] of questions(c).entries()) {
        const r = record(s, i, j)
        const group = letter(i) + (j + 1) + '　' + status()[evidence(r)]
        const notes = [r.answer, r.ref, r.date].filter(Boolean).join('  /  ')
        rows.push([
          group,
          pair.join('\n') + '\n' + (notes || '_______________________________________________'),
        ])
      }
    }
  }
  const title = quiz
    ? tx("k0733eb49b8e1")
    : s.mode === 'pair'
      ? tx("k8ce948abe042")
      : tx("k80fa2d1c784c")
  const notes = quiz
    ? [item.say[0], s.runs[s.q] !== -1 && labels()[s.runs[s.q]] + '　·　' + tx(...item.why)]
    : s.mode === 'pair'
      ? [insight()]
      : [
          tx("k1e834bdbb088"),
        ]
  return poster({
    heading: title,
    tag: tx("k87eea7a770b4"),
    height: 265,
    color: '#403b96',
    back: '#f1f1fc',
    wide: true,
    art: (ctx, w, h) => {
      for (const [i, c] of selected.entries()) {
        const off = (i * w) / 2,
          ink = i ? '#98441b' : '#39398b'
        box(ctx, off, 0, w / 2, h, 0, i ? '#fdf1dd' : '#edebfc')
        const custom = c.custom
        if (!custom) {
          const size = sheet.naturalWidth / 3
          ctx.save()
          ctx.globalCompositeOperation = 'multiply'
          ctx.drawImage(
            sheet,
            (c.id % 3) * size,
            Math.floor(c.id / 3) * size,
            size,
            size,
            off + 27,
            18,
            224,
            224,
          )
          ctx.restore()
        }
        const x = off + (custom ? 34 : 276)
        text(ctx, letter(i) + '　·　' + org(c), x, 64, 25, ink, 710, 'left', w / 2 - 300)
        text(ctx, topic(c), x, 129, 40, '#202438', 800, 'left', w / 2 - 310)
        text(ctx, level(c) + '　/　' + (c.qr || '—'), x, 199, 25, ink, 660, 'left', w / 2 - 310, mono)
      }
    },
    rows,
    notes,
    credit:
      'DD365 · 2027  /  hkqr.gov.hk  ·  hkqf.gov.hk  /  ' +
      tx("kb8548459461e"),
  })
}
function adopt(pair, lens, tab) {
  s.selected = [...pair]
  s.lens = lens
  s.n = 0
  s.side = 0
  show(tab, true)
}
run({
  start: 'pair',
  icon: 'GraduationCap',
  tabs: () => [
    ['pair', tx("kffc680354419"), 'Scale'],
    ['play', tx("k0271f8d532b4"), 'Tickets'],
    ['visit', tx("k679bf37acabd"), 'NotebookPen'],
  ],
  render: (k) => (k === 'pair' ? desk() : k === 'play' ? play() : visit()),
  mount: (k) => {
    s.mode = k
    if (k === 'visit') {
      const r = record(s, s.side, s.n)
      for (const [selector, prop] of [
        ['#response', 'answer'],
        ['#ref', 'ref'],
        ['#when', 'date'],
      ]) {
        listen($(selector), 'input', (e) => {
          const val = e.target.value
          r[prop] = selector === '#when' && !e.target.validity.valid ? '' : val
          updateNotes()
        })
      }
    }
  },
  action(a, arg, rest) {
    const j = +arg
    if (a === 'lens') {
      s.lens = arg
      show()
    }
    if (a === 'pick') picker(j)
    if (a === 'choose') {
      choose(s, j, +rest[0])
      show()
    }
    if (a === 'custom') custom(j)
    if (a === 'apply') {
      const doc = {}
      for (const [i, key] of inputs.entries()) {
        const field = $('#my' + key),
          str = field.value.trim()
        doc[key] = i >= 2 && i <= 4 ? (str ? (/^\d+$/.test(str) ? +str : NaN) : null) : str
      }
      if (!manual(s, j, doc)) {
        $('#alert').textContent = tx("k65422b136433")
        return
      }
      show()
    }
    if (a === 'preset') {
      adopt(
        [
          [0, 4],
          [2, 5],
          [7, 8],
          [0, 1],
        ][j],
        ['entry', 'entry', 'qr', 'size'][j],
        'pair',
      )
    }
    if (a === 'claim') {
      if (claim(s, s.q, j)) {
        show()
        $('.conclusion')?.scrollIntoView({ block: 'nearest' })
      }
    }
    if (a === 'task') {
      s.q = j
      show('play', true)
    }
    if (a === 'next') {
      do {
        s.q = (s.q + 1) % s.runs.length
      } while (s.runs[s.q] !== -1)
      show('play', true)
    }
    if (a === 'again') {
      s.runs = exercises.map(() => -1)
      s.q = 0
      show('play', true)
    }
    if (a === 'inspect' || a === 'booth') {
      const q = exercises[s.q]
      adopt(q.pair, q.lens, a === 'inspect' ? 'pair' : 'visit')
    }
    if (a === 'side') {
      s.side = j
      s.n = 0
      show()
    }
    if (a === 'item') {
      s.n = j
      show()
    }
    if (a === 'kind') {
      record(s, s.side, s.n).kind = arg
      show()
    }
    if (a === 'forward') {
      if (s.n === 2 && s.side === 1) {
        $('#workspace [data-act="_export"]').click()
        return
      }
      if (s.n === 2) {
        s.n = 0
        s.side = 1
      } else s.n++
      show()
      $('.question')?.scrollIntoView({ block: 'nearest' })
    }
  },
  help,
  output: card,
  save: () => s,
  validate: clean,
  load: (v) => {
    s = v
    return s.mode
  },
  reset: () => (s = initial()),
})
