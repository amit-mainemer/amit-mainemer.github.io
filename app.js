/* Deep Stack reads each roadmap's own saved progress. Every course lives on the same
   origin (amit-mainemer.github.io), so their localStorage is visible here. Nothing is
   written and nothing leaves the browser. */
const ROADMAPS = {
  aai:  { path: 'nvidia-aai-certificate-training/',       key: 'ncp-aai-progress-v1',  total: 31, unit: 'lessons' },
  genl: { path: 'nvidia-ncp-genl-llm-training/',          key: 'ncp-genl-progress-v1', total: 45, unit: 'lessons' },
  aii:  { path: 'nvidia-infra-aii-certificate-training/', key: 'ncp-aii-progress-v1',  total: 20, unit: 'lessons' },
  sec:  { path: 'cybersec-academy/',                      key: 'secacademy-progress-v1', total: 31, unit: 'labs' },
}

const safeId = (s) => typeof s === 'string' && /^[\w-]{1,80}$/.test(s)

function readProgress(r, id) {
  let raw
  try { raw = JSON.parse(localStorage.getItem(r.key) || 'null') } catch { return null }
  if (!raw || typeof raw !== 'object') return null
  if (id === 'sec') {
    const done = raw.solved && typeof raw.solved === 'object' ? Object.keys(raw.solved).length : 0
    const [m, l] = typeof raw.last === 'string' ? raw.last.split('/') : []
    return { done, last: safeId(m) && safeId(l) ? `${m}/${l}` : null }
  }
  const done = raw.lessons && typeof raw.lessons === 'object' ? Object.values(raw.lessons).filter(Boolean).length : 0
  const ls = raw.lastSeen
  return { done, last: ls && safeId(ls.moduleId) && safeId(ls.lessonId) ? `${ls.moduleId}/${ls.lessonId}` : null }
}

function segs(el, done, total, cells = total) {
  const on = Math.round((Math.min(done, total) / total) * cells)
  el.replaceChildren(...Array.from({ length: cells }, (_, i) => { const c = document.createElement('i'); if (i < on) c.className = 'on'; return c }))
}

let sumDone = 0, sumTotal = 0, started = 0
for (const [id, r] of Object.entries(ROADMAPS)) {
  const card = document.querySelector(`.layer[data-key="${id}"]`)
  if (!card) continue
  sumTotal += r.total
  const p = readProgress(r, id)
  if (!p || (!p.done && !p.last)) continue
  started++
  sumDone += Math.min(p.done, r.total)

  const status = card.querySelector('[data-status]')
  const complete = p.done >= r.total
  status.textContent = complete ? 'Complete' : 'In progress'
  status.classList.add('on')

  const prog = card.querySelector('[data-prog]')
  segs(prog.querySelector('.segs'), p.done, r.total, Math.min(r.total, 20))
  prog.querySelector('.prog-num').textContent = `${Math.min(p.done, r.total)}/${r.total} ${r.unit}`
  prog.hidden = false

  if (p.last && !complete) {
    const go = card.querySelector('[data-go]')
    const a = document.createElement('a')
    a.className = 'go continue'
    a.href = `${r.path}#/module/${p.last}`
    a.innerHTML = 'Continue where you left off <i aria-hidden="true">→</i>'
    go.replaceWith(a)
  }
}

if (started) {
  const you = document.getElementById('you')
  const pct = Math.round((sumDone / sumTotal) * 100)
  segs(document.getElementById('you-bar'), sumDone, sumTotal, 40)
  document.getElementById('you-num').textContent = `${pct}% · ${started} of 4 started`
  you.hidden = false
}
