// Filter prikazuje motore iz izabrane grupe.
const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-type]');
filters.forEach(function(button) {
  button.addEventListener('click', function() {
    const group = button.dataset.filter;
    filters.forEach(function(item) { item.setAttribute('aria-pressed', String(item === button)); });
    cards.forEach(function(card) { card.hidden = group !== 'all' && card.dataset.type !== group; });
  });
});
// Kopiranje adrese stranice ili prikaz adrese kada clipboard nije dostupan.
const share = document.getElementById('share');
if (share) {
  share.addEventListener('click', async function() {
    const status = document.getElementById('share-status');
    try { await navigator.clipboard.writeText(window.location.href); status.textContent = 'Link je kopiran.'; }
    catch (error) { status.textContent = window.location.href; }
  });
}
