const formules = {
  'Anniversaire adulte': [
    'Pour 6 à 12 joueurs.', '2h30 de jeux d’ambiance animés.', 'Chez vous ou dans le lieu de votre choix.',
    'En soirée ou le week-end, sur réservation.', 'Profiter de vos invités sans préparer les jeux.',
    'Une soirée pour des 30 ans : Time’s Up !, Codenames, puis Les Loups-Garous.'],
  'Anniversaire enfant': [
    'Les enfants et leurs amis, avec un adulte de la famille présent.', '2h de jeux adaptés à l’âge.', 'Chez vous.',
    'Mercredi ou week-end, sur réservation.', 'Occuper le groupe avec des jeux à sa portée.',
    'Pour des 8 ans : Dobble, Jungle Speed, puis Kingdomino.'],
  'EVJF / EVG': [
    'La bande des futurs mariés.', 'Des défis par équipes et des épreuves sur les mariés.', 'Chez vous ou dans un gîte.',
    'Journée ou soirée, sur réservation.', 'Rassembler des invités qui ne se connaissent pas encore.',
    'Un quiz sur le couple, un tournoi de Time’s Up ! et un Skull final.'],
  'Soirée entre amis': [
    'Pour 4 à 8 joueurs.', '2h30 de parties animées, règles expliquées.', 'Chez vous.',
    'En soirée, sur réservation.', 'Découvrir de nouveaux jeux sans lire les notices.',
    'Apéro avec Skyjo et Just One, puis une partie de Carcassonne.'],
  'Box mensuelle': [
    'Les curieux, en solo, en couple ou en famille.', '3 jeux et leurs mémos de règles.', 'Retrait et retour à convenir.',
    'Échange chaque mois.', 'Varier les jeux sans les acheter.',
    'Un mois « à deux » : Sky Team, Patchwork et 7 Wonders Duel.'],
  'Règles en visio': [
    'Toute personne qui veut jouer sans lire la notice.', 'L’explication des règles d’un jeu (10 € par jeu).', 'À distance, en visio.',
    'Sur rendez-vous.', 'Lancer la partie plus vite et éviter les erreurs.',
    'Vous avez reçu Wingspan : on installe et on joue le premier tour ensemble.']
};

document.body.insertAdjacentHTML('beforeend', `
  <div class="product-modal" id="formuleModal">
    <div class="product-backdrop" data-close></div>
    <div class="product-sheet" role="dialog" aria-modal="true" aria-labelledby="formuleTitre" style="max-width:620px">
      <button class="modal-close" data-close aria-label="Fermer">✕</button>
      <span class="product-tag">Notre formule</span>
      <h2 id="formuleTitre" style="color:var(--forest); margin:.3rem 3rem .3rem 0"></h2>
      <strong id="formulePrix"></strong>
      <div id="formuleTexte" style="margin:1rem 0"></div>
      <button class="btn-primary" id="formuleDevis">Demander un devis</button>
    </div>
  </div>`);

const modal = document.getElementById('formuleModal');
const titres = ['👥 Qui ?', '🎲 Quoi ?', '📍 Où ?', '🗓️ Quand ?', '✨ Pourquoi ?', '💡 Exemple'];
let choix = '';

document.querySelectorAll('a[data-formule]').forEach(bouton => {
  bouton.addEventListener('click', e => {
    e.preventDefault();
    choix = bouton.dataset.formule;
    document.getElementById('formuleTitre').textContent = choix;
    document.getElementById('formulePrix').textContent =
      bouton.closest('.offer-card').querySelector('.offer-price').textContent;
    document.getElementById('formuleTexte').innerHTML = formules[choix]
      .map((texte, i) => `<p style="margin-bottom:.6rem"><strong>${titres[i]}</strong><br>${texte}</p>`).join('');
    modal.classList.add('open');
  });
});

const fermer = () => modal.classList.remove('open');
modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', fermer));
document.addEventListener('keydown', e => { if (e.key === 'Escape') fermer(); });

document.getElementById('formuleDevis').addEventListener('click', () => {
  fermer();
  const liste = document.getElementById('formule');
  if (liste) liste.value = choix;
  document.getElementById('devis').scrollIntoView({ behavior: 'smooth' });
});
