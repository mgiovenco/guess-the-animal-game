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
  ['bear','in a tent','playing a drum'],
  ["lion","in the bathroom","brushing its teeth"],
  ["zebra","on a soccer field","kicking a ball"],
  ["giraffe","beside a tree","eating leaves"],
  ["hippo","in a swimming pool","floating on a pink ring"],
  ["gorilla","in the gym","lifting weights"],
  ["chimpanzee","on a picnic blanket","peeling a banana"],
  ["rhino","in the garden","pushing a wheelbarrow"],
  ["cheetah","on a racetrack","running"],
  ["ostrich","at the playground","jumping rope"],
  ["crocodile","in the kitchen","baking cookies"],
  ["elephant","at an easel","painting a picture"],
  ["meerkat","on the roof","looking through a telescope"],
  ["flamingo","in a pond","standing on one leg"],
  ["monkey","on a swing","swinging"],
  ["leopard","on a tree branch","sleeping"],
  ["buffalo","on a dirt road","pulling a wagon"],
  ["tiger","in a boat","rowing"],
  ["panda","in a bamboo forest","climbing bamboo"],
  ["peacock","in a flower garden","showing its feathers"],
  ["camel","in the desert","walking"],
  ["red panda","on stage","playing the guitar"],
  ["orangutan","in the bedroom","making the bed"],
  ["snake","on a branch","curling around a branch"],
  ["yak","in the mountains","eating grass"],
  ["koala","in a tree","hugging a tree"],
  ["kangaroo","on a basketball court","bouncing a ball"],
  ["platypus","underwater","swimming"],
  ["parrot","on a ship","perching on a wheel"],
  ["frog","on a lily pad","catching a fly"],
  ["butterfly","on a flower","drinking nectar"],
  ["sloth","in a tree","hanging from a branch"],
  ["toucan","on a fence","holding a banana"],
  ["dog","in the park","chasing a ball"],
  ["cat","in the kitchen","drinking milk"],
  ["horse","on a farm","jumping over a fence"],
  ["cow","in the barn","eating hay"],
  ["sheep","on a grassy hill","flying a kite"],
  ["goat","in the mountains","climbing rocks"],
  ["pig","on the porch","blowing bubbles"],
  ["donkey","on a path","carrying baskets"],
  ["chicken","in a nest","sitting on eggs"],
  ["duck","in the bathtub","taking a bath"],
  ["goose","on the crosswalk","crossing the street"],
  ["rabbit","in the garden","watering flowers"],
  ["hamster","in a wheel","running"],
  ["mouse","under the table","eating cheese"],
  ["puppy","in a car","looking out the window"],
  ["kitten","on a purple rug","playing with yarn"],
  ["penguin","on a frozen lake","ice skating"],
  ["polar bear","in the snow","building a snowman"],
  ["seal","on the ice","balancing a ball"],
  ["walrus","in the bathroom","brushing its tusks"],
  ["dolphin","above the waves","jumping"],
  ["whale","in the ocean","spouting water"],
  ["shark","underwater","swimming"],
  ["octopus","at a piano","playing the piano"],
  ["crab","on the beach","building a sandcastle"],
  ["turtle","on the sand","crawling"],
  ["seahorse","underwater","curling its tail"],
  ["starfish","on a rock","resting on a rock"],
  ["jellyfish","underwater","floating"],
  ["lobster","at a desk","cutting paper"],
  ["puffin","on a cliff","carrying fish"],
  ["sea lion","on a dock","waving"],
  ["bear","at a picnic table","eating honey"],
  ["fox","in the forest","reading a map"],
  ["raccoon","beside a stream","washing an apple"],
  ["squirrel","under a tree","burying an acorn"],
  ["beaver","beside the water","chewing a log"],
  ["skunk","in a flower garden","smelling a flower"],
  ["deer","by a pond","drinking water"],
  ["moose","on a mountain trail","carrying a backpack"],
  ["owl","in a library","reading a book"],
  ["eagle","above the mountains","flying"],
  ["wolf","on a rock","howling"],
  ["hedgehog","on the sidewalk","riding a skateboard"],
  ["otter","in the river","floating on its back"],
  ["bat","in a cave","hanging upside down"],
  ["spider","in a window","spinning a web"],
  ["porcupine","in the yard","raking leaves"],
  ["llama","on the road","riding a bicycle"],
  ["alpaca","in an armchair","knitting a scarf"],
  ["ant","on the grass","carrying a leaf"],
  ["bee","on a sunflower","collecting nectar"],
  ["snail","on a mushroom","climbing"],
  ["ladybug","on a leaf","sliding"],
  ["dog","in a fire truck","driving"],
  ["cat","on stage","playing the violin"]
]

