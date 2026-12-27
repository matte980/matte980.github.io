window.SITE_NAV = {
  brand: 'Matteo Monzali',
  personal: document.documentElement.lang === 'it' ? 'Natura umana' : 'Human nature',
  'inside-research': document.documentElement.lang === 'it' ? 'Dentro la ricerca' : 'Inside Research',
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
    if (!/\/(?:it\/)?gallery\.html$/.test(window.location.pathname)) return;
    document.querySelectorAll('.language-switch a').forEach(function(link) {
      link.hash = window.location.hash;
    });
  }
  updateLanguageLinks();
  window.addEventListener('site-project-change', updateLanguageLinks);
})();
