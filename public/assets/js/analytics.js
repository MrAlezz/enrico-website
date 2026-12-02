(function () {
  'use strict';

  const STORAGE_KEY = 'enricoAnalyticsV1';
  const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"pageViews":{},"workViews":{},"lastVisit":null}');

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function pageName() {
    const path = location.pathname;
    if (path.endsWith('/') || path.endsWith('/index.html')) return 'Homepage';
    if (path.endsWith('/artworks.html')) return 'Artworks';
    if (path.endsWith('/about.html')) return 'About';
    if (path.endsWith('/admin.html')) return 'Admin';
    return path;
  }

  data.pageViews[pageName()] = (data.pageViews[pageName()] || 0) + 1;
  data.lastVisit = new Date().toISOString();
  save();

  const observed = new WeakSet();
  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting || observed.has(entry.target)) return;
          observed.add(entry.target);
          const title = entry.target.querySelector('.panel__title')?.textContent?.trim();
          if (title) {
            data.workViews[title] = (data.workViews[title] || 0) + 1;
            save();
          }
        });
      }, { threshold: 0.55 })
    : null;

  document.querySelectorAll('.work-card').forEach(card => {
    if (observer) observer.observe(card);
  });

  window.EnricoAnalytics = {
    getStats() {
      return JSON.parse(JSON.stringify(data));
    },
    reset() {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    }
  };
})();
