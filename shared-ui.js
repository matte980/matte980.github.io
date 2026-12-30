(function() {
  const OPEN_MENU_KEY = 'open-sidebar-on-page:';
  const MOBILE_QUERY = '(max-width: 700px), (max-height: 500px) and (pointer: coarse)';
  const root = document.documentElement;
  const italian = root.lang === 'it';
  const routes = italian
    ? { home: '/it/', habitare: '/it/habitare/', research: '/it/inside-research/', bio: '/it/bio/', corporate: '/it/aziende-eventi/', gallery: '/it/gallery.html' }
    : { home: '/', habitare: '/habitare/', research: '/inside-research/', bio: '/bio/', corporate: '/corporate-events/', gallery: '/gallery.html' };
  root.classList.add('has-site-sidebar');

  function updateScrollIndicator(content, indicator, container, offset) {
    const containerRect = container.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    const height = content.clientHeight;
    const thumbHeight = Math.min(height, Math.max(20, height * height / content.scrollHeight));
    const scrollRange = content.scrollHeight - height;
    const thumbTop = scrollRange > 0 ? (height - thumbHeight) * content.scrollTop / scrollRange : 0;
    const thumb = indicator.querySelector('span');

    indicator.style.top = (contentRect.top - containerRect.top) + 'px';
    indicator.style.left = (contentRect.right - containerRect.left + offset) + 'px';
    indicator.style.height = height + 'px';
    thumb.style.height = thumbHeight + 'px';
    thumb.style.top = thumbTop + 'px';
  }

  function setupSectionIntroText() {
    const textElement = document.querySelector('[data-section-intro-text]');
    const subtitleElement = document.querySelector('[data-section-intro-subtitle]');
    if (!textElement) return;

    const filePath = textElement.getAttribute('data-section-intro-file');
    if (!filePath) {
      setupSectionIntroLayout();
      return;
    }

    fetch(filePath, { cache: 'no-store' })
      .then(function(response) {
        if (!response.ok) throw new Error('Unable to load section introduction');
        return response.text();
      })
      .then(function(text) {
        const paragraphs = text.replace(/\r\n?/g, '\n').split(/\n\s*\n/).map(function(part) {
          return part.trim();
        }).filter(Boolean);
        if (!paragraphs.length) return;
        if (subtitleElement) subtitleElement.innerHTML = formatSectionIntroInline(paragraphs.shift());
        textElement.innerHTML = formatSectionIntroInline(paragraphs.join('\n\n'));
        setupSectionIntroLayout();
      })
      .catch(function(error) {
        console.warn('Unable to load section introduction:', filePath, error);
        setupSectionIntroLayout();
      });
  }

  function formatSectionIntroInline(text) {
    const escaped = String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return escaped
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function setupSectionIntroLayout() {
    const frame = document.querySelector('.text-index-frame');
    const content = frame && frame.querySelector('.text-index-content');
    const copy = content && (content.querySelector('[data-section-intro-copy]') || content.querySelector('.section-intro-copy'));
    const text = copy && (copy.querySelector('[data-section-intro-text]') || copy.querySelector('.section-intro-text'));
    if (!frame || !content || !copy || !text) return;

    content.classList.remove('has-two-columns');
    content.classList.remove('has-wide-intro');
    frame.classList.remove('has-two-column-intro');
    copy.classList.remove('has-two-columns', 'is-scrollable');
    copy.removeAttribute('tabindex');
    copy.removeAttribute('role');
    copy.removeAttribute('aria-label');

    if (copy.classList.contains('intro-slide-content')) {
      copy.style.removeProperty('width');
      text.style.removeProperty('font-size');
      const isDesktop = !window.matchMedia(MOBILE_QUERY).matches;
      const style = window.getComputedStyle(content);
      const availableHeight = content.clientHeight
        - parseFloat(style.paddingTop || 0)
        - parseFloat(style.paddingBottom || 0);
      if (availableHeight <= 0 || content.clientWidth <= 0) return;

      if (isDesktop) {
        content.classList.add('has-wide-intro');
        const wideStyle = window.getComputedStyle(content);
        const availableWidth = content.clientWidth
          - parseFloat(wideStyle.paddingLeft || 0)
          - parseFloat(wideStyle.paddingRight || 0);
        if (availableWidth >= 350) {
          copy.classList.add('has-two-columns');
        } else {
          content.classList.remove('has-wide-intro');
        }
      } else if (copy.scrollHeight > availableHeight) {
        content.classList.add('has-wide-intro');
        const wideStyle = window.getComputedStyle(content);
        const availableWidth = content.clientWidth
          - parseFloat(wideStyle.paddingLeft || 0)
          - parseFloat(wideStyle.paddingRight || 0);
        if (availableWidth >= 550) {
          copy.classList.add('has-two-columns');
        } else {
          content.classList.remove('has-wide-intro');
        }
      }

      if (isDesktop && copy.classList.contains('has-two-columns')) {
        if (copy.scrollHeight <= availableHeight) {
          let minWidth = Math.min(900, Math.floor(copy.getBoundingClientRect().width));
          let maxWidth = Math.floor(copy.getBoundingClientRect().width);
          while (minWidth < maxWidth) {
            const width = Math.floor((minWidth + maxWidth) / 2);
            copy.style.width = width + 'px';
            if (copy.scrollHeight <= availableHeight) {
              maxWidth = width;
            } else {
              minWidth = width + 1;
            }
          }
          copy.style.width = maxWidth + 'px';
        }
        let fontSize = parseFloat(window.getComputedStyle(text).fontSize);
        const minimumFontSize = italian ? 13 : 7;
        while (copy.scrollHeight > availableHeight && fontSize > minimumFontSize) {
          fontSize = Math.max(minimumFontSize, fontSize - 0.5);
          text.style.fontSize = fontSize + 'px';
        }
      }

      if ((!isDesktop || italian) && copy.scrollHeight > availableHeight) {
        copy.classList.add('is-scrollable');
        copy.setAttribute('tabindex', '0');
        copy.setAttribute('role', 'region');
        copy.setAttribute('aria-label', italian ? 'Introduzione al progetto' : 'Project introduction');
      }
      return;
    }

    if (window.matchMedia(MOBILE_QUERY).matches) return;

    const textLength = text.textContent.trim().length;
    const frameStyle = window.getComputedStyle(content);
    const availableHeight = content.clientHeight
      - parseFloat(frameStyle.paddingTop || 0)
      - parseFloat(frameStyle.paddingBottom || 0);
    const tooTall = copy.scrollHeight > availableHeight;
    if (textLength >= 650 || tooTall) {
      content.classList.add('has-two-columns');
      frame.classList.add('has-two-column-intro');
    }
  }

  function setupTextIndexScroll() {
    const frame = document.querySelector('.text-index-frame');
    const content = frame && frame.querySelector('.text-index-content');
    const indicator = frame && frame.querySelector('.text-index-scroll-indicator');
    if (!content || !indicator) return;

    const mobileQuery = window.matchMedia(MOBILE_QUERY);
    const copy = content.querySelector('[data-section-intro-copy], .section-intro-copy');
    let keyboardScrollTarget = null;
    function update() {
      const scrollTarget = content.querySelector('.intro-slide-content.is-scrollable') || content;
      const scrollable = (mobileQuery.matches || italian) && scrollTarget.scrollHeight > scrollTarget.clientHeight + 1;
      frame.classList.toggle('has-scrollable-intro', scrollable);
      if (keyboardScrollTarget && keyboardScrollTarget !== scrollTarget) {
        keyboardScrollTarget.removeAttribute('tabindex');
      }
      if (scrollable) {
        scrollTarget.setAttribute('tabindex', '0');
        updateScrollIndicator(scrollTarget, indicator, frame, -12);
      } else {
        scrollTarget.removeAttribute('tabindex');
      }
      keyboardScrollTarget = scrollable ? scrollTarget : null;
    }

    content.addEventListener('scroll', update, { passive: true });
    if (copy) copy.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    mobileQuery.addEventListener('change', update);
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(update);
      observer.observe(content);
      if (copy) observer.observe(copy);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
    update();
  }

  function getScrollableElement() {
    const candidates = document.querySelectorAll('.slideshow, .work-frame, .gallery-frame, .bio-shell');
    for (let i = 0; i < candidates.length; i += 1) {
      const el = candidates[i];
      const style = window.getComputedStyle(el);
      const canScroll = (style.overflowY === 'auto' || style.overflowY === 'scroll')
        && el.scrollHeight > el.clientHeight + 1;
      if (canScroll) return el;
    }
    const bodyStyle = window.getComputedStyle(document.body);
    if (document.body.scrollTop > 0
        || ((bodyStyle.overflowY === 'auto' || bodyStyle.overflowY === 'scroll')
          && document.body.scrollHeight > document.body.clientHeight + 1)) {
      return document.body;
    }
    return document.scrollingElement || document.documentElement;
  }

  function navigateWithFade(targetUrl) {
    document.body.classList.add('fade-out');
    setTimeout(function() {
      const target = new URL(targetUrl, window.location.href);
      if (target.origin === window.location.origin
          && target.pathname === window.location.pathname
          && target.search === window.location.search
          && target.hash !== window.location.hash) {
        window.location.assign(target.href);
        window.location.reload();
        return;
      }
      window.location.href = targetUrl;
    }, 300);
  }

  function setupFadeNavigation() {
    if (!document.body || document.body.dataset.fadeNavigationBound === 'true') return;

    document.body.dataset.fadeNavigationBound = 'true';
    document.body.addEventListener('click', function(event) {
      if (event.defaultPrevented) return;
      const link = event.target.closest('a');
      if (!link) return;

      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || link.target === '_blank') return;

      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return;

      if (document.querySelector('.work-frame') && link.matches('[data-sidebar-project]')) {
        const targetParts = link.getAttribute('data-sidebar-project').split('/');
        const currentParts = window.location.pathname.replace(/^\/(?:it\/)?/, '').split('/').filter(Boolean);
        if (targetParts.length === 2 && currentParts.length === 2 && targetParts[0] === currentParts[0]) {
          event.preventDefault();
          window.dispatchEvent(new CustomEvent('site-project-request', {
            detail: { slug: targetParts[1] }
          }));
          return;
        }
      }

      if (url.href === window.location.href) return;
      event.preventDefault();
      navigateWithFade(url.href);
    });
  }

  function setupImageInteractionGuards() {
    function preventImageAction(event) {
      if (!(event.target instanceof Element) || !event.target.closest('img')) return;
      event.preventDefault();
    }

    document.addEventListener('contextmenu', preventImageAction, true);
    document.addEventListener('dragstart', preventImageAction, true);
  }

  function setupScrollHint() {
    const frame = document.querySelector('.work-frame');
    const hint = document.querySelector('.scroll-hint');
    if (!frame || !hint) return;

    function updateScrollHint() {
      hint.classList.toggle('is-hidden', frame.scrollTop > 20);
    }

    frame.addEventListener('scroll', updateScrollHint, { passive: true });
    updateScrollHint();
  }

  function setupVideoScrollHint() {
    const frame = document.querySelector('.video-project-main');
    const hint = frame && frame.querySelector('.video-theme-scroll-hint');
    if (!frame || !hint) return;

    function updateVideoScrollHint() {
      const opacity = Math.max(0, 1 - frame.scrollTop / 160);
      hint.style.opacity = opacity;
      hint.style.pointerEvents = opacity === 0 ? 'none' : '';
      hint.tabIndex = opacity === 0 ? -1 : 0;
    }

    frame.addEventListener('scroll', updateVideoScrollHint, { passive: true });
    updateVideoScrollHint();
  }

  function setupProjectImageBounds() {
    const cards = Array.from(document.querySelectorAll('.project-index-link, .home-page .hero-image'));
    if (!cards.length) return;

    function updateCardImageBounds(card) {
      const image = card.querySelector('img');
      if (!image || !image.naturalWidth || !image.naturalHeight) return;

      const width = card.clientWidth;
      const height = card.clientHeight;
      if (!width || !height) return;

      const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
      const imageWidth = image.naturalWidth * scale;
      const imageHeight = image.naturalHeight * scale;
      card.style.setProperty('--project-image-offset-x', (width - imageWidth) / 2 + 'px');
      card.style.setProperty('--project-image-offset-y', (height - imageHeight) / 2 + 'px');
      card.style.setProperty('--project-image-width', imageWidth + 'px');
    }

    function updateAllCardImageBounds() {
      cards.forEach(updateCardImageBounds);
    }

    cards.forEach(function(card) {
      const image = card.querySelector('img');
      if (!image) return;
      image.addEventListener('load', function() {
        updateCardImageBounds(card);
      });
      if (image.complete) updateCardImageBounds(card);
    });

    window.addEventListener('resize', updateAllCardImageBounds);
  }

  function setupSiteSidebar() {
    if (!document.body || document.querySelector('.site-sidebar')) return;

    const sidebar = document.createElement('aside');
    sidebar.className = 'site-sidebar';
    sidebar.id = 'siteSidebar';
    sidebar.setAttribute('aria-label', italian ? 'Navigazione del sito' : 'Site navigation');
    sidebar.innerHTML = [
      '<button class="site-sidebar-close" type="button" aria-label="Close navigation">×</button>',
      '<a class="site-sidebar-brand" href="/" aria-label="Matteo Monzali, home"><span class="site-sidebar-brand-first">Matteo</span><span class="site-sidebar-brand-last">Monzali</span></a>',
      '<nav class="site-sidebar-nav" aria-label="Main navigation">',
      '<div class="site-sidebar-section" data-sidebar-group="habitare">',
      '<a href="/habitare/" data-sidebar-section="habitare" aria-controls="habitareProjects" aria-expanded="false">Habitāre</a>',
      '<div class="site-sidebar-projects" id="habitareProjects" role="group" aria-label="Habitāre projects">',
      '<a href="/habitare/traking-wolves/" data-sidebar-project="habitare/traking-wolves">Traking Wolves (ongoing)</a>',
      '<a href="/habitare/afterdark/" data-sidebar-project="habitare/afterdark">After Dark</a>',
      '<a href="/habitare/uomo-selvatico/" data-sidebar-project="habitare/uomo-selvatico">L\'è un òmen saivâdegh</a>',
      '<a href="/habitare/proof-of-existence/" data-sidebar-project="habitare/proof-of-existence">Proof of Existence</a>',
      '<a href="/habitare/where-is-everybody/" data-sidebar-project="habitare/where-is-everybody">Where Is Everybody?</a>',
      '<a href="/habitare/between-the-water-and-us/" data-sidebar-project="habitare/between-the-water-and-us">Between the Water and Us</a>',
      '<a href="/habitare/the-snow-bridge/" data-sidebar-project="habitare/the-snow-bridge">VIDEO - The Snow Bridge</a>',
      '</div>',
      '</div>',
      '<div class="site-sidebar-section" data-sidebar-group="inside-research">',
      '<a href="/inside-research/" data-sidebar-section="inside-research" aria-controls="insideResearchProjects" aria-expanded="false">Inside Research</a>',
      '<div class="site-sidebar-projects" id="insideResearchProjects" role="group" aria-label="Inside Research projects">',
      '<a href="/inside-research/infn/" data-sidebar-project="inside-research/infn">INFN Firenze</a>',
      '<a href="/inside-research/cern/" data-sidebar-project="inside-research/cern">CERN</a>',
      '<a href="/inside-research/opd/" data-sidebar-project="inside-research/opd">Opificio delle Pietre Dure</a>',
      '<a href="/inside-research/infn-legnaro/" data-sidebar-project="inside-research/infn-legnaro">INFN Legnaro</a>',
      '<a href="/inside-research/virgo/" data-sidebar-project="inside-research/virgo">EGO VIRGO</a>',
      '<a href="/inside-research/pasturs/" data-sidebar-project="inside-research/pasturs">PASTURS</a>',
      '</div>',
      '</div>',
      '<a href="/bio/" data-sidebar-section="bio">Bio</a>',
      '</nav>',
      '<footer class="site-sidebar-footer">',
      '<a class="site-sidebar-events" href="/corporate-events/">Corporate &amp; Events</a>',
      '<div class="bio-socials site-sidebar-socials">',
      '<a class="bio-social-link" href="https://www.instagram.com/matte.monza/" target="_blank" rel="noreferrer" aria-label="Instagram"><img src="/images/Res/Instagram.png" alt=""></a>',
      '<a class="bio-social-link" href="https://www.linkedin.com/in/matteo-monzali/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><img src="/images/Res/Linkedin.svg" alt=""></a>',
      '<a class="bio-social-link" href="https://www.youtube.com/@MatteMonza" target="_blank" rel="noreferrer" aria-label="YouTube"><img src="/images/Res/Youtube.png" alt=""></a>',
      '</div>',
      '<div class="site-sidebar-contacts">',
      '<a href="tel:+393893429929">+39 389 3429929</a> ',
      '<a href="mailto:matteo.monzali@gmail.com">matteo.monzali@gmail.com</a>',
      '</div>',
      '<p class="site-sidebar-vat">P. IVA 07418380486</p>',
      '<p class="site-sidebar-copyright">© 2026</p>',
      '</footer>'
    ].join('');
    sidebar.querySelector('.site-sidebar-brand').href = routes.home;
    sidebar.querySelector('[data-sidebar-section="habitare"]').href = routes.habitare;
    sidebar.querySelector('[data-sidebar-section="inside-research"]').href = routes.research;
    sidebar.querySelector('[data-sidebar-section="inside-research"]').textContent = window.SITE_NAV['inside-research'];
    sidebar.querySelector('[data-sidebar-section="bio"]').href = routes.bio;
    sidebar.querySelector('[data-sidebar-section="bio"]').textContent = 'Bio';
    sidebar.querySelector('.site-sidebar-events').href = routes.corporate;
    sidebar.querySelector('.site-sidebar-events').textContent = italian ? 'Aziende ed eventi' : 'Corporate & Events';
    sidebar.querySelectorAll('[data-sidebar-project]').forEach(function(link) {
      link.href = (italian ? '/it/' : '/') + link.getAttribute('data-sidebar-project') + '/';
    });
    if (italian) {
      sidebar.querySelector('.site-sidebar-close').setAttribute('aria-label', 'Chiudi navigazione');
      sidebar.querySelector('.site-sidebar-nav').setAttribute('aria-label', 'Navigazione principale');
      sidebar.querySelector('#habitareProjects').setAttribute('aria-label', 'Progetti Habitāre');
      sidebar.querySelector('#insideResearchProjects').setAttribute('aria-label', 'Progetti Inside Research');
      sidebar.querySelector('[data-sidebar-project="habitare/traking-wolves"]').textContent = 'Traking Wolves (in corso)';
    }

    const toggle = document.createElement('button');
    toggle.className = 'site-sidebar-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-controls', sidebar.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', italian ? 'Apri navigazione' : 'Open navigation');
    toggle.innerHTML = '<span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>';

    const mobileHeader = document.createElement('header');
    mobileHeader.className = 'site-mobile-header';

    const mobileBrand = document.createElement('a');
    mobileBrand.className = 'site-mobile-brand';
    mobileBrand.href = routes.home;
    const mobileBrandParts = window.SITE_NAV.brand.split(' ');
    const mobileBrandFirst = document.createElement('span');
    mobileBrandFirst.className = 'site-mobile-brand-first';
    mobileBrandFirst.textContent = mobileBrandParts.shift();
    const mobileBrandLast = document.createElement('span');
    mobileBrandLast.className = 'site-mobile-brand-last';
    mobileBrandLast.textContent = mobileBrandParts.join(' ');
    mobileBrand.append(mobileBrandFirst, document.createTextNode(' '), mobileBrandLast);
    mobileHeader.append(mobileBrand, toggle);

    const backdrop = document.createElement('button');
    backdrop.className = 'site-sidebar-backdrop';
    backdrop.type = 'button';
    backdrop.setAttribute('aria-label', italian ? 'Chiudi navigazione' : 'Close navigation');

    document.body.prepend(backdrop, sidebar, mobileHeader);

    function updateSidebarSelection() {
      const pathname = window.location.pathname.replace(/\/+$/, '/') || '/';
      const pathParts = pathname.replace(/^\/(?:it\/)?/, '').split('/').filter(Boolean);
      let activeSection = '';
      let activeProject = '';
      let isSectionIndex = false;

      if (pathname === routes.research) {
        activeSection = 'inside-research';
        isSectionIndex = true;
      } else if (pathname === routes.habitare) {
        activeSection = 'habitare';
        isSectionIndex = true;
      } else if (pathParts.length === 2 && (pathParts[0] === 'inside-research' || pathParts[0] === 'habitare')) {
        activeSection = pathParts[0];
        activeProject = pathParts[0] + '/' + pathParts[1];
      } else if (pathname === routes.bio) {
        activeSection = 'bio';
      }

      sidebar.querySelectorAll('.site-sidebar-section').forEach(function(sectionEl) {
        const sectionName = sectionEl.getAttribute('data-sidebar-group');
        const isExpanded = sectionName === activeSection;
        const sectionLink = sectionEl.querySelector('[data-sidebar-section]');

        sectionEl.classList.toggle('is-expanded', isExpanded);
        sectionLink.setAttribute('aria-expanded', String(isExpanded));
        sectionLink.removeAttribute('aria-current');
        if (isExpanded && isSectionIndex) sectionLink.setAttribute('aria-current', 'page');
      });

      sidebar.querySelectorAll('[data-sidebar-section="bio"]').forEach(function(link) {
        link.removeAttribute('aria-current');
        if (activeSection === 'bio') link.setAttribute('aria-current', 'page');
      });

      const corporateLink = sidebar.querySelector('.site-sidebar-events');
      corporateLink.removeAttribute('aria-current');
      if (pathname === routes.corporate) corporateLink.setAttribute('aria-current', 'page');

      sidebar.querySelectorAll('[data-sidebar-project]').forEach(function(link) {
        link.removeAttribute('aria-current');
        if (link.getAttribute('data-sidebar-project') === activeProject) {
          link.setAttribute('aria-current', 'page');
        }
      });
    }

    updateSidebarSelection();
    window.addEventListener('site-project-change', updateSidebarSelection);

    const closeButton = sidebar.querySelector('.site-sidebar-close');
    const mobileQuery = window.matchMedia(MOBILE_QUERY);

    sidebar.addEventListener('wheel', function(event) {
      if (mobileQuery.matches || event.ctrlKey || event.metaKey || event.shiftKey
          || event.deltaY === 0 || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      const target = getScrollableElement();
      if (!target) return;
      event.preventDefault();

      if (target.classList.contains('slideshow')) {
        target.dispatchEvent(new CustomEvent('site-sidebar-wheel', {
          detail: { deltaX: event.deltaX, deltaY: event.deltaY, deltaMode: event.deltaMode }
        }));
        return;
      }

      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? target.clientHeight : 1;
      target.scrollBy({ top: event.deltaY * unit, behavior: 'instant' });
    }, { passive: false });

    function setMenuOpen(isOpen) {
      const mobileOpen = mobileQuery.matches && isOpen;
      root.classList.toggle('site-nav-open', mobileOpen);
      sidebar.setAttribute('aria-hidden', String(mobileQuery.matches && !mobileOpen));
      sidebar.inert = mobileQuery.matches && !mobileOpen;
      toggle.setAttribute('aria-expanded', String(mobileOpen));
      toggle.setAttribute('aria-label', mobileOpen
        ? (italian ? 'Chiudi navigazione' : 'Close navigation')
        : (italian ? 'Apri navigazione' : 'Open navigation'));
    }

    toggle.addEventListener('click', function() {
      setMenuOpen(!root.classList.contains('site-nav-open'));
    });
    closeButton.addEventListener('click', function() {
      setMenuOpen(false);
      toggle.focus();
    });
    backdrop.addEventListener('click', function() {
      setMenuOpen(false);
      toggle.focus();
    });
    sidebar.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function(event) {
        if (mobileQuery.matches && link.matches('.site-sidebar-section > [data-sidebar-section]')) {
          const section = link.closest('.site-sidebar-section');
          sidebar.querySelectorAll('.site-sidebar-section').forEach(function(item) {
            const isExpanded = item === section;
            item.classList.toggle('is-expanded', isExpanded);
            item.querySelector('[data-sidebar-section]').setAttribute('aria-expanded', String(isExpanded));
          });
          const target = new URL(link.href);
          if (target.href !== window.location.href) {
            sessionStorage.setItem(OPEN_MENU_KEY, target.pathname);
          }
          return;
        }
        setMenuOpen(false);
      });
    });
    document.addEventListener('keydown', function(event) {
      if (event.key === 'Escape' && root.classList.contains('site-nav-open')) {
        setMenuOpen(false);
        toggle.focus();
      }
    });
    mobileQuery.addEventListener('change', function() {
      setMenuOpen(false);
      updateSidebarSelection();
    });
    const reopenMenu = sessionStorage.getItem(OPEN_MENU_KEY) === window.location.pathname;
    sessionStorage.removeItem(OPEN_MENU_KEY);
    setMenuOpen(reopenMenu);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupSiteSidebar);
    document.addEventListener('DOMContentLoaded', setupFadeNavigation);
    document.addEventListener('DOMContentLoaded', setupImageInteractionGuards);
    document.addEventListener('DOMContentLoaded', setupScrollHint);
    document.addEventListener('DOMContentLoaded', setupVideoScrollHint);
    document.addEventListener('DOMContentLoaded', setupSectionIntroText);
    document.addEventListener('DOMContentLoaded', setupTextIndexScroll);
    document.addEventListener('DOMContentLoaded', setupProjectImageBounds);
    window.addEventListener('resize', setupSectionIntroLayout);
  } else {
    setupSiteSidebar();
    setupFadeNavigation();
    setupImageInteractionGuards();
    setupScrollHint();
    setupVideoScrollHint();
    setupSectionIntroText();
    setupTextIndexScroll();
    setupProjectImageBounds();
    window.addEventListener('resize', setupSectionIntroLayout);
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(setupSectionIntroLayout);
  }

  window.navigateWithFade = navigateWithFade;
  window.setupFadeNavigation = setupFadeNavigation;
  window.updateScrollIndicator = updateScrollIndicator;
})();