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

// Clés alignées exactement avec les data-filter de ton index.html
const playlistLabels = {
  all: 'Catalogue complet',
  cocooning: 'Dimanche cocooning',
  apero: 'Apéro entre amis',
  famille: 'Repas de famille',
  midi: 'Pause de midi',
  voyage: 'Voyage',
  enquete: 'Mène l’enquête',
  strategie: 'Stratégie',
  bluff: 'Bluff',
  amoureux: 'Soirée en amoureux',
  coop: 'Coop’',
  pluie: 'Jour de pluie',
  soleil: 'Jour de soleil',
  tablee: 'Grande tablée'
};

// Menu burger mobile
function toggleMenu(open) {
  if (navLinks) navLinks.classList.toggle('open', open);
  if (menuOverlay) menuOverlay.classList.toggle('open', open);
}
if (burgerBtn) burgerBtn.addEventListener('click', () => toggleMenu(!navLinks.classList.contains('open')));
if (menuOverlay) menuOverlay.addEventListener('click', () => toggleMenu(false));
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

// Chargement des jeux
async function loadGames() {
  if (!gamesGrid) return;
  try {
    const res = await fetch('games.json');
    allGames = await res.json();
allGames.forEach(g => { g.image = g.image || `image/${g.id}.jpg`; });
    // Accueil : n'afficher que les 5 catégories les plus fournies
const count = card => allGames.filter(g => g.playlists.includes(card.dataset.filter)).length;
[...document.querySelectorAll('.playlist-card')]
  .sort((a, b) => count(b) - count(a))
  .forEach((card, i) => {
    card.parentNode.appendChild(card);   // classe de la plus fournie à la moins fournie
    if (i >= 5) card.style.display = 'none';
  });
    renderGames();
  } catch (err) {
    gamesGrid.innerHTML = `<p style="color:#b8a68e;">Impossible de charger games.json. Vérifie que le fichier est bien sur GitHub Pages.</p>`;
  }
}

const filterIds = ['joueurs', 'duree', 'difficulte', 'age', 'budget', 'ambiance', 'regles'];
const val = id => document.getElementById('f-' + id)?.value || '';

function matchesFilters(game) {
  const players = game.players.match(/\d+/g).map(Number);
  const min = players[0];
  const max = game.players.includes('+') ? 99 : players[players.length - 1];
  const time = Math.max(...game.duration.match(/\d+/g).map(Number));
  const prices = game.price_range.match(/\d+/g).map(Number);
  const price = (prices[0] + prices[prices.length - 1]) / 2;

  const j = Number(val('joueurs'));
  if (j && (j === 5 ? max < 5 : j < min || j > max)) return false;

  const d = val('duree');
  if (d && d !== (time <= 20 ? 'court' : time <= 45 ? 'moyen' : 'long')) return false;

  const levels = { Facile: 'facile', Accessible: 'inter', Familial: 'inter', 'Initié': 'initie' };
  if (val('difficulte') && val('difficulte') !== levels[game.complexity]) return false;

  if (val('age') && !(game.age <= Number(val('age')))) return false;

  const b = val('budget');
  if (b && b !== (price < 20 ? 'petit' : price <= 35 ? 'moyen' : 'grand')) return false;

  if (val('ambiance') && val('ambiance') !== game.ambiance) return false;
  if (val('regles') && val('regles') !== game.regles) return false;
  return true;
}

function renderGames() {
  if (!gamesGrid) return;
  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

  const filtered = allGames.filter(game => {
    const matchesPlaylist = activeFilter === 'all' || game.playlists.includes(activeFilter);
    const matchesSearch =
      !query ||
      game.title.toLowerCase().includes(query) ||
      game.vibe.toLowerCase().includes(query) ||
      game.playlists.some(p => p.toLowerCase().includes(query));
    return matchesPlaylist && matchesSearch && matchesFilters(game);
  });

  if (catalogueTitle) catalogueTitle.textContent = playlistLabels[activeFilter] || 'Catalogue';
  if (gamesCount) gamesCount.textContent = `${filtered.length} jeu${filtered.length > 1 ? 'x' : ''}`;

  if (filtered.length === 0) {
    gamesGrid.innerHTML = `<p style="color:#b8a68e;">Aucun jeu trouvé pour cette recherche.</p>`;
    return;
  }

  gamesGrid.innerHTML = filtered
    .map(
      game => `
      <article class="game-card" data-id="${game.id}">
        <div class="game-icon">
          ${game.image 
            ? `<img src="${game.image}" alt="${game.title}" class="game-img" />` 
            : (game.emoji || '🎲')}
        </div>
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
    const target = document.getElementById('catalogueTitle');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

if (searchInput) searchInput.addEventListener('input', renderGames);

function openRandomGame() {
  if (!allGames.length) return;
  const pick = allGames[Math.floor(Math.random() * allGames.length)];
  openProduct(pick.id);
  toggleMenu(false);
}

const randomBtn = document.getElementById('randomBtn');
if (randomBtn) randomBtn.addEventListener('click', openRandomGame);

function openProduct(id) {
  if (!productModal) return;
  const game = allGames.find(g => g.id === id);
  if (!game) return;

  const modalCover = document.getElementById('modalCover');
  if (game.video) {
    modalCover.innerHTML = `
      <video class="modal-video" autoplay muted loop playsinline controls>
        <source src="${game.video}" type="video/mp4">
      </video>
    `;
  } else if (game.image) {
    modalCover.innerHTML = `<img src="${game.image}" alt="${game.title}" class="modal-img" />`;
  } else {
    modalCover.textContent = game.emoji || '🎲';
  }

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
  if (similarGrid) {
    if (similar.length > 0) {
      similarGrid.innerHTML = similar
        .map(
          s => `
          <article class="game-card" data-id="${s.id}">
            <div class="game-icon">
              ${s.image 
                ? `<img src="${s.image}" alt="${s.title}" class="game-img" />` 
                : (s.emoji || '🎲')}
            </div>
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
      similarGrid.innerHTML = `<p style="color:#b8a68e;font-size:0.9rem;">Bientôt plus de recommandations similaires.</p>`;
    }
  }

  productModal.classList.add('open');
  productModal.setAttribute('aria-hidden', 'false');
}

function closeProduct() {
  if (!productModal) return;
  const modalCover = document.getElementById('modalCover');
  if (modalCover) modalCover.innerHTML = '';
  productModal.classList.remove('open');
  productModal.setAttribute('aria-hidden', 'true');
}

if (modalClose) modalClose.addEventListener('click', closeProduct);
if (productBackdrop) productBackdrop.addEventListener('click', closeProduct);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeProduct();
});

const q = new URLSearchParams(location.search).get('q');
if (q && searchInput) searchInput.value = q;
loadGames();

filterIds.forEach(id => {
  document.getElementById('f-' + id)?.addEventListener('change', renderGames);
});
document.getElementById('resetFilters')?.addEventListener('click', () => {
  filterIds.forEach(id => { document.getElementById('f-' + id).value = ''; });
  if (searchInput) searchInput.value = '';
  setFilter('all');
});
