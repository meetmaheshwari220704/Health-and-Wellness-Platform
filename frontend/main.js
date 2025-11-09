const form = document.getElementById('form')
const resultEl = document.getElementById('result')
const historyEl = document.getElementById('history')
form.addEventListener('submit', async (e) => {
  e.preventDefault()
  const name = document.getElementById('name').value || 'Guest'
  const height = Number(document.getElementById('height').value)
  const weight = Number(document.getElementById('weight').value)
  const res = await fetch('/api/plan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, height, weight })
  })
  const data = await res.json()
  resultEl.innerHTML = `
    <h2>${data.name} — BMI: ${data.bmi} (${data.category})</h2>
    <h3>Diet Recommendations</h3>
    <ul>${data.diet.map(i => '<li>'+i+'</li>').join('')}</ul>
    <h3>Workout Recommendations</h3>
    <ul>${data.workouts.map(i => '<li>'+i+'</li>').join('')}</ul>
  `
  const hist = await fetch('/api/progress/' + encodeURIComponent(data.name))
  const histData = await hist.json()
  if (histData.length) {
    historyEl.innerHTML = '<strong>Session History</strong><ul>' + histData.map(h => '<li>'+h.time+': BMI '+h.bmi+' ('+h.category+')</li>').join('') + '</ul>'
  } else {
    historyEl.innerHTML = ''
  }
})
