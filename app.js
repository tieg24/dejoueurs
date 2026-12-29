let allGames = [];
let activeFilter = 'all';

const burgerBtn = document.getElementById('burgerBtn');
const navLinks = document.getElementById('navLinks');
const menuOverlay = document.getElementById('menuOverlay');
const searchInput = document.getElementById('searchInput');
const gamesGrid = document.getElementById('gamesGrid');
const gamesCount = document.getElementById('gamesCount');
const catalogueTitle = document.getElementById('catalogueTitle');

const productModal = document.getElementById('productModal');
const productBackdrop = document.getElementById('productBackdrop');
const modalClose = document.getElementById('modalClose');

const playlistLabels = {
  all: 'Catalogue complet',
  'soiree-chill': 'Soirée Chill',
  'solo-duo': 'Duel Solo & Duo',
  voyage: 'Spécial Voyage',
  apero: 'Apéro & Ambiance',
  'si-tu-as-aime': 'Si tu as aimé...'
};

// Menu burger mobile
function toggleMenu(open) {
  navLinks.classList.toggle('open', open);
  menuOverlay.classList.toggle('open', open);
}
burgerBtn.addEventListener('click', () => toggleMenu(!navLinks.classList.contains('open')));
menuOverlay.addEventListener('click', () => toggleMenu(false));
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

// Chargement des données JSON
async function loadGames() {
  try {
    const res = await fetch('games.json');
    allGames = await res.json();
    renderGames();
  } catch (err) {
    gamesGrid.innerHTML = `<p style="color:#b3b3b3;">Impossible de charger games.json. Vérifie que les fichiers sont bien sur un serveur web ou GitHub Pages.</p>`;
  }
}

// Affichage du catalogue filtré
function renderGames() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = allGames.filter(game => {
    const matchesPlaylist = activeFilter === 'all' || game.playlists.includes(activeFilter);
    const matchesSearch =
      !query ||
      game.title.toLowerCase().includes(query) ||
      game.vibe.toLowerCase().includes(query) ||
      game.playlists.some(p => p.toLowerCase().includes(query));
    return matchesPlaylist && matchesSearch;
  });

  catalogueTitle.textContent = playlistLabels[activeFilter] || 'Catalogue';
  gamesCount.textContent = `${filtered.length} jeu${filtered.length > 1 ? 'x' : ''}`;

  if (filtered.length === 0) {
    gamesGrid.innerHTML = `<p style="color:#b3b3b3;">Aucun jeu trouvé pour cette recherche.</p>`;
    return;
  }

  gamesGrid.innerHTML = filtered
    .map(
      game => `
      <article class="game-card" data-id="${game.id}">
        <div class="game-icon">${game.emoji || '🎲'}</div>
        <div class="game-title">${game.title}</div>
        <p class="game-vibe">${game.vibe}</p>
        <div class="game-meta">
          <span>👥 ${game.players}</span>
          <span>⏱ ${game.duration}</span>
          <span>${game.price_range}</span>
        </div>
      </article>
    `
    )
    .join('');

  document.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('click', () => openProduct(card.dataset.id));
  });
}

// Appliquer un filtre de playlist
function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll('.pill').forEach(p => {
    p.classList.toggle('active', p.dataset.filter === filter);
  });
  renderGames();
}

document.querySelectorAll('.pill, .playlist-card').forEach(el => {
  el.addEventListener('click', () => {
    setFilter(el.dataset.filter);
    document.getElementById('catalogue').scrollIntoView({ behavior: 'smooth' });
  });
});

searchInput.addEventListener('input', renderGames);

// Boutons "Mix aléatoire"
function openRandomGame() {
  if (!allGames.length) return;
  const pick = allGames[Math.floor(Math.random() * allGames.length)];
  openProduct(pick.id);
  toggleMenu(false);
}
const randomBtn = document.getElementById('randomBtn');
if (randomBtn) randomBtn.addEventListener('click', openRandomGame);
const heroRandomBtn = document.getElementById('heroRandomBtn');
if (heroRandomBtn) heroRandomBtn.addEventListener('click', openRandomGame);

// Page Produit (Modale)
function openProduct(id) {
  const game = allGames.find(g => g.id === id);
  if (!game) return;

  document.getElementById('modalCover').textContent = game.emoji || '🎲';
  document.getElementById('modalCategory').textContent = playlistLabels[game.playlists[0]] || 'Sélection';
  document.getElementById('modalTitle').textContent = game.title;
  document.getElementById('modalVibe').textContent = game.vibe;
  document.getElementById('modalPlayers').textContent = `👥 ${game.players} joueur(s)`;
  document.getElementById('modalDuration').textContent = `⏱ ${game.duration}`;
  document.getElementById('modalComplexity').textContent = `⚡ ${game.complexity}`;
  document.getElementById('modalPrice').textContent = `💶 ${game.price_range}`;
  document.getElementById('modalBuyBtn').href = game.affiliate_url;

  const similar = (game.similar_to || [])
    .map(simId => allGames.find(g => g.id === simId))
    .filter(Boolean);

  const similarGrid = document.getElementById('similarGrid');
  if (similar.length > 0) {
    similarGrid.innerHTML = similar
      .map(
        s => `
        <article class="game-card" data-id="${s.id}">
          <div class="game-icon">${s.emoji || '🎲'}</div>
          <div class="game-title">${s.title}</div>
          <div class="game-meta"><span>👥 ${s.players}</span><span>⏱ ${s.duration}</span></div>
        </article>
      `
      )
      .join('');
    similarGrid.querySelectorAll('.game-card').forEach(c => {
      c.addEventListener('click', () => openProduct(c.dataset.id));
    });
  } else {
    similarGrid.innerHTML = `<p style="color:#b3b3b3;font-size:0.9rem;">Bientôt plus de recommandations similaires.</p>`;
  }

  productModal.classList.add('open');
  productModal.setAttribute('aria-hidden', 'false');
}

function closeProduct() {
  productModal.classList.remove('open');
  productModal.setAttribute('aria-hidden', 'true');
}
modalClose.addEventListener('click', closeProduct);
productBackdrop.addEventListener('click', closeProduct);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeProduct();
});

loadGames();
