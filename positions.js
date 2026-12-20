// Ten examples of each relationship, with a different animal in each example.
const positionGroups = [
  ['ball', ['above', 'below']],
  ['balls', ['between', 'not between']],
  ['box', ['next to', 'inside']],
  ['box', ['in front of', 'behind']],
  ['ball', ['close to', 'far from']]
]
const friends = [184,183,108,1,25,26,15,16,212,126,0,3,180,177,176,100,106,56,207,111]
const positions = []
for (const [object, words] of positionGroups) {
  for (const word of words) {
    const offset = positions.length / 10
    for (let i=0; i<10; i++) {
      const id = friends[(offset*7 + i*3) % friends.length]
      const animal = animals.find(row => row[0] === id)[1][0].toLowerCase()
      const options = words.map(w => w + ' the ' + object)
      positions.push({id,animal,word,object,options,answer:word+' the '+object})
    }
  }
}

let activeScene
async function paintPosition(card) {
  if (activeScene === card) return
  activeScene = card
  const canvas = $('position')
  const c = canvas.getContext('2d')
  c.setTransform(2,0,0,2,0,0)
  c.clearRect(0,0,400,400)
  canvas.setAttribute('aria-label', 'Find the '+card.animal+' and the '+card.object)
  $('retry').hidden = true
  let tile
  try {
    tile = await animalTile(card.id)
  } catch {
    if (activeScene === card && mode === 3) $('retry').hidden = false
    return
  }
  if (activeScene !== card) return

  function shadow(x,y,w) {
    c.fillStyle = '#5a391e44'
    c.beginPath()
    c.ellipse(x,y,w,9,0,0,Math.PI*2)
    c.fill()
  }
  function animal(x,y,size) {
    const scale = size/Math.max(tile.width,tile.height)
    const w = tile.width*scale, h = tile.height*scale
    shadow(x,y+h/2-2,w*.44)
    c.drawImage(tile,x-w/2,y-h/2,w,h)
  }
  function ball(x,y,r) {
    shadow(x,y+r-2,r*.92)
    const paint = c.createRadialGradient(x-r*.35,y-r*.45,2,x,y,r)
    paint.addColorStop(0,'#ff9865')
    paint.addColorStop(.56,'#ff4634')
    paint.addColorStop(1,'#b91923')
    c.fillStyle = paint
    c.strokeStyle = '#792017'
    c.lineWidth = 3
    c.beginPath()
    c.arc(x,y,r,0,Math.PI*2)
    c.fill()
    c.stroke()
    c.fillStyle = '#fff6de'
    c.beginPath()
    c.ellipse(x-.42*r,y-.52*r,r*.22,r*.11,-.7,0,Math.PI*2)
    c.fill()
  }
  function box(y) {
    shadow(200,y+128,130)
    function board(x,top,w,h,fill) {
      c.fillStyle = fill
      c.strokeStyle = '#713619'
      c.lineWidth = 3
      c.beginPath()
      c.roundRect(x,top,w,h,5)
      c.fill()
      c.stroke()
    }
    for(let i=0;i<4;i++) board(72,y+32*i,256,32,i%2?'#cf7930':'#e69842')
    for(const x of [78,299]) {
      board(x,y,23,128,'#ffbd60')
      for(const top of [y+13,y+115]) {
        c.fillStyle='#713619'
        c.beginPath()
        c.arc(x+11,top,4,0,Math.PI*2)
        c.fill()
      }
    }
  }

  // The same objects swap layers for front and behind.
  switch (card.word) {
    case 'above': animal(200,116,170); ball(200,300,59); break
    case 'below': ball(200,94,58); animal(200,277,178); break
    case 'next to':
      animal(110,231,170)
      c.save()
      c.translate(170,140)
      c.scale(.6,.6)
      box(155)
      c.restore()
      break
    case 'inside':
      box(130)
      animal(200,160,194)
      box(218)
      break
    case 'behind': animal(200,180,214); box(211); break
    case 'in front of': box(104); animal(200,245,218); break
    case 'close to': ball(95,258,55); animal(233,235,156); break
    case 'far from': ball(62,290,48); animal(322,142,124); break
    case 'between':
      ball(72,249,42); animal(200,226,130); ball(328,249,42)
      break
    case 'not between':
      animal(80,226,130); ball(219,249,42); ball(320,249,42)
      break
  }
}
