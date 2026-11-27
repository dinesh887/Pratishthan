/* Add a year by adding its winners to this object. Photo paths are relative to index.html. */
const winnerSeasons = {
  2026: {
    winners: [
      { rank: 1, name: 'मातोश्री गृहनिर्माण संस्था', location: 'प्रचंडगड (तोरणा)', image: 'images/winners/2026-first-place.jpeg', badge: 'images/winners/first-place-badge.webp' },
      { rank: 2, name: 'कलाकार कट्टा', location: 'प्रचंडगड (तोरणा)', image: 'images/winners/2026-second-place.jpeg', badge: 'images/winners/second-place-badge.webp' },
      { rank: 3, name: 'चिंतामणी क्रिडा मंडळ', location: 'कोरीगड', image: 'images/winners/2026-third-place.jpeg', badge: 'images/winners/third-place-badge.webp' }
    ]
  }
};

(() => {
  const yearButtons = document.getElementById('winnersYears');
  const winnersGrid = document.getElementById('winnersGrid');
  if (!yearButtons || !winnersGrid) return;

  const years = Object.keys(winnerSeasons).sort((a, b) => Number(b) - Number(a));
  let activeYear = years[0];
  const order = [2, 1, 3];
  const marathiDigits = value => String(value).replace(/[0-9]/g, digit => '०१२३४५६७८९'[digit]);

  function renderYears() {
    yearButtons.innerHTML = years.map(year =>
      `<button class="winner-year" type="button" data-year="${year}" aria-pressed="${year === activeYear}">${marathiDigits(year)}</button>`
    ).join('');
  }

  function renderWinners() {
    const season = winnerSeasons[activeYear];
    const winners = (season?.winners || []).slice().sort((a, b) => order.indexOf(a.rank) - order.indexOf(b.rank));
    winnersGrid.classList.toggle('single-winner', winners.length === 1);
    winnersGrid.setAttribute('aria-busy', 'true');
    if (!winners.length) {
      winnersGrid.innerHTML = `<p class="winner-empty">${marathiDigits(activeYear)} सालच्या विजेत्यांची माहिती लवकरच उपलब्ध होईल.</p>`;
    } else {
      winnersGrid.innerHTML = winners.map(winner => {
        const title = { 1: 'प्रथम क्रमांक', 2: 'द्वितीय क्रमांक', 3: 'तृतीय क्रमांक' }[winner.rank];
        return `<article class="winner-card rank-${winner.rank}" aria-label="${title}: ${winner.name}${winner.city ? `, ${winner.city}` : ''}">
          <span class="winner-medal" aria-hidden="true"><img src="${winner.badge}" alt=""></span>
          <img class="winner-photo" src="${winner.image}" alt="${marathiDigits(activeYear)} ${title} – ${winner.name}${winner.city ? `, ${winner.city}` : ''}" style="object-position:${winner.objectPosition || '50% 50%'}" loading="lazy">
          <h3>${winner.name}${winner.city ? `, ${winner.city}` : ''}</h3>
          ${winner.location ? `<p class="winner-place"><i class="bi bi-geo-alt-fill" aria-hidden="true"></i><span>${winner.location}</span></p>` : ''}
          <div class="winner-divider" aria-hidden="true"><i class="bi bi-diamond-fill"></i></div>
        </article>`;
      }).join('');
    }
    winnersGrid.setAttribute('aria-busy', 'false');
  }

  yearButtons.addEventListener('click', event => {
    const button = event.target.closest('[data-year]');
    if (!button || !winnerSeasons[button.dataset.year]) return;
    activeYear = button.dataset.year;
    renderYears();
    renderWinners();
    yearButtons.querySelector(`[data-year="${activeYear}"]`)?.focus();
  });

  renderYears();
  renderWinners();
})();
