// =============================================
// pluggaNP.se — Marketing Site JS
// =============================================

// ---- COPY TO CLIPBOARD ----
function copyAdText(btn) {
  const card = btn.closest('.ad-card');
  const content = card.querySelector('.ad-content').innerText;
  navigator.clipboard.writeText(content).then(() => {
    btn.textContent = '✓ Kopierad!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'Kopiera';
      btn.classList.remove('copied');
    }, 2000);
  });
}

// ---- FILTER ADS ----
function initFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.querySelector('.search-input');
  const ads = document.querySelectorAll('.ad-card');
  const countEl = document.querySelector('.ad-count strong');

  let activeFilters = { platform: 'alla', format: 'alla', angle: 'alla' };
  let searchTerm = '';

  function updateCount() {
    const visible = document.querySelectorAll('.ad-card:not([hidden])').length;
    if (countEl) countEl.textContent = visible;
  }

  function applyFilters() {
    ads.forEach(ad => {
      const platform = (ad.dataset.platform || '').toLowerCase();
      const format = (ad.dataset.format || '').toLowerCase();
      const angle = (ad.dataset.angle || '').toLowerCase();
      const text = ad.innerText.toLowerCase();

      const matchPlatform = activeFilters.platform === 'alla' || platform.includes(activeFilters.platform);
      const matchFormat = activeFilters.format === 'alla' || format.includes(activeFilters.format);
      const matchAngle = activeFilters.angle === 'alla' || angle.includes(activeFilters.angle);
      const matchSearch = searchTerm === '' || text.includes(searchTerm);

      if (matchPlatform && matchFormat && matchAngle && matchSearch) {
        ad.removeAttribute('hidden');
      } else {
        ad.setAttribute('hidden', '');
      }
    });
    updateCount();
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.group;
      const value = btn.dataset.value;

      // Update active state within group
      document.querySelectorAll(`.filter-btn[data-group="${group}"]`).forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      activeFilters[group] = value;
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchTerm = searchInput.value.toLowerCase().trim();
      applyFilters();
    });
  }

  updateCount();
}

// ---- SMOOTH SCROLL NAV HIGHLIGHT ----
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });

  sections.forEach(s => observer.observe(s));
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  initFilters();
  initNavHighlight();

  // Highlight current page in nav
  const currentPage = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPage) && currentPage !== '') {
      link.classList.add('active');
    }
  });
});
