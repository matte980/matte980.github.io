window.SITE_NAV = {
  brand: 'Matteo Monzali',
  'inside-research': 'Inside Research',
  habitare: 'Habitāre'
};

(function() {
  function applySiteLabels() {
    document.querySelectorAll('[data-site-label]').forEach(function(element) {
      const key = element.getAttribute('data-site-label');
      const label = window.SITE_NAV[key];
      if (typeof label !== 'string') return;

      const prefix = element.getAttribute('data-site-label-prefix') || '';
      const suffix = element.getAttribute('data-site-label-suffix') || '';
      element.textContent = prefix + label + suffix;
    });

    document.querySelectorAll('[data-site-title]').forEach(function(element) {
      const key = element.getAttribute('data-site-title');
      const label = window.SITE_NAV[key];
      if (typeof label !== 'string') return;

      const prefix = element.getAttribute('data-site-title-prefix') || '';
      const suffix = element.getAttribute('data-site-title-suffix') || '';
      document.title = prefix + label + suffix;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applySiteLabels);
  } else {
    applySiteLabels();
  }

  window.applySiteLabels = applySiteLabels;

  function updateLanguageLinks() {
    const match = window.location.pathname.match(/^\/(?:it\/)?(inside-research|habitare)\/([^/]+)\/$/);
    if (!match) return;
    document.querySelectorAll('.language-switch a').forEach(function(link) {
      const prefix = link.hreflang === 'it' ? '/it/' : '/';
      link.href = prefix + match[1] + '/' + match[2] + '/';
    });
  }
  updateLanguageLinks();
  window.addEventListener('site-project-change', updateLanguageLinks);
})();
