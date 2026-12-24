// Ten sums and ten subtraction problems per animal. Keep every group countable on one hand.
const mathCards = []
for (const id of [0, 1, 2, 3, 5]) {
  const animal = animals.find(entry => entry[0] === id)[1][0].toLowerCase()
  for (let total = 2; total <= 5; total++) {
    for (let part = 1; part < total; part++) {
      mathCards.push({id, animal, a: total - part, b: part, add: true, answer: String(total)})
      const leave = total === 2 && id % 2 === 0 ? 2 : part
      mathCards.push({id, animal, a: total, b: leave, add: false, answer: String(total - leave)})
    }
  }
}

function mathPrompt({animal, a, b, add}) {
  const group = a + ' ' + animal + (a === 1 ? '' : 's')
  return add
    ? group + '. ' + b + ' more ' + (b === 1 ? 'joins' : 'join') + ' in. How many altogether?'
    : group + '. ' + b + (b === 1 ? ' walks' : ' walk') + ' away. How many are left?'
}

function equation({a, b, add, answer}, correct) {
  return a + (add ? ' + ' : ' − ') + b + ' = ' + (correct ? answer : '?')
}

async function paintMath(card, correct) {
  activeScene = card
  const canvas = $('position')
  const c = canvas.getContext('2d')
  c.setTransform(2, 0, 0, 2, 0, 0)
  c.fillStyle = '#fff4d7'
  c.fillRect(0, 0, 400, 400)
  canvas.setAttribute('aria-label', mathPrompt(card) + ' ' + equation(card, correct))
  $('retry').hidden = true
  let tile
  try {
    tile = await animalTile(card.id)
  } catch {
    if (activeScene === card) $('retry').hidden = false
    return
  }
  if (activeScene !== card) return

  function label(text, y, size) {
    c.fillStyle = '#164734'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = 'bold ' + size + 'px sans-serif'
    c.fillText(text, 200, y)
  }

  function row(count, y, offset = 0) {
    const size = Math.min(124, 360 / count)
    const scale = (size - 8) / Math.max(tile.width, tile.height)
    const w = tile.width * scale
    const h = tile.height * scale
    for (let i = 0; i < count; i++) {
      const x = 200 + (i - (count - 1) / 2) * size
      const gone = !card.add && offset + i >= card.a - card.b
      c.globalAlpha = gone ? .35 : 1
      c.drawImage(tile, x - w/2, y - h/2, w, h)
      c.globalAlpha = 1
      if (gone) {
        c.strokeStyle = '#a33321'
        c.lineWidth = 7
        c.lineCap = 'round'
        c.beginPath()
        c.moveTo(x-28, y-28)
        c.lineTo(x+28, y+28)
        c.moveTo(x+28, y-28)
        c.lineTo(x-28, y+28)
        c.stroke()
      }
    }
  }

  if (card.add) {
    row(card.a, 76)
    label('+', 157, 48)
    row(card.b, 238)
  } else if (card.a <= 3) {
    row(card.a, 158)
  } else {
    row(3, 90)
    row(card.a - 3, 224, 3)
  }
  label(equation(card, correct), 350, 48)
}
