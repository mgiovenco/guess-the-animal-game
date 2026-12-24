// Keep the skill sequence predictable while changing the animals each time.
const readingCards = []
const readingWords = ['cat','dog','pig','fox','seal','duck','frog','crab','cow','goat']
const readingNames = [...readingWords, 'lion','monkey','bear','rabbit','tiger',
  'zebra','panda','horse','wolf','turtle']

for (const animal of readingNames) {
  const id = animals.find(entry => entry[1][0].toLowerCase() === animal)[0]
  const first = animal[0]
  const big = first.toUpperCase()
  const letters = [...'bcdfghklmnprstwz']
  function add(level, cue, prompt, answer, hint, pool = letters) {
    readingCards.push({id, animal, level, cue, prompt, answer, hint, pool})
  }
  add(0, big, 'Find the same letter.', big, 'Look for the same shape.', letters.map(l => l.toUpperCase()))
  add(1, big, 'Find the lowercase letter.', first, 'Look for ' + big + ' and its little partner, ' + first + '.')
  add(2, '', 'Say “' + animal + '” slowly. Which letter comes first?', first,
    'Listen to the start of “' + animal + '”.')
  add(3, '_ ' + animal.slice(1), 'Which letter is missing?', first,
    'Say “' + animal + '”. Listen for the first sound.')
  if (readingWords.includes(animal)) {
    add(4, '', 'Which word names the animal?', animal,
      'Look for a word that starts with ' + first + '.', readingWords)
    add(5, 'I see a ___.', 'Finish the sentence.', animal,
      'Name the animal. Look for ' + first + ' at the start.', readingWords)
  }
}

function readingOrder() {
  return [0,1,2,3,4,5].flatMap(level => shuffle(readingCards
    .map((card, index) => card.level === level ? index : -1)
    .filter(index => index >= 0)))
}

function readingOptions(card) {
  // Different initials let a beginning reader use the first sound as a clue.
  const options = [card.answer]
  for (const word of shuffle([...card.pool])) {
    if (!options.some(item => item[0] === word[0])) options.push(word)
    if (options.length === 3) break
  }
  return shuffle(options)
}

function readingFeedback(card, game, correct) {
  if (!correct) return game.tried.size ? card.hint : ''
  const {animal, level} = card
  if (level === 1) return animal[0].toUpperCase() + ' and ' + animal[0] + ' make a pair!'
  if (level === 5) return 'I see a ' + animal + '!'
  if (level === 4) return 'Great reading, Owen! ' + animal + '!'
  return animal[0].toUpperCase() + ' is for ' + animal + '!'
}

async function paintReading(card, correct) {
  const canvas = $('position')
  const c = canvas.getContext('2d')
  const cue = correct ? (card.level === 5 ? 'I see a ' + card.animal + '.' : card.animal) : card.cue
  activeScene = card
  $('retry').hidden = true
  canvas.setAttribute('aria-label', card.animal + '  ' + cue)
  c.setTransform(2,0,0,2,0,0)
  c.fillStyle = '#fff4d7'
  c.fillRect(0,0,400,400)
  c.fillStyle = '#164734'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = 'bold ' + (cue.length === 1 ? 96 : 60) + 'px sans-serif'
  c.fillText(cue,200,326,352)
  try {
    const tile = await animalTile(card.id)
    if (activeScene !== card) return
    const scale = Math.min(326 / tile.width, (cue ? 222 : 310) / tile.height)
    const w = tile.width * scale
    const h = tile.height * scale
    c.drawImage(tile,200-w/2,(cue ? 144 : 200)-h/2,w,h)
  } catch {
    if (activeScene === card) $('retry').hidden = false
  }
}
