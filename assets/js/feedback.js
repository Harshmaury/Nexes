const counts = { 'web-ui': 12, 'windows': 8, 'multi-machine': 5, 'plugins': 9 };
let voted = null;

function vote(el, id) {
  if (voted === id) {
    el.classList.remove('selected');
    counts[id]--;
    voted = null;
  } else {
    if (voted) {
      const prev = document.querySelector('.vote-card.selected');
      if (prev) prev.classList.remove('selected');
      counts[voted]--;
      updateCount(voted);
    }
    el.classList.add('selected');
    counts[id]++;
    voted = id;
  }
  updateCount(id);
}

function updateCount(id) {
  const el = document.getElementById('vc-' + id);
  if (el) el.textContent = counts[id] + ' vote' + (counts[id] !== 1 ? 's' : '');
}

function submitFeedback() {
  const text = document.getElementById('fb-text').value.trim();
  const cat  = document.getElementById('fb-cat').value;

  if (!text && !voted) {
    alert('Add a suggestion or cast a vote first.');
    return;
  }

  document.getElementById('fb-form').style.display    = 'none';
  document.getElementById('fb-success').style.display = 'block';
}
