function nextStep(stepNumber) {
  document.querySelectorAll('.card').forEach(card => card.classList.add('hidden'));
  document.getElementById(`step${stepNumber}`).classList.remove('hidden');
}

// Fait fuir le bouton "Non" quand on le survole ou qu'on clique dessus
function moveNoButton() {
  const btn = document.getElementById('noBtn');
  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 60);
  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;
}

function selectFood(food) {
  const day = document.getElementById('day').value;
  const time = document.getElementById('time').value;
  document.getElementById('finalDetails').innerHTML = `Sois prêt(e) <b>${day}</b> à <b>${time}</b> pour manger des <b>${food}</b> ! 🚗`;
  nextStep(5);
}
