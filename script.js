// Fast Setup modal logic
const fastSetup = document.getElementById('fast-setup');
const modal = document.getElementById('fastSetupModal');
const closeBtn = document.querySelector('.close');

// When "Fast Setup" is clicked
fastSetup.addEventListener('click', () => {
  modal.style.display = 'block';
});

// When "X" is clicked
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// When clicking outside modal
window.addEventListener('click', (e) => {
  if (e.target == modal) {
    modal.style.display = 'none';
  }
});
