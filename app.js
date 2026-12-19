/* Every course lives on the same origin (amit-mainemer.github.io), so its saved progress
   is visible here. This only reads it to show a bar and a continue link on each box.
   Nothing is written and nothing leaves the browser. */
const ROADMAPS = {
  aai:  { path: 'nvidia-aai-certificate-training/',       key: 'ncp-aai-progress-v1',    total: 31, unit: 'lessons' },
  genl: { path: 'nvidia-ncp-genl-llm-training/',          key: 'ncp-genl-progress-v1',   total: 45, unit: 'lessons' },
  aii:  { path: 'nvidia-infra-aii-certificate-training/', key: 'ncp-aii-progress-v1',    total: 20, unit: 'lessons' },
  sec:  { path: 'cybersec-academy/',                      key: 'secacademy-progress-v1', total: 31, unit: null }  // no count shown, just the bar,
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

for (const [id, r] of Object.entries(ROADMAPS)) {
  const card = document.querySelector(`.card[data-key="${id}"]`)
  const p = card && readProgress(r, id)
  if (!p || (!p.done && !p.last)) continue

  const done = Math.min(p.done, r.total)
  const prog = card.querySelector('[data-prog]')
  prog.querySelector('.bar i').style.width = `${(done / r.total) * 100}%`
  const num = prog.querySelector('.num')
  if (r.unit) num.textContent = `${done}/${r.total} ${r.unit}`
  else num.remove()
  prog.hidden = false

  // The whole box is a link; point it at the last lesson so it picks up where you left off.
  if (p.last && done < r.total) {
    card.href = `${r.path}#/module/${p.last}`
    card.querySelector('[data-go]').innerHTML = 'Continue <i aria-hidden="true">→</i>'
  }
}
