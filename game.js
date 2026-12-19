const $ = id => document.getElementById(id)
const form = document.querySelector('form')
const input = form.querySelector('input')
const speech = window.speechSynthesis
const deck = animals.slice()
let current, guesses, solved = 0, done, drawing = 0

// Keep the original safari atlas coordinates and remove neighboring sprite edges.
async function show(id) {
  const ticket = ++drawing
  const [sheet, rect, cuts = []] = sprites[id] || ['spider']
  const image = new Image()
  image.src = sheet === 'spider' ? 'spider.svg' : sheet + '.png'
  await image.decode()
  if (ticket !== drawing) return
  const tile = document.createElement('canvas')
  const crop = rect || [0, 0, image.width, image.height]
  tile.width = crop[2]
  tile.height = crop[3]
  const pen = tile.getContext('2d')
  pen.drawImage(image, ...crop, 0, 0, tile.width, tile.height)
  for (const [side, start, end, edge] of cuts) {
    pen.clearRect(side < 0 ? 0 : edge, start, side < 0 ? edge : tile.width - edge, end - start + 1)
  }
  const canvas = $('picture')
  canvas.width = canvas.clientWidth * 2
  canvas.height = canvas.clientHeight * 2
  const scale = Math.min(canvas.width / tile.width, canvas.height / tile.height)
  const w = tile.width * scale, h = tile.height * scale
  canvas.getContext('2d').drawImage(tile, (canvas.width-w)/2, canvas.height-h, w, h)
  canvas.setAttribute('aria-label', id === 'guide' ? 'Safari guide' : current[1][0])
}
new ResizeObserver(() => show(done ? current[0] : 'guide')).observe($('picture'))

function clean(word) {
  return word.trim().toLowerCase().replace(/^(a|an|the)\s+/, '').replace(/[^a-z]/g, '')
}
const names = animals.map(([, aliases]) => aliases.map(clean))
const known = new Set([...names.flat(), 'rat','bat','hen','hog','ant','cow','bee','eel','yak','emu','cod','fly','owl','ape','mole','hare','fish','mouse','goose','moose','seal','monkey','donkey','llama','parakeet','leopard','jaguar','tortoise'])

// Count insertions, deletions, substitutions and swapped neighboring letters.
function distance(a,b) {
  const rows = Array.from({length:a.length+1}, (_,i) => Array.from({length:b.length+1}, (_,j) => i || j))
  for (let i=1; i<=a.length; i++) {
    for (let j=1; j<=b.length; j++) {
      rows[i][j] = Math.min(rows[i-1][j]+1, rows[i][j-1]+1,
        rows[i-1][j-1] + Number(a[i-1] !== b[j-1]))
      if (i>1 && j>1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i-2][j-2]+1)
      }
    }
  }
  return rows[a.length][b.length]
}
function matches(word, animal) {
  const answers = names[animals.indexOf(animal)]
  if (known.has(word)) return answers.includes(word)
  if (word.endsWith('s') && known.has(word.slice(0,-1))) return answers.includes(word.slice(0,-1))
  return word.length >= 3 && answers.some(a => distance(word,a) <= (a.length >= 7 ? 2 : 1))
}

function update() {
  const left = 10 - guesses.size
  $('count').textContent = left + (left === 1 ? ' guess left' : ' guesses left')
  $('dots').innerHTML = '<i>♥</i>'.repeat(left) + '<i class="spent">♥</i>'.repeat(10-left)
  $('history').textContent = guesses.size ? 'Tried: ' + [...guesses.values()].join(', ') : ''
  $('score').textContent = solved + ' / ' + animals.length
}

function round() {
  speech?.cancel()
  current = deck.pop()
  guesses = new Map()
  done = false
  $('prompt').textContent = 'Who am I?'
  $('message').textContent = ''
  $('clues').replaceChildren(...current[2].map(text => {
    const item = document.createElement('li')
    item.textContent = text
    return item
  }))
  form.hidden = false
  $('next').hidden = true
  show('guide')
  update()
  if (matchMedia('(pointer:fine)').matches) input.focus({preventScroll:true})
}

function start() {
  for (let i=deck.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1))
    ;[deck[i],deck[j]] = [deck[j],deck[i]]
  }
  round()
}
form.onsubmit = event => {
  event.preventDefault()
  if (done) return
  const raw = input.value.trim(), word = clean(raw)
  input.value = ''
  input.focus()
  if (!word || guesses.has(word)) {
    $('message').textContent = word ? 'You tried that one already!' : 'Type an animal name first.'
    return
  }
  const win = matches(word,current)
  if (!win) guesses.set(word,raw)
  if (!win && guesses.size < 10) {
    $('message').textContent = 'Not quite. Try another animal!'
    update()
    return
  }
  done = true
  speech?.cancel()
  if (win) solved++
  update()
  document.querySelector('.guesses').hidden = true
  form.hidden = true
  $('prompt').textContent = current[1][0]
  $('message').textContent = (win ? 'You got it, Owen!' : 'Good try, Owen!') +
    (deck.length ? '' : ' You found ' + solved + ' of 50 animals!')
  $('next').textContent = deck.length ? 'Next animal →' : 'Play again'
  $('next').hidden = false
  show(current[0])
  window.scrollTo(0,0)
}
$('next').onclick = () => {
  document.querySelector('.guesses').hidden = false
  if (deck.length) round()
  else {
    solved = 0
    deck.push(...animals)
    start()
  }
  window.scrollTo(0,0)
}
$('listen').hidden = !speech
$('listen').onclick = () => {
  speech.cancel()
  const voice = new SpeechSynthesisUtterance($('prompt').textContent + '. ' + current[2].join(' '))
  voice.lang = 'en-US'
  voice.rate = .88
  speech.speak(voice)
}
start()