function shuffle(items) {
  for (let i=items.length-1; i>0; i--) {
    const j = Math.floor(Math.random()*(i+1))
    ;[items[i],items[j]] = [items[j],items[i]]
  }
  return items
}

const modes = [...document.querySelectorAll('nav button')]
const games = modes.map(() => ({}))
let mode = 0

function question(game) {
  const cards = [null, scenes, scenes, positions, storyCards, mathCards, readingCards][mode]
  if (!game.order || game.index === cards.length) {
    game.order = mode === 6 ? readingOrder() : shuffle(cards.map((_,i) => i))
    game.index = 0
    if (mode === 4) game.completed = 0
  }
  const id = game.order[game.index]
  if (mode === 4) {
    game.rewarded = false
    game.tried = new Set()
    return
  }
  if (mode === 6) {
    game.options = readingOptions(cards[id])
    game.tried = new Set()
    return
  }
  if (mode === 5) {
    const answer = cards[id].answer
    const others = shuffle(["0","1","2","3","4","5"].filter(n => n !== answer))
    game.options = shuffle([answer, ...others.slice(0, 2)])
    game.tried = new Set()
    return
  }
  if (mode === 3) {
    game.options = shuffle([...positions[id].options])
    game.tried = new Set()
    return
  }
  // Use specific alternatives so nearby objects don't make two answers true.
  const places = ['in a tent','on a swing','on the roof','in a swimming pool','in a cave',
    'on stage','on the couch','in the bathtub','in a fire truck','in a nest',
    'in the desert','on a frozen lake','in the gym','in a car','in the bathroom']
  const actions = ['baking cookies','playing the guitar','building a snowman','knitting a scarf',
    'jumping rope','flying a kite','reading a book','blowing bubbles','riding a bicycle',
    'playing a drum','cutting paper','taking a bath','lifting weights','eating a carrot']
  const answer = scenes[id][mode]
  const alternatives = (mode === 1 ? places : actions).filter(text => text !== answer)
  game.options = shuffle([answer, ...shuffle(alternatives).slice(0,2)])
  game.tried = new Set()
}

