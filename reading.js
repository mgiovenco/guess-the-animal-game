// Each row supplies five activities for the same animal.
// Word gap, look-alikes, rhyme, sentence completion, then a short story.
const readingLessons = [
  ['c_t','a','cap cut','hat cup cot','The cat can ___ up a tree.','climb bake read',
    'The cat naps on a mat. Then it hops on the bed. Where is it now?', 'bed mat rug'],
  ['d_g','o','dig dot','log dig lip','The dog can wag its ___.','tail book cup',
    'Sam has a ball and a stick. The dog runs off with the stick. What does Sam still have?', 'ball stick bone'],
  ['p_g','i','peg pin','wig bin log','The pig rolls in the ___.','mud sky sun',
    'The pig finds a bun in a box. It puts the bun in a bag. Where is the bun now?', 'bag box pan'],
  ['f_x','o','fix fog','box fan mix','The fox can sniff with its ___.','nose tail toes',
    'A fox sees a red van and a blue bus. It gets on the bus. What color is its ride?', 'blue red pink'],
  ['d_ck','u','dock dust','truck desk rock','The duck can ___ in a pond.','swim read sew',
    'The duck swims past a log. It stops by a rock. Where does it stop?', 'rock log nest'],
  ['fr_g','o','fog from','dog fig rug','The frog can ___ from pad to pad.','hop knit bake',
    'The frog hops off a log and into a pond. What was it on first?', 'log pad rock'],
  ['cr_b','a','crib grab','cab cub cap','The crab has two big ___.','claws wings beaks',
    'A crab digs in wet sand. It finds a shell and puts it on a rock. What did it find?', 'shell sand rock'],
  ['c_w','o','cub now','how pig cup','The cow eats green ___.','grass milk wool',
    'The cow sees a dog at the gate. A pig is in the barn. Who is at the gate?', 'dog pig cow'],
  ['g__t','oa','coat got','boat go get','The goat eats leaves from a ___.','tree sun sky',
    'The goat has a red hat and a tan bag. The wind blows the hat away. What is left?', 'bag hat kite'],
  ['s__l','ea','seat sell','wheel sail bell','The seal dives into the ___.','sea sun sky',
    'The seal eats a fish. Then it naps on a rock. What did it do first?', 'eat nap jump'],
  ['sh__p','ee','ship sleep','deep shop step','Soft ___ grows on a sheep.','wool bark silk',
    'A sheep runs to a gate. The gate is shut. What blocks the path?', 'gate log rock'],
  ['sn_ke','a','snack skate','cake sock neck','The snake sticks out its ___.','tongue wings feet',
    'A snake hides in a boot. Ben puts the boot in a box. What is the snake inside besides the boot?', 'box bag tub'],
  ['wh_le','a','wheel while','tail wall hill','The whale swims in the ___.','sea nest sky',
    'A whale sees a ship. The ship sails away. What is now far from the whale?', 'ship fin tail'],
  ['sh_rk','a','sharp park','park shirt fork','The shark has sharp ___.','teeth wool paws',
    'A shark swims under a boat. What is above the shark?', 'boat sand crab'],
  ['b__r','ea','bead dear','chair bee ear','The bear has big ___.','paws wings fins',
    'The bear puts jam on bread. It eats the bread but saves a plum. What is left to eat?', 'plum bread jam'],
  ['m__se','oo','mouse moon','goose moss rose','A moose has four ___.','legs tails noses',
    'A moose walks past a tent and stops at a lake. Where does it stop?', 'lake tent hill'],
  ['g__se','oo','moose goes','loose grass house','The goose flaps its ___.','wings legs nose',
    'A goose has a red cup and a blue dish. It drinks from the cup. What color is the cup?', 'red blue tan'],
  ['sk_nk','u','sink sunk','trunk skate pink','The skunk can make a bad ___.','smell song cake',
    'A skunk sees a cat in a bin. A pup is next to the bin. Who is inside it?', 'cat pup skunk'],
  ['_wl','o','oil own','howl oil all','The owl can ___ at night.','fly knit read',
    'An owl sits in a nest. It flies to a tree. Where was it before it flew?', 'nest tree boat'],
  ['h_rse','o','house hose','course hat mouse','The horse can run very ___.','fast wet soft',
    'A horse pulls a cart. A hen sits in the cart. Who is getting a ride?', 'hen horse duck']
]

const readingCards = []
for (const [gap, missing, near, rhyme, sentence, words, story, answers] of readingLessons) {
  const animal = gap.replace(/_+/, missing)
  const id = animals.find(entry => entry[1][0].toLowerCase() === animal)[0]
  function add(level, cue, prompt, choices, hint, praise) {
    const pool = choices.split(' ')
    readingCards.push({id, animal, level, cue, prompt, pool, answer: pool[0], hint, praise})
  }
  const vowels = missing.length === 1 ? ['a','e','i','o','u'] : ['oa','ee','oo','ea']
  add(0, gap, 'What goes in the blank?', [missing, ...vowels.filter(v => v !== missing)].join(' '),
    'Say the name slowly. Try each spelling.', animal + ' is spelled ' + [...animal].join(' · ') + '.')
  add(1, '', 'Which word matches the picture?', animal + ' ' + near,
    'Read all the way to the end.', 'You read “' + animal + '”!')
  add(2, animal, 'Which word rhymes with ' + animal + '?', rhyme,
    'Say each pair out loud. Listen to the ending.', animal + ' and ' + rhyme.split(' ')[0] + ' rhyme!')
  add(3, '', sentence, words, 'Read it with each word. Which one makes sense?', sentence.replace('___', words.split(' ')[0]))
  add(4, '', story, answers, 'Read it again. Look for a clue in the story.', 'You found the answer, Owen!')
}

function readingOrder() {
  return [0,1,2,3,4].flatMap(level => shuffle(readingCards
    .map((card, index) => card.level === level ? index : -1)
    .filter(index => index >= 0)))
}

function readingOptions({answer, pool}) {
  return shuffle([answer, ...shuffle(pool.slice(1)).slice(0,2)])
}

function readingFeedback(card, game, correct) {
  return correct ? card.praise : game.tried.size ? card.hint : ''
}

async function paintReading(card, correct) {
  const canvas = $('position')
  const c = canvas.getContext('2d')
  const cue = correct ? card.animal : card.cue
  // Answering can trigger a second draw while the first image is decoding.
  const request = {card, correct}
  activeScene = request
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
    if (activeScene !== request) return
    const scale = Math.min(326 / tile.width, (cue ? 222 : 310) / tile.height)
    const w = tile.width * scale
    const h = tile.height * scale
    c.drawImage(tile,200-w/2,(cue ? 144 : 200)-h/2,w,h)
  } catch {
    if (activeScene === request) $('retry').hidden = false
  }
}
