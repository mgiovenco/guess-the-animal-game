// Three picture-specific prompts per scene, in the same order as scenes in practice.js.
const detailsByScene = [
  ["What color is the couch?","What is under the cat’s head?","When do you take a nap?"],
  ["What is under the puppy’s paws?","What do you see behind the puppy?","What might be in the hole?"],
  ["What is the monkey holding on to?","Which way is its head pointing?","How would you hang from a branch?"],
  ["What is the rabbit eating?","What color is the carrot?","What crunchy food do you like?"],
  ["What color is the duck?","What is floating near the duck?","What sound does a duck make?"],
  ["Where is the water coming from?","Which way does the trunk point?","Why might the elephant want to get wet?"],
  ["What is the panda holding?","What color is the book?","What story would you read together?"],
  ["What is on the pig’s tummy?","Where are its feet?","How could the pig get clean?"],
  ["What colors are on the wings?","What is below the parrot?","Where would you fly?"],
  ["What is in the bucket?","What color are the cow’s spots?","When do you get thirsty?"],
  ["What is the penguin sliding on?","Where are its feet?","How would the snow feel?"],
  ["What is in front of the bear?","What is in its paws?","What sound would you hear?"],
  ["What is the lion holding?","What color is the towel?","Why do you brush your teeth?"],
  ["What is near the zebra’s foot?","What colors are on the ball?","How do you score a goal?"],
  ["What is the giraffe reaching for?","What is special about its neck?","How does its neck help it?"],
  ["What is around the hippo?","What color is the ring?","How does the ring help?"],
  ["What is above the gorilla’s head?","What color is its shirt?","How do you lift something heavy?"],
  ["What fruit is in its hands?","What is under the chimpanzee?","What would you pack for a picnic?"],
  ["What is the rhino pushing?","What color is the wheelbarrow?","What would you put inside?"],
  ["What is on the cheetah’s chest?","What is under its feet?","How fast do you think it can go?"],
  ["What is the ostrich jumping over?","What can you play on nearby?","How would you jump rope?"],
  ["What is on the tray?","What is on the crocodile’s head?","How would the kitchen smell?"],
  ["What is the elephant painting?","What is holding the brush?","What would you paint?"],
  ["What is the meerkat looking through?","What do you see in the sky?","How do you know it’s nighttime?"],
  ["How many legs are in the water?","What color is the flamingo?","How long can you stand on one foot?"],
  ["What is the monkey sitting on?","What is it holding on to?","Who pushes you on a swing?"],
  ["What is under the leopard’s chin?","What pattern is on its fur?","Why is the branch a good nap spot?"],
  ["What is behind the buffalo?","What is in the wagon?","Where could the buffalo be going?"],
  ["What is the tiger sitting in?","What is it using to move?","How would you row a boat?"],
  ["What is the panda holding on to?","What color are the bamboo stalks?","What might it see from up high?"],
  ["What is spread out behind the bird?","What colors do you see in the tail?","What do the spots look like?"],
  ["What is on the camel’s back?","What is on the ground?","What would you bring to the desert?"],
  ["What instrument do you see?","What is shining above the stage?","What song would you play?"],
  ["What is on the bed?","What pattern is on the blanket?","When do you make your bed?"],
  ["What is the snake wrapped around?","What color is the snake?","How would you move like a snake?"],
  ["What is the yak eating?","What is on top of its head?","How might its thick fur help?"],
  ["What is between the koala’s paws?","What do its ears look like?","Who would you like to hug?"],
  ["What color is the ball?","Where is the hoop?","How could the kangaroo score?"],
  ["What is on the platypus’s face?","What is behind its body?","How does it move through water?"],
  ["What is under the parrot’s feet?","What colors are on its feathers?","Who might steer the ship?"],
  ["What is coming out of its mouth?","What is the frog trying to catch?","How does its tongue help?"],
  ["What color is the flower?","What pattern is on the wings?","Where might it fly next?"],
  ["What is above the sloth?","Which way is its tummy facing?","How would you move very slowly?"],
  ["What is in the toucan’s beak?","What is under its feet?","How could it eat the fruit?"],
  ["What is in front of the dog?","What is under its paws?","Who might have kicked the ball?"],
  ["What is in the bowl?","Where is the cat’s nose?","What do you like to drink?"],
  ["What is below the horse?","What color is the barn?","Why does the horse need to jump?"],
  ["What is in the cow’s mouth?","What is around its neck?","Where could it find more hay?"],
  ["What is up in the sky?","What connects it to the sheep?","What makes a kite fly?"],
  ["What is under the goat’s feet?","What is on its head?","How can it get to the top?"],
  ["What is floating in the air?","What is near the pig’s mouth?","What happens when you touch a bubble?"],
  ["What is on the donkey’s back?","What is inside the baskets?","Who might want those vegetables?"],
  ["What is under the chicken?","What is the nest made of?","What could hatch from the eggs?"],
  ["What is on the duck’s head?","What is around the edge of the tub?","What do you need for a bath?"],
  ["What pattern is on the road?","What is on the sign?","How do you cross a road safely?"],
  ["What is the rabbit holding?","Where is the water going?","Why do flowers need water?"],
  ["What is around the hamster?","What color is the wheel?","What makes the wheel turn?"],
  ["What is the mouse eating?","What do you see in the cheese?","Where could the mouse hide?"],
  ["What is the puppy looking through?","What is outside the car?","Where would you take the puppy?"],
  ["What is between the kitten’s paws?","What color is the yarn?","What could you make with yarn?"],
  ["What is on the penguin’s feet?","What is around its neck?","Why is it wearing warm clothes?"],
  ["What is the bear making?","What is on the snowman’s head?","What would you use for a nose?"],
  ["Where is the ball?","What colors are on the ball?","How could you keep it from falling?"],
  ["What is the walrus holding?","What is sticking out of its mouth?","When do you brush your teeth?"],
  ["What is below the dolphin?","What is splashing up?","What sound will you hear when it lands?"],
  ["What is coming out of the whale?","What color is the ocean?","How big do you think the whale is?"],
  ["What do you see in its mouth?","What is above the shark?","How would you swim like a shark?"],
  ["What instrument do you see?","What colors are the keys?","How could so many arms help?"],
  ["What is the crab building?","What is in its claw?","What would you build on the beach?"],
  ["What is on the turtle’s back?","What is beside the sand?","How does its shell help?"],
  ["What shape is its tail?","What color is the seahorse?","What could it hold with its tail?"],
  ["How many points can you count?","What is under the starfish?","What does its shape remind you of?"],
  ["What hangs below the jellyfish?","What colors do you see?","How would you float like that?"],
  ["What is on the desk?","What shape is in the paper?","What shape would you cut out?"],
  ["What is in the puffin’s beak?","What color are its feet?","Who might eat the fish?"],
  ["What is the sea lion lifting?","What is under its body?","Who might it be waving to?"],
  ["What is in the jar?","What is the bear holding?","How do you think it tastes?"],
  ["What is the fox holding?","What is drawn on the paper?","How can a map help?"],
  ["What fruit is in its paws?","What color is the fruit?","Why do we wash fruit?"],
  ["What is between its paws?","What is behind the squirrel?","Why might it hide food?"],
  ["What is in front of the beaver?","What is it using to chew?","What could it build with sticks?"],
  ["What is near the skunk’s nose?","What colors are on its tail?","What smells good to you?"],
  ["Where is the deer’s nose?","What is floating on the water?","Why did it stop at the pond?"],
  ["What is on the moose’s back?","What is on its head?","What would you pack for a hike?"],
  ["What is open in front of the owl?","What is on its face?","Why might it wear glasses?"],
  ["What is below the eagle?","What are its wings doing?","What could it see from up high?"],
  ["What is in the sky?","Which way is its nose pointing?","What sound would you hear?"],
  ["What is the hedgehog riding?","What is on its head?","Why wear a helmet?"],
  ["Which way is its tummy facing?","What is around the otter?","How would you float on your back?"],
  ["What is the bat hanging from?","Where is its head?","How would the cave feel?"],
  ["What is the spider making?","What can you see through the window?","What might get stuck in the web?"],
  ["What is the porcupine holding?","What colors are on the ground?","What would you do with a pile of leaves?"],
  ["What is the llama riding?","What is around its neck?","How do you make a bicycle move?"],
  ["What is on the alpaca’s lap?","What is in the basket?","Who could wear the scarf?"],
  ["What is above the ant?","Which is bigger, the ant or the leaf?","Where might it take the leaf?"],
  ["What is under the bee?","What colors are on its body?","What sound does a bee make?"],
  ["What is on the snail’s back?","What color is the mushroom?","How slowly can you move?"],
  ["What is under the ladybug?","What pattern is on its back?","How would you slide down the leaf?"],
  ["What color is the truck?","What is on the dog’s head?","What sound might the truck make?"],
  ["What is under the cat’s chin?","What is in its other paw?","What song would you like to hear?"]
]

function describeScene(game, id) {
  const prompts = [
    'Who do you see?',
    'Where is the animal?',
    'What is the animal doing?',
    ...detailsByScene[id],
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
      progress()
    }
    label.append(box, prompt)
    return label
  }))
  $('advance').hidden = false
  $('advance').textContent = game.index === game.order.length - 1 ? 'Play again ↻' : 'Next picture →'
  progress()
}
