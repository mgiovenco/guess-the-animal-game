// Each picture has a place and an action. The two games share the same scenes.
const scenes = [
  ['cat','on the couch','sleeping'],
  ['puppy','on the beach','digging a hole'],
  ['monkey','in a tree','hanging upside down'],
  ['rabbit','in the garden','eating a carrot'],
  ['duck','in the pond','swimming'],
  ['elephant','beside the river','spraying water'],
  ['panda','on a rock','reading a book'],
  ['pig','in the mud','rolling in mud'],
  ['parrot','in the sky','flying'],
  ['cow','in the barn','drinking water'],
  ['penguin','on a snowy hill','sliding'],
  ['bear','in a tent','playing a drum']
]

function shuffle(items) {
  for (let i=items.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1))
    ;[items[i],items[j]] = [items[j],items[i]]
  }
  return items
}

const modes = [...document.querySelectorAll('nav button')]
const games = [null, {}, {}]
let mode = 0

function question(game) {
  if (!game.order || game.index === scenes.length) {
    game.order = shuffle(scenes.map((_,i) => i))
    game.index = 0
  }
  const id = game.order[game.index]
  const other = shuffle(scenes.filter((_,i) => i !== id))
  game.options = shuffle([scenes[id], ...other.slice(0,2)]).map(row => row[mode])
  game.tried = new Set()
}

function drawPractice() {
  const game = games[mode]
  if (!game.order) question(game)
  const id = game.order[game.index]
  const animal = scenes[id][0]
  const answer = scenes[id][mode]
  const correct = game.tried.has(answer)
  const finished = correct && game.index === scenes.length-1
  $('practiceScore').textContent = (game.index + Number(correct)) + ' / ' + scenes.length
  photos.style.left = -(id%4)*100 + '%'
  photos.style.top = -Math.floor(id/4)*100 + '%'
  photos.alt = 'Picture of a ' + animal
  $('question').textContent = mode === 1 ? 'Where is the '+animal+'?' : 'What is the '+animal+' doing?'
  $('choices').replaceChildren(...game.options.map((option,i) => {
    const button = document.createElement('button')
    button.textContent = option[0].toUpperCase()+option.slice(1)
    button.dataset.letter = 'ABC'[i]
    button.disabled = correct || game.tried.has(option)
    if (correct && option === answer) button.className = 'right'
    button.onclick = () => {
      game.tried.add(option)
      drawPractice()
      const focus = nextFocusTarget()
      focus?.focus({preventScroll:true})
    }
    return button
  }))
  $('feedback').textContent = correct ? 'The '+animal+' is '+answer+'.' :
    game.tried.size ? 'Look again, Owen. Try another one!' : ''
  $('advance').hidden = !correct
  $('advance').textContent = finished ? 'Great job! Play again' : 'Next picture →'
}

function nextFocusTarget() {
  return $('advance').hidden ? document.querySelector('#choices button:enabled') : $('advance')
}

$('advance').onclick = () => {
  const game = games[mode]
  game.index++
  question(game)
  drawPractice()
  window.scrollTo(0,0)
}
const photos = $('photos')
function checkPicture() {
  $('retry').hidden = !photos.complete || photos.naturalWidth > 0
}
photos.onerror = photos.onload = checkPicture
$('retry').onclick = () => {
  photos.src = 'scenes.png?retry=' + Date.now()
  checkPicture()
}
checkPicture()

modes.forEach((button,i) => {
  button.onclick = () => {
    mode = i
    modes.forEach((item,j) => item.setAttribute('aria-pressed',j===mode))
    $('original').hidden = mode !== 0
    $('score').hidden = mode !== 0
    $('practice').hidden = mode === 0
    $('practiceScore').hidden = mode === 0
    if (mode) drawPractice()
    window.scrollTo(0,0)
  }
})