function drawPractice() {
  const game = games[mode]
  if (!game.order) question(game)
  const id = game.order[game.index]
  const reading = mode === 6
  $('practice').classList.toggle('reading', reading)
  const math = mode === 5
  $('practice').classList.toggle('math', math)
  const card = reading ? readingCards[id] : math ? mathCards[id] : mode === 3 ? positions[id] : null
  const total = game.order.length
  $('practice').classList.toggle('describing', mode === 4)
  if (mode === 4) {
    photos.hidden = false
    $('position').hidden = true
    showStory(id)
    describeScene(game, id)
    return
  }
  const animal = card ? card.animal : scenes[id][0]
  const answer = card ? card.answer : scenes[id][mode]
  const correct = game.tried.has(answer)
  const finished = correct && game.index === total-1
  $('practiceScore').textContent = (game.index + Number(correct)) + ' / ' + total
  photos.hidden = !!card
  $('position').hidden = !card
  if (reading) paintReading(card, correct)
  else if (math) paintMath(card, correct)
  else if (card) paintPosition(card)
  else showPhoto(id, animal)
  $('question').textContent = reading ? card.prompt : math ? mathPrompt(card) : mode !== 2 ? 'Where is the '+animal+'?' : 'What is the '+animal+' doing?'
  $('choices').replaceChildren(...game.options.map((option,i) => {
    const button = document.createElement('button')
    button.textContent = reading ? option : option[0].toUpperCase()+option.slice(1)
    button.dataset.letter = 'ABC'[i]
    button.disabled = correct || game.tried.has(option)
    if (correct && option === answer) button.className = 'right'
    button.onclick = () => {
      if (option === answer && !game.tried.has(option)) celebrateRound()
      game.tried.add(option)
      drawPractice()
      const focus = nextFocusTarget()
      focus?.focus({preventScroll:true})
    }
    return button
  }))
  $('feedback').textContent = reading ? readingFeedback(card, game, correct) : math
    ? correct ? 'Great counting, Owen!' : game.tried.size
      ? card.add ? 'Count both groups together.' : 'Count only the animals without an X.'
      : ''
    : correct ? 'The '+animal+' is '+answer+'.' :
    game.tried.size ? 'Look again, Owen. Try another one!' : ''
  $('advance').hidden = !correct
  $('advance').textContent = finished ? 'Great job! Play again' : math ? 'Next puzzle →' : 'Next picture →'
}

function showPhoto(id, animal) {
  // Original sheet has 12 tiles, then five sheets of 16 and one of 8.
  const sheet = id < 12 ? 0 : 1 + Math.floor((id-12)/16)
  const tile = sheet ? (id-12)%16 : id
  const file = 'scenes' + (sheet || '') + '.png'
  showTile(file, tile, 4, sheet === 0 ? 3 : sheet === 6 ? 2 : 4, 'Picture of a ' + animal)
}

function showTile(file, tile, columns, rows, alt, inset = 0) {
  activeScene = null
  if (photos.dataset.file !== file) {
    photos.dataset.file = file
    photos.style.visibility = 'hidden'
    photos.src = file
    checkPicture()
  }
  const scale = 100 / (1 - 2 * inset)
  photos.style.width = columns * scale + '%'
  photos.style.height = rows * scale + '%'
  photos.style.left = -(tile % columns + inset) * scale + '%'
  photos.style.top = -(Math.floor(tile / columns) + inset) * scale + '%'
  photos.alt = alt
  checkPicture()
}

function nextFocusTarget() {
  return $('advance').hidden ? document.querySelector('#choices button:enabled') : $('advance')
}

$('advance').onclick = () => {
  const game = games[mode]
  if (mode === 4 && game.tried.size === $('choices').childElementCount) game.completed++
  game.index++
  question(game)
  drawPractice()
  window.scrollTo(0,0)
}
const photos = $('photos')
function checkPicture() {
  if ([3,5,6].includes(mode)) return
  photos.style.visibility = photos.complete && photos.naturalWidth ? 'visible' : 'hidden'
  $('retry').hidden = !photos.complete || photos.naturalWidth > 0
}
photos.onerror = photos.onload = checkPicture
$('retry').onclick = () => {
  if ([3,5,6].includes(mode)) {
    activeScene = null
    drawPractice()
    return
  }
  photos.src = photos.dataset.file + '?retry=' + Date.now()
  checkPicture()
}
checkPicture()

modes.forEach((button,i) => {
  button.onclick = () => {
    mode = i
    const title = button.getAttribute('aria-label')
    const split = title.lastIndexOf(' ') + 1
    const accent = document.createElement('em')
    accent.textContent = title.slice(split) + '!'
    const heading = document.querySelector('h1')
    heading.replaceChildren(title.slice(0, split), accent)
    heading.classList.toggle('long-title', title.length > 20)
    modes.forEach((item,j) => item.setAttribute('aria-pressed',j===mode))
    $('original').hidden = mode !== 0
    $('score').hidden = mode !== 0
    $('practice').hidden = mode === 0
    $('practiceScore').hidden = mode === 0
    if (mode) drawPractice()
    window.scrollTo(0,0)
  }
})
