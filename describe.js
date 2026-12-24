// Artwork and prompts follow the sheets in reading order.
const storySheets = [
  { start: 0, size: 5 },
  { start: 25, size: 5 },
  { start: 50, size: 5 },
  { start: 75, size: 4 },
  { start: 91, size: 3 }
]

const storyCards = [
  ["puppy flying a kite","What is at the end of the string?","What is beside the basket?","What makes a kite fly?"],
  ["kitten making pancakes","What is up in the air?","What is melting on the stack?","What would you put on a pancake?"],
  ["rabbit picking apples","Where are the apples growing?","What is in the basket?","How could the rabbit reach higher?"],
  ["puppy washing a car","What is in the puppy’s paw?","Where is the yellow duck?","Why is there foam on the car?"],
  ["bear selling lemonade","What fruit is on the counter?","What is in the pitcher?","How would the drink taste?"],
  ["monkey building a tower","What shape is on top?","Who is sitting by the books?","What could knock the tower down?"],
  ["fox roasting a marshmallow","What is on the stick?","Where could the fox sleep?","How do you know it’s nighttime?"],
  ["elephant blowing bubbles","What is the trunk holding?","What is beside the elephant’s feet?","What happens if you touch a bubble?"],
  ["lion celebrating a birthday","How many candles can you count?","What is tied around the presents?","What song could we sing?"],
  ["pig jumping in a puddle","What is the pig wearing?","Who is watching the splash?","How did the puddle get there?"],
  ["giraffe looking through a telescope","What is the giraffe looking through?","What is stacked on the table?","What might look bigger now?"],
  ["panda eating watermelon","What fruit is the panda eating?","Who is sitting on a rock?","What would you pack for a picnic?"],
  ["frog fishing","What is jumping out of the water?","What is flying above the frog?","What is making the splash?"],
  ["raccoon taking a photo","What is the raccoon holding?","Where is the blue bird?","What would you take a picture of?"],
  ["hedgehog pushing a stroller","Who is riding in the stroller?","What matches the pink bow?","Where could they sit down?"],
  ["penguin wrapping a present","What color is the ribbon?","What could cut the ribbon?","What might be inside the box?"],
  ["owl carrying mail","What is the owl carrying?","What is below the owl?","Who might get the letter?"],
  ["tiger playing drums","What is in the tiger’s paws?","What shape is on the big drum?","What sound would you hear?"],
  ["zebra washing dishes","What is in the zebra’s hands?","Where is the yellow sponge?","Why are there bubbles in the sink?"],
  ["cheetah driving a race car","What is on the cheetah’s head?","What colors are on the flag?","What does the flag tell the driver?"],
  ["hippo playing tennis","What is the hippo holding?","Where are the extra balls?","How do you hit the ball?"],
  ["gorilla shopping for food","What fruit is in the gorilla’s hand?","What else is in the cart?","What food would you pick?"],
  ["crocodile brushing its teeth","What is the crocodile holding?","Where is the little duck?","When do you brush your teeth?"],
  ["flamingo dancing","What is on the bird’s head?","Where is the pink bag?","How could you pose like that?"],
  ["koala flying a plane","What color is the plane?","What can you see far below?","Where would you fly?"],
  ["cow painting a fence","What is on the brush?","Where is the red barn?","Why are some boards still white?"],
  ["pony pulling pumpkins","What is in the cart?","What fruit is above the pony?","Why does the cart have wheels?"],
  ["goat kicking a soccer ball","What is near the goat’s foot?","Where is the orange cone?","Where should the ball go to score?"],
  ["sheep getting a haircut","Who is cutting the wool?","What is on the floor?","How might the sheep feel now?"],
  ["duck splashing with ducklings","How many little ducks are behind it?","What is above the ducks?","Why would a duck wear boots?"],
  ["rooster crowing at sunrise","What is the rooster standing on?","Where is the sun?","What sound is the rooster making?"],
  ["donkey eating cake","What fruit is on the cake?","What is floating near the present?","How do you know it’s a party?"],
  ["chick hatching","What broke open?","What is next to the feather?","How did the chick get out?"],
  ["mouse sailing a cheese boat","What does the boat look like?","Who is sitting on the lily pad?","What helps the boat move?"],
  ["hamster playing a trumpet","What is on the hamster’s hat?","What shiny prize can you see?","How would you play that instrument?"],
  ["guinea pig eating lettuce","What is in its mouth?","What is in the basket?","What would help the plants grow?"],
  ["kitten catching a fish","What is in the net?","Who is beside the bucket?","Where could the kitten put the fish?"],
  ["puppy skateboarding","What is under the puppy’s feet?","Where is the fountain?","What could protect its head?"],
  ["rabbit pulling a carrot","What is coming out of the dirt?","Who is standing behind the rabbit?","What could the rabbit do with the shovel?"],
  ["pig driving a tractor","What is on the pig’s head?","What is piled up near the barn?","Which wheel is bigger?"],
  ["goose flying over a farm","What is blowing behind the goose?","What is growing on the tree?","What might the goose see below?"],
  ["monkey driving a school bus","What is the monkey holding?","What do you see on the yellow sign?","Who might ride the bus?"],
  ["elephant carrying logs","What is on its back?","What is its trunk doing?","How could the elephant help build a house?"],
  ["lion reading a scroll","What is on the lion’s head?","What can you see through the window?","What might the king be reading?"],
  ["giraffe wearing a scarf","What is around the giraffe’s neck?","What is floating in the air?","How can you tell it’s windy?"],
  ["panda going down a slide","What color is the slide?","What is hanging behind the panda?","What would you play on first?"],
  ["orangutan reaching for butterflies","What is the orangutan holding?","How many butterflies can you spot?","How could a butterfly get away?"],
  ["toucan holding a fruit","What is in the bird’s beak?","What other fruits can you name?","Which fruit would you choose?"],
  ["chameleon on a branch","What shape is the tail?","What colors are on its back?","Where could it hide?"],
  ["red panda playing a violin","What is tucked under its chin?","What is hanging from the tree?","What song could it play?"],
  ["fox riding a train","What comes out of the chimney?","What do you see on the hill?","What sound would the train make?"],
  ["bear picking blueberries","What is going into the basket?","What is inside the jar?","What could you make with berries?"],
  ["wolf playing a flute","Who is listening?","What is shining in the sky?","How would you play the flute?"],
  ["deer walking in the snow","Who is beside the sled?","What is around the deer’s neck?","How could the deer stay warm?"],
  ["owl teaching shapes","Who is sitting on the stumps?","Which shapes can you name?","What would you draw on the board?"],
  ["beaver building a house","What tool is in its paws?","What is beside the red toolbox?","Why wear a hard hat?"],
  ["skunk painting a rainbow","What is on the canvas?","What is flying above the painting?","Why wear an apron?"],
  ["raccoon picking up litter","What is on the path?","Where is the blue bird?","Why pick up trash?"],
  ["porcupine eating spaghetti","What is hanging from its mouth?","What is beside the plate?","How do you eat long noodles?"],
  ["moose paddling a canoe","What is in the moose’s hands?","Who is swimming nearby?","What is the orange vest for?"],
  ["bat reading in bed","What is open in front of the bat?","Who is sitting beside it?","What gives the bat light to read?"],
  ["badger planting seeds","What is going into the dirt?","What is on the little bag?","What do seeds need to grow?"],
  ["squirrel climbing to a treehouse","What is the squirrel climbing?","What is hanging from the railing?","What might it see from the top?"],
  ["chipmunk baking muffins","What fruit is in the little bowl?","What is on the tray?","How might the kitchen smell?"],
  ["hedgehog sailing with a frog","Who is riding along?","What is the sail made of?","What makes the boat move?"],
  ["mouse sewing a dress","What color is the dress?","Where are the scissors?","Who could wear the dress?"],
  ["tiger spraying a hose","What is getting wet?","What is parked behind the tiger?","Why do flowers need water?"],
  ["leopard riding a scooter","What is on the leopard’s head?","What is flying near the bridge?","How could the leopard slow down?"],
  ["camel drinking water","Where is the camel’s mouth?","What is on its back?","Why might the camel be thirsty?"],
  ["kangaroo playing baseball","What is the kangaroo swinging?","Where is the glove?","What will happen if the bat hits the ball?"],
  ["koala painting eggs","What pattern is on the egg?","Where are the other eggs?","How would you decorate an egg?"],
  ["platypus splashing in water","Who is watching from a rock?","What is behind the platypus?","What sounds would you hear?"],
  ["lemur eating a banana","What is the lemur peeling?","What pattern is on its tail?","What would you bring to the picnic?"],
  ["parrot finding treasure","What is inside the chest?","What is sailing in the distance?","Where could the bird hide its treasure?"],
  ["sloth resting in a hammock","What is the sloth drinking?","What is stacked on the ground?","Why might the sloth be smiling?"],
  ["dolphin jumping through a hoop","What is the dolphin jumping through?","Where is the bird standing?","What will make a big splash?"],
  ["octopus juggling balls","What colors are the balls?","Who is swimming nearby?","How could all those arms help?"],
  ["turtle swimming near treasure","What is in the open chest?","What is on the turtle’s back?","How could it carry the treasure?"],
  ["whale singing by a boat","What is coming out of the whale’s head?","What is sailing nearby?","What might the whale sound like?"],
  ["crab flying a kite","What is at the end of the string?","What is on top of the sandcastle?","What could you build with the shovel?"],
  ["lobster playing guitar","Who is listening on the rock?","What is in the coconut?","What might the lobster be singing?"],
  ["shark swimming with bubbles","What is over the shark’s eyes?","What is floating by its nose?","How do goggles help you swim?"],
  ["seahorse hiding in seaweed","What is the seahorse hiding behind?","What shape is its tail?","Where else could it hide?"],
  ["penguin eating ice cream","What flavor might the ice cream be?","What is on the towel?","What could keep the ice cream cold?"],
  ["sea lion playing volleyball","What is above the sea lion?","Who is near the net?","Where should the ball go?"],
  ["otter opening a shell","What is in the otter’s paw?","Who is peeking out of a shell?","Why would the otter need a rock?"],
  ["puffin on a lighthouse","What is shining behind the puffin?","How many birds are flying?","How could the light help a boat?"],
  ["pelican catching a fish","What is inside the big beak?","What is in the bucket?","Where did the fish come from?"],
  ["walrus cooking soup","What is the walrus stirring?","Which vegetables can you see?","How can you tell the soup is hot?"],
  ["seal sitting on a throne","What is on the seal’s head?","What color is the chair?","What would you do if you were king?"],
  ["polar bear paddling a kayak","What is the bear holding?","What is floating behind the boat?","Why wear a life jacket?"],
  ["bee watering flowers","What is pouring out of the can?","Where are the pink boots?","Who might live in the little house?"],
  ["ladybug in the rain","What is above the ladybug?","Who is sitting on the rock?","How can the frog stay dry?"],
  ["snail delivering mail","What is in the blue bag?","Where does the letter go?","Who might be waiting for mail?"],
  ["butterfly resting on a strawberry","What fruit is under the butterfly?","Who is peeking out nearby?","How would the berry taste?"],
  ["grasshopper playing a violin","What is the grasshopper sitting on?","Who is singing in the tree?","What song could they play together?"],
  ["caterpillar eating a leaf","What do you see in the leaf?","Who is watching from the rock?","How did the holes get there?"],
  ["ant carrying a cookie","What is the ant carrying?","Where are the other cookies?","Who might help carry the crumbs?"],
  ["dragonfly above a pond","How many frogs can you see?","What are they sitting on?","What might the frogs say?"],
  ["spider decorating a web","What is the spider holding?","What is in the basket?","How would you decorate the web?"]
]

