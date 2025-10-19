// When you click the scores button (.btn) the score (.score) paragraph will add and display
// Get .btn
// Get .score
// Creat a onclick function to display

// HOME SCREEN SCORER
let scoreHome = document.getElementById('score-home')
let scoreHomeOne = document.getElementById('score-home-one')

let currentScoreHome = parseInt(scoreHome.textContent)


function scorerHomeOne() {
  currentScoreHome += 1
  scoreHome.textContent = currentScoreHome
}
function scorerHomeTwo() {
  currentScoreHome += 2
  scoreHome.textContent = currentScoreHome
}
function scorerHomeThree() {
  currentScoreHome += 3
  scoreHome.textContent = currentScoreHome
}

// GUEST SCREEN SCORER
let scoreGuest = document.getElementById('score-guest')
let scoreGuestOne = document.getElementById('score-guest-one')

let currentScoreGuest = parseInt(scoreHome.textContent)


function scorerGuestOne() {
  currentScoreGuest += 1
  scoreGuest.textContent = currentScoreGuest
}
function scorerGuestTwo() {
  currentScoreGuest += 2
  scoreGuest.textContent = currentScoreGuest
}
function scorerGuestThree() {
  currentScoreGuest += 3
  scoreGuest.textContent = currentScoreGuest
}

// RESET SCORE
function reset() {
  scoreHome.textContent = 0
  scoreGuest.textContent = 0
}