const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const chips = document.querySelectorAll('.chip');
const searchInput = document.getElementById('game-search');
const clearSearch = document.getElementById('clear-search');
const gameCards = Array.from(document.querySelectorAll('.game-card'));
const toast = document.getElementById('toast');

const showToast = (message) => {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2200);
};

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const filterGames = () => {
  const activeChip = document.querySelector('.chip.active');
  const filter = activeChip ? activeChip.dataset.filter : 'all';
  const query = searchInput.value.trim().toLowerCase();

  gameCards.forEach((card) => {
    const title = card.dataset.title.toLowerCase();
    const genre = card.dataset.genre;
    const matchesFilter = filter === 'all' || genre === filter;
    const matchesQuery = !query || title.includes(query);
    const shouldShow = matchesFilter && matchesQuery;

    card.style.display = shouldShow ? 'grid' : 'none';
  });
};

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((btn) => btn.classList.remove('active'));
    chip.classList.add('active');
    filterGames();
  });
});

searchInput.addEventListener('input', filterGames);
clearSearch.addEventListener('click', () => {
  searchInput.value = '';
  filterGames();
});

document.querySelectorAll('.game-card .btn').forEach((btn) => {
  btn.addEventListener('click', () => showToast('Launching game...'));
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

filterGames();
