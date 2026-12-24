// One shared counter for this play session. Count wins on input, never on redraw.
let safariWins = 0
let hideReward
const meows = new Audio('meows.wav')
function celebrateRound() {
  if (++safariWins % 10 !== 0) return
  const reward = $('reward')
  reward.hidden = false
  $('rewardText').textContent = safariWins + ' done! Great job, Owen!'
  meows.currentTime = 0
  meows.play().catch(() => {}) // The visual reward works even when audio is blocked.
  clearTimeout(hideReward)
  hideReward = setTimeout(() => { reward.hidden = true }, 3900)
}
