const filterButtons = document.querySelectorAll('[data-filter]');
const publications = [...document.querySelectorAll('.publication')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let visible = 0;
  publications.forEach(paper => {
    paper.hidden = button.dataset.filter === 'lead' && paper.dataset.lead !== 'true';
    if (!paper.hidden) visible += 1;
  });
  document.getElementById('publication-count').textContent = `${visible} papers`;
}));
document.getElementById('copy-email').addEventListener('click', async () => {
  const status = document.getElementById('copy-status');
  try {
    await navigator.clipboard.writeText('wy538@uowmail.edu.au');
    status.textContent = 'Email copied.';
  } catch {
    status.textContent = 'Email: wy538@uowmail.edu.au';
  }
});
