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
    'Vous avez reçu Wingspan : on installe et on joue le premier tour ensemble.'],
  'La Pause jeu': [
    'Les collaborateurs qui veulent souffler à midi.', '1h30 de jeux courts, avec règles expliquées.', 'Dans vos locaux.',
    'Sur le temps de midi, à la date convenue.', 'Faire une vraie coupure et discuter entre services.',
    'Une table de Skyjo, une de Just One et une de The Mind, en accès libre.'],
  'Team building': [
    'Des équipes de 12 à 20 personnes.', 'Un tournoi de 2h30 par équipes.', 'Dans vos locaux ou le lieu de votre choix.',
    'En journée ou en soirée, sur réservation.', 'Renforcer la coopération et la communication.',
    'Un défi Just One, une manche de Codenames et une finale sur Pandemic en équipes.'],
  'Afterwork': [
    'Les équipes qui veulent prolonger la journée, sur devis selon l’effectif.', 'Des jeux d’ambiance avec un animateur.',
    'Dans vos locaux ou un lieu à convenir.', 'Après le travail, sur réservation.',
    'Créer du lien dans un cadre détendu.',
    'Time’s Up !, Codenames et Les Loups-Garous selon la taille du groupe.'],
  'Ludothèque au bureau': [
    'Toute l’entreprise, en libre accès.', '8 jeux renouvelés chaque trimestre.', 'Dans votre salle de pause.',
    'Toute l’année, avec un échange par trimestre.', 'Proposer une pause sans écran, à la demande.',
    'Un premier lot avec Dobble, Uno, Azul, Skyjo, The Mind, Kingdomino, Just One et Skull.']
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

document.querySelectorAll('.offer-card').forEach(carte => {
  const bouton = carte.querySelector('a[data-formule]');
  if (!bouton) return;

  bouton.textContent = 'En savoir plus';
  carte.style.cursor = 'pointer';

  carte.addEventListener('click', e => {
    e.preventDefault();
    choix = bouton.dataset.formule;
    document.getElementById('formuleTitre').textContent = choix;
    document.getElementById('formulePrix').textContent =
      carte.querySelector('.offer-price').textContent;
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