function showStory(id) {
  const sheet = storySheets.findLastIndex(grid => grid.start <= id)
  const { start, size } = storySheets[sheet]
  // Inset the crop slightly so neighboring illustrations never show.
  showTile('story' + (sheet + 1) + '.png', id - start, size, size, storyCards[id][0], 0.025)
}

function describeScene(game, id) {
  const prompts = [
    'Who do you see?',
    'Where is the animal?',
    'What is the animal doing?',
    ...storyCards[id].slice(1),
    'What else can you spot?',
    'What might happen next?'
  ]
  const checks = game.tried
  function progress() {
    const complete = checks.size === prompts.length
    $('practiceScore').textContent = (game.completed + Number(complete)) + ' / ' + game.order.length
    $('feedback').textContent = complete ? '★ Great describing, Owen!' : checks.size + ' of ' + prompts.length + ' answered'
  }

  $('question').textContent = 'Say it out loud!'
  $('choices').replaceChildren(...prompts.map((prompt, i) => {
    const label = document.createElement('label')
    const box = document.createElement('input')
    box.type = 'checkbox'
    box.checked = checks.has(i)
    box.onchange = () => {
      if (box.checked) checks.add(i)
      else checks.delete(i)
      if (!game.rewarded && checks.size === prompts.length) {
        game.rewarded = true
        celebrateRound()
      }
      progress()
    }
    label.append(box, prompt)
    return label
  }))
  $('advance').hidden = false
  $('advance').textContent = game.index === game.order.length - 1 ? 'Play again ↻' : 'Next picture →'
  progress()
}
