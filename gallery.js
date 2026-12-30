const SITE_LABELS = window.SITE_NAV;
const italian = document.documentElement.lang === 'it';

const CATALOG = {
  'inside-research': {
    indexPage: 'inside-research/',
    indexLabel: SITE_LABELS['inside-research'],
    imageDirectory: 'Inside Research',
    order: ['infn', 'cern', 'opd', 'infn-legnaro', 'virgo', 'pasturs'],
    projects: {
      infn: {
        pageTitle: 'INFN Firenze',
        altLabel: 'INFN Firenze',
        altContext: 'Photograph from the INFN Firenze nuclear physics laboratories',
        folder: 'INFN Firenze',
        introTextFile: 'Intro-INFN.txt',
        introTextPath: 'Intro/Intro-INFN.txt',
        introLabel: 'INFN Firenze',
        locationCreated: 'Florence, Italy',
        prefix: 'INFN',
        count: 14
      },
      cern: {
        pageTitle: 'CERN',
        altLabel: 'CERN',
        altContext: "Photograph inside CERN's particle physics laboratory in Geneva",
        folder: 'CERN',
        introTextFile: 'Intro-CERN.txt',
        introTextPath: 'Intro/Intro-CERN.txt',
        introLabel: 'CERN',
        locationCreated: 'Geneva, Switzerland',
        temporalCoverage: 'May 2025',
        prefix: 'CERN_',
        zeroPad: 2,
        count: 14
      },
      'infn-legnaro': {
        pageTitle: 'INFN Legnaro',
        altLabel: 'INFN Legnaro',
        altContext: 'Photograph from the INFN Legnaro particle accelerator laboratories',
        folder: 'INFN Legnaro',
        basePath: 'images/Inside Research/INFN Legnaro',
        introTextFile: 'Intro-INFN_Legnaro.txt',
        introTextPath: 'Intro/Intro-INFN_Legnaro.txt',
        introLabel: 'INFN Legnaro',
        locationCreated: 'Legnaro, Italy',
        temporalCoverage: '2025',
        prefix: 'INFN_Legnaro_',
        zeroPad: 2,
        count: 22
      },
      pasturs: {
        pageTitle: 'PASTURS',
        altLabel: 'PASTURS',
        altContext: 'Photograph from the PASTURS shepherding project in Foreste Casentinesi National Park',
        folder: 'PASTURS',
        introTextFile: 'Intro-PASTURS.txt',
        introTextPath: 'Intro/Intro-PASTURS.txt',
        introLabel: 'PASTURS PROJECT',
        locationCreated: 'Foreste Casentinesi National Park, Italy',
        contributor: 'Foreste Casentinesi National Park',
        prefix: 'PASTURS',
        count: 13
      },
      virgo: {
        pageTitle: 'EGO VIRGO',
        altLabel: 'EGO VIRGO',
        altContext: 'Photograph inside the Virgo gravitational-wave detector near Pisa',
        folder: 'EGO VIRGO',
        introTextFile: 'Intro-VIRGO.txt',
        introTextPath: 'Intro/Intro-VIRGO.txt',
        introLabel: 'EGO VIRGO',
        locationCreated: 'Cascina, near Pisa, Italy',
        prefix: 'Virgo',
        count: 13
      },
      opd: {
        pageTitle: 'OPD',
        altLabel: 'Opificio delle Pietre Dure',
        altContext: 'Photograph from the Opificio delle Pietre Dure restoration project in Florence',
        folder: 'Opificio delle Pietre Dure',
        introTextFile: 'Intro-OPD.txt',
        introTextPath: 'Intro/Intro-OPD.txt',
        introLabel: 'Opificio delle Pietre Dure',
        locationCreated: 'Florence, Italy',
        prefix: 'OPD_',
        zeroPad: 2,
        count: 24
      },
    }
  },
  habitare: {
    indexPage: 'habitare/',
    indexLabel: SITE_LABELS.habitare,
    order: ['traking-wolves', 'afterdark', 'uomo-selvatico', 'proof-of-existence', 'where-is-everybody', 'between-the-water-and-us'],
    projects: {
      'traking-wolves': {
        pageTitle: 'Traking Wolves',
        altLabel: 'Traking Wolves',
        altContext: 'Photograph from an ongoing project on wolves in Casentino',
        folder: 'Traking Wolves',
        basePath: 'images/habitare/Traking Wolves',
        introTextFile: 'Intro-TrakingWolves.txt',
        introTextPath: 'Intro/Intro-TrakingWolves.txt',
        introLabel: 'Traking Wolves',
        locationCreated: 'Foreste Casentinesi National Park, Casentino, Italy',
        files: [
          'TrakingWolves_01.jpg',
          'TrakingWolves_02.jpg',
          'TrakingWolves_03.jpg',
          'TrakingWolves_04.jpg',
          'TrakingWolves_05.jpg',
          'TrakingWolves_06.jpg',
          'TrakingWolves_07.jpg',
          'TrakingWolves_08.jpg',
          'TrakingWolves_09.jpg',
          'TrakingWolves_10.jpg',
          'TrakingWolves_11.jpg',
          'TrakingWolves_12.jpg',
          'TrakingWolves_13.jpg',
          'TrakingWolves_14.jpg',
          'TrakingWolves_15.jpg',
          'TrakingWolves_16.jpg',
          'TrakingWolves_17.jpg',
          'TrakingWolves_18.jpg',
          'TrakingWolves_19.jpg',
          'TrakingWolves_20.jpg',
          'TrakingWolves_21.jpg',
          'TrakingWolves_22.jpg',
          'TrakingWolves_23.jpg',
          'TrakingWolves_24.jpg'
        ]
      },
      afterdark: {
        pageTitle: 'After Dark',
        altLabel: 'After Dark',
        altContext: 'Photograph from the After Dark nocturnal wildlife project',
        basePath: 'images/habitare/AfterDark',
        introTextPath: 'Intro/Intro-AfterDark.txt',
        introLabel: 'After Dark',
        prefix: 'Ama_',
        zeroPad: 2,
        count: 15
      },
      'uomo-selvatico': {
        pageTitle: 'L\'è un òmen saivâdegh',
        altLabel: 'L\'è un òmen saivâdegh',
        altContext: 'Photograph from a project on the Uomo Selvatico in Lizzano in Belvedere',
        basePath: 'images/habitare/UomoSelvatico',
        introTextPath: 'Intro/Intro-UomoSelvatico.txt',
        introLabel: 'L\'è un òmen saivâdegh',
        locationCreated: 'Lizzano in Belvedere, Tuscan-Emilian Apennines, Italy',
        prefix: 'UomoSelvatico_',
        zeroPad: 2,
        count: 25
      },
      'proof-of-existence': {
        pageTitle: 'Proof of Existence',
        altLabel: 'Proof of Existence',
        altContext: 'Reconstructed archival image from the fictional Proof of Existence project',
        basePath: 'images/AI/ProofOfExistence',
        introTextFile: 'Intro-ProofOfExistence.txt',
        introTextPath: 'Intro/Intro-ProofOfExistence.txt',
        introLabel: 'Proof of Existence',
        files: [
          'ProofOfExistence_01.png',
          'ProofOfExistence_02.png',
          'ProofOfExistence_03.png',
          'ProofOfExistence_04.png',
          'ProofOfExistence_05.png',
          'ProofOfExistence_06.png',
          'ProofOfExistence_07.png',
          'ProofOfExistence_08.png',
          'ProofOfExistence_09.png',
          'ProofOfExistence_10.png',
          'ProofOfExistence_11.png',
          'ProofOfExistence_12.png',
          'ProofOfExistence_13.png',
          'ProofOfExistence_14.png',
          'ProofOfExistence_15.png',
          'ProofOfExistence_16.png',
          'ProofOfExistence_17.png',
          'ProofOfExistence_18.png'
        ]
      },
      'where-is-everybody': {
        pageTitle: 'Where Is Everybody?',
        altLabel: 'Where Is Everybody?',
        altContext: 'Photograph from Where Is Everybody?',
        folder: 'WhereIsEverybody',
        basePath: 'images/habitare/WhereIsEverybody',
        introTextPath: 'Intro/Intro-WhereIsEverybody.txt',
        introLabel: 'Where Is Everybody?'
      },
      'between-the-water-and-us': {
        pageTitle: 'Between the Water and Us',
        altLabel: 'Between the Water and Us',
        altContext: 'Photograph of the Arno riverbank in Florence',
        basePath: 'images/habitare/Between the Water and Us',
        introTextPath: 'Intro/Intro-BetweenTheWaterAndUs.txt',
        introLabel: 'Between the Water and Us',
        locationCreated: 'Arno riverbank, Florence, Italy',
        prefix: 'Arno_',
        zeroPad: 2,
        count: 25
      }
    }
  }
};

if (italian) {
  CATALOG['inside-research'].indexPage = '/it/inside-research/';
  CATALOG.habitare.indexPage = '/it/habitare/';
  const contexts = {
    infn: 'Immagine dai laboratori INFN di Firenze',
    cern: 'Immagine dal CERN di Ginevra',
    'infn-legnaro': 'Immagine dai laboratori INFN di Legnaro',
    pasturs: 'Immagine dal progetto PASTURS nelle Foreste Casentinesi',
    virgo: "Immagine dall'osservatorio Virgo",
    opd: "Immagine dall'Opificio delle Pietre Dure di Firenze",
    'traking-wolves': 'Immagine dal progetto Traking Wolves in Casentino',
    afterdark: 'Immagine dal progetto notturno After Dark',
    'uomo-selvatico': "Immagine dal progetto sull'Uomo Selvatico a Lizzano in Belvedere",
    'proof-of-existence': "Immagine dall'archivio costruito di Proof of Existence",
    'where-is-everybody': 'Immagine dal progetto Where Is Everybody?',
    'between-the-water-and-us': "Immagine dal progetto sulle rive dell'Arno a Firenze"
  };
  ['inside-research', 'habitare'].forEach(function(sectionName) {
    Object.entries(CATALOG[sectionName].projects).forEach(function(entry) {
      const item = entry[1];
      item.altContext = contexts[entry[0]];
      item.introTextPath = item.introTextPath.replace(/^Intro\//, 'it/intro/');
    });
  });
  CATALOG['inside-research'].projects.pasturs.introLabel = 'PROGETTO PASTURS';
  CATALOG['inside-research'].projects.pasturs.pageTitle = 'Progetto PASTURS';
}

function imageAlt(p, name, number) {
  const specific = {
    'INFN0.jpg': ["Laboratory equipment seen under a microscope at INFN Firenze", "Strumentazione osservata al microscopio all'INFN di Firenze"],
    'CERN_01.jpg': ['A silhouette looking into a display at CERN', 'Una figura in controluce osserva uno schermo al CERN'],
    'OPD_08.jpg': ["A restorer at work at Florence's Opificio delle Pietre Dure", "Una restauratrice al lavoro all'Opificio delle Pietre Dure"],
    'INFN_Legnaro_06.jpg': ['Equipment at the INFN Legnaro laboratories', "Strumentazione nei laboratori dell'INFN di Legnaro"],
    'Virgo1.jpg': ['Equipment at the Virgo observatory near Pisa', "Strumentazione dell'osservatorio Virgo vicino a Pisa"],
    'PASTURS1.jpg': ['Cattle grazing on a mountain pasture, from PASTURS', 'Bovini al pascolo in montagna, dal progetto PASTURS'],
    'TrakingWolves_01.jpg': ['A person looking into a forest at night, from Traking Wolves', 'Una persona osserva il bosco di notte, da Traking Wolves'],
    'Ama_01.jpg': ['A person in a nocturnal camera-trap image, from After Dark', "Una persona in un'immagine notturna da fototrappola, da After Dark"],
    'UomoSelvatico_01.jpg': ["Illustrated map from L'è un òmen saivâdegh", "Mappa illustrata da L'è un òmen saivâdegh"],
    'ProofOfExistence_01.png': ['A box containing a constructed archive, from Proof of Existence', 'Una scatola con un archivio costruito, da Proof of Existence'],
    'WIE-1.jpg': ['Photograph from Where Is Everybody?', 'Fotografia da Where Is Everybody?'],
    'Arno_01.jpg': ['The surface of the Arno, from Between the Water and Us', "La superficie dell'Arno, da Between the Water and Us"]
  };
  if (specific[name]) return specific[name][italian ? 1 : 0];
  return (p.altContext || p.altLabel + (italian ? ', progetto' : ' project'))
    + (italian ? ', fotografia ' : ', photograph ') + number;
}

function initializeGallery() {
const params = new URLSearchParams(window.location.search);
const hashRoute = window.location.hash.replace(/^#\/?/, '');
const hashParts = hashRoute.split('/').filter(Boolean);
const galleryPage = /\/(?:it\/)?gallery\.html$/.test(window.location.pathname);
const pathParts = window.location.pathname.replace(/^\/(?:it\/)?/, '').replace(/\/index\.html$/, '/').split('/').filter(Boolean);

if (galleryPage && !hashRoute && !params.has('section') && !params.has('slug')) return;

let parsedSection = 'inside-research';
let parsedSlug = 'infn';

if (!galleryPage && pathParts.length === 2) {
  parsedSection = pathParts[0].toLowerCase();
  parsedSlug = pathParts[1].toLowerCase();
} else if (!galleryPage) {
  window.location.replace(italian ? '/it/' : '/');
  return;
} else if (hashRoute) {
  if (hashParts.length !== 2) {
    window.location.replace(italian ? '/it/' : '/');
    return;
  }
  parsedSection = hashParts[0].toLowerCase();
  parsedSlug = hashParts[1].toLowerCase();
} else if (params.has('section') || params.has('slug')) {
  parsedSection = (params.get('section') || '').toLowerCase();
  parsedSlug = (params.get('slug') || '').toLowerCase();
}

if (parsedSection === 'habitare' && parsedSlug === 'take-me-out') {
  parsedSlug = 'afterdark';
}
if (parsedSection === 'work' && parsedSlug === 'traking-wolves') {
  parsedSection = 'habitare';
}
if (parsedSection === 'work') {
  parsedSection = 'inside-research';
}
if ((parsedSection === 'habitare' || parsedSection === 'research') && parsedSlug === 'stars') {
  parsedSection = 'habitare';
  parsedSlug = 'proof-of-existence';
}

if (!hashRoute && params.has('section') && !params.has('slug')
    && Object.prototype.hasOwnProperty.call(CATALOG, parsedSection)) {
  parsedSlug = CATALOG[parsedSection].order[0];
}

if (!Object.prototype.hasOwnProperty.call(CATALOG, parsedSection)
    || !Object.prototype.hasOwnProperty.call(CATALOG[parsedSection].projects, parsedSlug)) {
  window.location.replace(italian ? '/it/' : '/');
  return;
}

const projectPath = function(sectionName, projectSlug) {
  return (italian ? '/it/' : '/') + sectionName + '/' + projectSlug + '/';
};
if (galleryPage) {
  window.location.replace(projectPath(parsedSection, parsedSlug));
  return;
}

const section = parsedSection;
const sectionConfig = CATALOG[section];
let slug = parsedSlug;
let project = sectionConfig.projects[slug];

document.title = project.pageTitle + ' | Matteo Monzali';

const projectTitleEl = document.getElementById('projectTitle');
const projectAccessibleTitleEl = document.getElementById('projectAccessibleTitle');
const projectTitlePrevEl = document.getElementById('projectTitlePrev');
const projectTitleNextEl = document.getElementById('projectTitleNext');
if (projectTitleEl) projectTitleEl.textContent = project.introLabel || project.pageTitle;
if (projectAccessibleTitleEl) projectAccessibleTitleEl.textContent = project.introLabel || project.pageTitle;

function absoluteUrl(path) {
  return new URL(path.replace(/^\//, ''), 'https://matteomonzali.com/').toString();
}

function setMeta(id, value) {
  const el = document.getElementById(id);
  if (el) el.setAttribute('content', value);
}

function setCanonical(value) {
  const el = document.getElementById('meta-canonical');
  if (el) el.setAttribute('href', value);
}

function updateSeoMeta(p, introText) {
  const title = p.pageTitle + ' | Matteo Monzali';
  const sectionDescriptions = italian ? {
    'inside-research': 'Fotografia scientifica e documentaria, dai laboratori alla ricerca sul campo.',
    habitare: 'Progetti sulla coesistenza tra persone, altri esseri viventi e paesaggi.'
  } : {
    'inside-research': 'Scientific and documentary photography by Matteo Monzali, from particle physics laboratories to environmental fieldwork.',
    habitare: 'Photography projects by Matteo Monzali exploring coexistence between people, animals and landscapes.'
  };
  const sourceDescription = typeof introText === 'string'
    ? introText.replace(/\s+/g, ' ').trim()
    : '';
  const fallbackDescription = p.pageTitle + ' - ' + (sectionDescriptions[section] || (italian ? 'Progetto fotografico di Matteo Monzali.' : 'Photography project by Matteo Monzali.'));
  let description = sourceDescription || fallbackDescription;
  if (description.length > 160) {
    const excerpt = description.slice(0, 157);
    const lastSpace = excerpt.lastIndexOf(' ');
    description = (lastSpace > 0 ? excerpt.slice(0, lastSpace) : excerpt) + '…';
  }
  const preview = resolveCandidates(p)[0];
  const pageUrl = absoluteUrl(projectPath(section, slug));
  const previewUrl = preview ? absoluteUrl(preview.src) : absoluteUrl('images/Res/DescriptionImage.jpg');

  setCanonical(pageUrl);
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(function(link) {
    const language = link.getAttribute('hreflang');
    const prefix = language === 'it' ? '/it/' : '/';
    link.href = absoluteUrl(prefix + section + '/' + slug + '/');
  });
  setMeta('meta-description', description);
  setMeta('meta-og-title', title);
  setMeta('meta-og-description', description);
  setMeta('meta-og-url', pageUrl);
  setMeta('meta-og-image', previewUrl);
  setMeta('meta-twitter-title', title);
  setMeta('meta-twitter-description', description);
  setMeta('meta-twitter-image', previewUrl);
  updateProjectStructuredData(p, sourceDescription, pageUrl, previewUrl);
}

function updateProjectStructuredData(p, description, pageUrl, previewUrl) {
  const existingSchema = document.getElementById('project-structured-data');
  if (!description) {
    if (existingSchema) existingSchema.remove();
    return;
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': pageUrl,
    name: p.pageTitle,
    description: description,
    url: pageUrl,
    creator: { '@id': 'https://matteomonzali.com/bio/#person' },
    inLanguage: italian ? 'it' : 'en'
  };
  if (resolveCandidates(p).length > 0) {
    schema.image = {
      '@type': 'ImageObject',
      contentUrl: previewUrl
    };
  }
  if (p.locationCreated) {
    schema.locationCreated = {
      '@type': 'Place',
      name: p.locationCreated
    };
  }
  if (p.temporalCoverage) schema.temporalCoverage = p.temporalCoverage;
  if (p.contributor) {
    schema.contributor = {
      '@type': 'Organization',
      name: p.contributor
    };
  }
  const script = existingSchema || document.createElement('script');
  script.id = 'project-structured-data';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema);
  if (!existingSchema) document.head.appendChild(script);
}

updateSeoMeta(project);

const leftNavLink = document.querySelector('.gallery-nav-link--left');
leftNavLink.href = sectionConfig.indexPage;
leftNavLink.setAttribute('data-site-label', section);
leftNavLink.setAttribute('data-site-label-prefix', '←\u00A0');
if (typeof window.applySiteLabels === 'function') {
  window.applySiteLabels();
} else {
  leftNavLink.innerHTML = '←\u00A0' + sectionConfig.indexLabel;
}

const slideshowEl = document.getElementById('slideshow');
const cursorCounterEl = document.getElementById('cursorCounter');

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function formatMarkdownInline(text) {
  return escapeHtml(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function getImageBasePath(p) {
  return '/' + (p.basePath || ('images/' + (sectionConfig.imageDirectory || section) + '/' + p.folder));
}

function resolveCandidates(p) {
  const imageBasePath = getImageBasePath(p);

  if (Array.isArray(p.files) && p.files.length > 0) {
    return p.files.map(function(name, idx) {
      return {
        src: imageBasePath + '/' + name,
        alt: imageAlt(p, name, idx + 1)
      };
    });
  }

  const sequence = Array.isArray(p.available) && p.available.length > 0
    ? p.available
    : Array.from({ length: p.count }, function(_, idx) { return idx + 1; });

  return sequence.map(function(n) {
    const formattedIndex = typeof p.zeroPad === 'number' && p.zeroPad > 0
      ? String(n).padStart(p.zeroPad, '0')
      : String(n);
    const name = p.prefix + formattedIndex + '.jpg';
    return { src: imageBasePath + '/' + name, alt: imageAlt(p, name, n) };
  });
}

async function loadCandidates(p) {
  const imageBasePath = getImageBasePath(p);
  try {
    const response = await fetch(imageBasePath + '/gallery-order.txt', { cache: 'no-store' });
    if (response.ok) {
      const text = await response.text();
      const names = text.split(/\r?\n/)
        .map(function(line) { return line.trim(); })
        .filter(function(line) {
          return line && !line.startsWith('#');
        });
      if (names.length > 0) {
        return names.map(function(name, idx) {
          return {
            src: imageBasePath + '/' + name,
            alt: imageAlt(p, name, idx + 1)
          };
        });
      }
    }
  } catch (error) {
    console.warn('Unable to read gallery order:', imageBasePath + '/gallery-order.txt', error);
  }
  return resolveCandidates(p);
}

function checkImageExists(candidate) {
  return fetch(candidate.src, { method: 'HEAD' })
    .then(function(response) {
      return response.ok ? candidate : null;
    })
    .catch(function(error) {
      console.warn('Unable to check gallery image:', candidate.src, error);
      return null;
    });
}

function resolveIntroText(p, imageBasePath) {
  const fallbackText = typeof p.introText === 'string' ? p.introText.trim() : '';
  const explicitPath = typeof p.introTextPath === 'string' ? p.introTextPath.trim() : '';
  const introFileName = typeof p.introTextFile === 'string' ? p.introTextFile.trim() : '';
  if (!explicitPath && (!introFileName)) {
    return Promise.resolve(fallbackText);
  }

  const introFilePath = explicitPath ? '/' + explicitPath.replace(/^\//, '') : (imageBasePath + '/' + introFileName);
  return fetch(introFilePath, { cache: 'no-store' })
    .then(function(response) {
      if (!response.ok) return fallbackText;
      return response.text().then(function(content) {
        const normalized = content.trim();
        return normalized || fallbackText;
      });
    })
    .catch(function() {
      return fallbackText;
    });
}

function parseIntroTextContent(rawText) {
  const normalized = typeof rawText === 'string'
    ? rawText.replace(/\r\n/g, '\n').split('\n')
        .filter(function(line) {
          return !line.trimStart().startsWith('###');
        })
        .join('\n')
        .trim()
    : '';
  if (!normalized) {
    return { subtitle: '', text: '' };
  }

  const paragraphs = normalized
    .split(/\n\s*\n/)
    .map(function(paragraph) {
      return paragraph.replace(/\s+/g, ' ').trim();
    })
    .filter(function(paragraph) {
      return paragraph.length > 0;
    });

  if (paragraphs.length <= 1) {
    return { subtitle: '', text: paragraphs[0] || '' };
  }

  return {
    subtitle: paragraphs[0],
    text: paragraphs.slice(1).join('\n\n')
  };
}

function renderIntroSlide(labelValue, textValue, hasImages, hasProjectDivider) {
  if (!textValue) return '';

  const parsed = parseIntroTextContent(textValue);
  const label = escapeHtml(labelValue || 'Picture 0');
  const subtitleMarkup = parsed.subtitle
    ? '<p class="intro-slide-subtitle">' + formatMarkdownInline(parsed.subtitle) + '</p>'
    : '';
  const textMarkup = parsed.text
    ? '<p class="intro-slide-text">' + formatMarkdownInline(parsed.text) + '</p>'
    : '';
  return '<div class="slide slide--intro' + (hasProjectDivider ? ' has-project-divider' : '') + ' active" data-intro-slide="true">'
    + '<div class="intro-slide-content">'
    + '<p class="intro-slide-label">' + label + '</p>'
    + subtitleMarkup
    + textMarkup
    + '</div>'
    + '<div class="intro-scroll-indicator" aria-hidden="true"><span></span></div>'
    + (hasImages ? renderProjectScrollHint() : '')
    + '</div>';
}

function renderProjectScrollHint() {
  return '<button class="hero-scroll-hint project-scroll-hint" type="button" aria-label="' + (italian ? 'Vai alla fotografia successiva' : 'Scroll to the next photograph') + '">'
    + '<span class="project-scroll-hint-text" aria-hidden="true">' + (italian ? 'Tocca qui o scorri verso l’alto' : 'Tap here or swipe up') + '</span><span aria-hidden="true">↓</span></button>';
}

function updateIntroScrollIndicator(intro) {
  intro = intro || slideshowEl.querySelector('.slide--intro');
  const content = intro && intro.querySelector('.intro-slide-content.is-scrollable');
  const indicator = intro && intro.querySelector('.intro-scroll-indicator');
  if (!content || !indicator) return;

  window.updateScrollIndicator(content, indicator, intro, 8);
}

function updateIntroLayoutForSlide(intro) {
  const content = intro && intro.querySelector('.intro-slide-content');
  if (!content) return;

  const scrollTop = content.scrollTop;
  content.classList.remove('has-two-columns', 'is-scrollable');
  intro.classList.remove('has-scrollable-intro', 'has-wide-intro');
  content.removeAttribute('tabindex');
  content.removeAttribute('role');
  content.removeAttribute('aria-label');

  const style = window.getComputedStyle(intro);
  const availableHeight = intro.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
  if (availableHeight <= 0 || intro.clientWidth <= 0) return;

  if (content.scrollHeight > availableHeight) {
    intro.classList.add('has-wide-intro');
    const wideStyle = window.getComputedStyle(intro);
    const availableWidth = intro.clientWidth - parseFloat(wideStyle.paddingLeft) - parseFloat(wideStyle.paddingRight);
    if (availableWidth >= 550) {
      content.classList.add('has-two-columns');
    } else {
      intro.classList.remove('has-wide-intro');
    }
  }

  if (content.scrollHeight > availableHeight) {
    content.classList.add('is-scrollable');
    intro.classList.add('has-scrollable-intro');
    content.setAttribute('tabindex', '0');
    content.setAttribute('role', 'region');
    content.setAttribute('aria-label', italian ? 'Introduzione al progetto' : 'Project introduction');
    content.scrollTop = scrollTop;
    updateIntroScrollIndicator(intro);
  }
}

function updateIntroLayout() {
  slideshowEl.querySelectorAll('.slide--intro').forEach(updateIntroLayoutForSlide);
  updateNextProjectHintPosition();
}

window.addEventListener('resize', updateIntroLayout);
if (typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(updateIntroLayout).observe(slideshowEl);
}
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(updateIntroLayout);
}

let projectLoadId = 0;
let projectLoading = false;

function buildSlides(p) {
  const fragments = [];

  const imageBasePath = getImageBasePath(p);
  return Promise.all([
    loadCandidates(p).then(function(candidates) {
      return Promise.all(candidates.map(checkImageExists));
    }),
    resolveIntroText(p, imageBasePath)
  ]).then(function(results) {
    const existing = results[0];
    const resolvedIntroText = results[1];
    const validImages = existing.filter(function(item) { return item !== null; });
    const introSlideMarkup = renderIntroSlide(
      p.introLabel,
      resolvedIntroText,
      validImages.length > 0,
      projectOrder.length > 1
    );
    const hasIntro = introSlideMarkup !== '';
    if (validImages.length === 0 && !hasIntro) {
      fragments.push('<div class="slide active"><p>' + (italian ? 'Nessuna immagine trovata.' : 'No images found.') + '</p></div>');
    } else if (hasIntro) {
      fragments.push(introSlideMarkup);
    }

    validImages.forEach(function(image, idx) {
      const isActive = !hasIntro && idx === 0 ? ' active' : '';
      fragments.push(
        '<div class="slide' + isActive + '"><img data-src="' + image.src + '" alt="' + escapeHtml(image.alt) + '" loading="lazy" decoding="async">'
          + (!hasIntro && idx === 0 && validImages.length > 1 ? renderProjectScrollHint() : '')
          + '</div>'
      );
    });

    const template = document.createElement('template');
    template.innerHTML = fragments.join('');
    return {
      slides: Array.from(template.content.children),
      validImagesCount: validImages.length,
      hasIntro: hasIntro,
      introText: resolvedIntroText
    };
  });
}

let slides = [];
let index = 0;
let targetSlideIndex = null;
let hasIntroSlide = false;
let totalImagesCount = 0;
let cursorPointsDown = true;
let adjacentSlides = {};

function getCounterValue(currentIndex) {
  return hasIntroSlide ? String(currentIndex) : String(currentIndex + 1);
}

function updateCursorCounterText() {
  if (!cursorCounterEl) return;
  const value = getCounterValue(index) + '/' + totalImagesCount;
  const previousProjectLabel = projectOrder.length > 1 && index === 0 && !cursorPointsDown
    ? (italian ? 'PROGETTO PRECEDENTE' : 'PREVIOUS PROJECT')
    : '';
  const nextProjectLabel = projectOrder.length > 1 && index === slides.length - 1 && cursorPointsDown
    ? (italian ? 'PROGETTO SUCCESSIVO' : 'NEXT PROJECT')
    : '';
  cursorCounterEl.innerHTML = ''
    + '<svg class="cursor-arrow" viewBox="0 0 16 22" aria-hidden="true"><path d="M8 20V3" stroke="currentColor" stroke-width="1.5"/><path d="M2.5 8 8 2l5.5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    + '<span class="cursor-counter-value">' + value + '</span>'
    + '<span class="cursor-project-label">' + (previousProjectLabel || nextProjectLabel) + '</span>';
  cursorCounterEl.classList.toggle('is-down', cursorPointsDown);
}

function isInBottomHalf(y) {
  const rect = slideshowEl.getBoundingClientRect();
  return y >= rect.top + rect.height / 2;
}

function positionCursorCounter(event) {
  if (!cursorCounterEl || slides.length === 0) return;

  const x = event.clientX;
  const y = event.clientY;
  cursorPointsDown = isInBottomHalf(y);

  cursorCounterEl.style.left = x + 'px';
  cursorCounterEl.style.top = y + 'px';
  updateCursorCounterText();
  cursorCounterEl.classList.add('is-visible');
}

const projectOrder = Array.isArray(sectionConfig.order)
  ? sectionConfig.order.filter(function(s) { return !!sectionConfig.projects[s]; })
  : [];

function updateAdjacentTitles() {
  if (!projectTitlePrevEl || !projectTitleNextEl) return;
  if (projectOrder.length < 2) {
    projectTitlePrevEl.textContent = '';
    projectTitleNextEl.textContent = '';
    return;
  }

  const currentOrderIndex = projectOrder.indexOf(slug);
  const baseIndex = currentOrderIndex === -1 ? 0 : currentOrderIndex;
  const prevProject = sectionConfig.projects[projectOrder[(baseIndex - 1 + projectOrder.length) % projectOrder.length]];
  const nextProject = sectionConfig.projects[projectOrder[(baseIndex + 1) % projectOrder.length]];
  projectTitlePrevEl.textContent = prevProject.pageTitle;
  projectTitleNextEl.textContent = nextProject.pageTitle;
}

if (projectTitlePrevEl) {
  projectTitlePrevEl.addEventListener('click', function() { switchProject(-1, 'start'); });
}
if (projectTitleNextEl) {
  projectTitleNextEl.addEventListener('click', function() { switchProject(1); });
}

function switchProject(direction, entryEdge) {
  if (projectLoading || projectOrder.length < 2) return false;
  const currentOrderIndex = projectOrder.indexOf(slug);
  const baseIndex = currentOrderIndex === -1 ? 0 : currentOrderIndex;
  const nextOrderIndex = (baseIndex + direction + projectOrder.length) % projectOrder.length;
  const nextSlug = projectOrder[nextOrderIndex];
  if (!nextSlug || nextSlug === slug) return false;
  loadProject(nextSlug, entryEdge || (direction > 0 ? 'start' : 'end'), direction);
  return true;
}

window.addEventListener('site-project-request', function(event) {
  const requestedSlug = event.detail && event.detail.slug;
  if (typeof requestedSlug !== 'string' || !sectionConfig.projects[requestedSlug]) return;
  if (requestedSlug === slug) {
    goTo(0);
    return;
  }
  loadProject(requestedSlug, 'start');
});

function loadSlideImage(slide) {
  const image = slide && slide.querySelector('img[data-src]');
  if (!image) return;
  image.src = image.dataset.src;
  image.removeAttribute('data-src');
}

function prepareNearbySlideImages() {
  if (slides.length === 0) return;
  loadSlideImage(slides[index]);
  if (slides.length > 1) {
    loadSlideImage(slides[(index + 1) % slides.length]);
    loadSlideImage(slides[(index - 1 + slides.length) % slides.length]);
  }
}

function updateNextProjectHintPosition() {
  const lastSlide = slides[slides.length - 1];
  const image = lastSlide && lastSlide.querySelector('img');
  if (!image || !lastSlide.querySelector('.next-project-hint')
      || !image.naturalWidth || !image.naturalHeight) return;

  const imageRect = image.getBoundingClientRect();
  const slideRect = lastSlide.getBoundingClientRect();
  const fittedHeight = Math.min(imageRect.height, imageRect.width * image.naturalHeight / image.naturalWidth);
  const imageBottom = imageRect.top + (imageRect.height + fittedHeight) / 2;
  lastSlide.style.setProperty('--next-project-hint-offset', Math.max(0, slideRect.bottom - imageBottom) + 'px');
}

function addNextProjectHint() {
  const lastSlide = slides[slides.length - 1];
  const image = lastSlide && lastSlide.querySelector('img');
  if (projectOrder.length < 2 || !projectTitleNextEl || !image) return;

  const hint = document.createElement('div');
  hint.className = 'next-project-hint';
  hint.innerHTML = '<span class="next-project-hint-label">' + (italian ? 'Progetto successivo' : 'Next project') + ' <span aria-hidden="true">↓</span></span>'
    + '<span class="next-project-hint-name"></span>';
  hint.querySelector('.next-project-hint-name').textContent = projectTitleNextEl.textContent;
  lastSlide.appendChild(hint);
  image.addEventListener('load', updateNextProjectHintPosition, { once: true });
  updateNextProjectHintPosition();
}

function goTo(n) {
  if (projectLoading || slides.length === 0) return;
  const crossingForward = n >= slides.length;
  const crossingBackward = n < 0;
  const adjacent = adjacentSlides[crossingBackward ? -1 : 1];
  if ((crossingForward || crossingBackward) && adjacent) {
    targetSlideIndex = null;
    slideshowEl.scrollTo({
      top: adjacent.element.offsetTop,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
    return;
  }
  if (slides.length <= 1) return;
  const nextIndex = (n + slides.length) % slides.length;
  if (nextIndex === index && targetSlideIndex === null) return;
  targetSlideIndex = nextIndex;
  loadSlideImage(slides[nextIndex]);
  slideshowEl.scrollTo({
    top: slides[nextIndex].offsetTop,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  });
}

function syncSlideIndexWithScroll() {
  if (slides.length === 0 || slideshowEl.clientHeight === 0) return;
  const scrollTop = slideshowEl.scrollTop;
  const position = scrollTop / slideshowEl.clientHeight;
  const distanceFromSlide = Math.abs(position - Math.round(position));
  slideshowEl.style.setProperty(
    '--gallery-transition-scale',
    String(1 - 0.02 * Math.sin(Math.PI * distanceFromSlide))
  );
  if (projectLoading) return;
  const previous = adjacentSlides[-1];
  const next = adjacentSlides[1];
  if (previous && scrollTop <= previous.element.offsetTop + 1) {
    if (previous.state) enterAdjacentProject(previous, 'end');
    return;
  }
  if (next && scrollTop >= next.element.offsetTop - 1) {
    if (next.state) enterAdjacentProject(next, 'start');
    return;
  }
  if (targetSlideIndex !== null
      && Math.abs(scrollTop - slides[targetSlideIndex].offsetTop) < 1) {
    targetSlideIndex = null;
  }
  const nextIndex = Math.min(
    slides.length - 1,
    Math.max(0, Math.round((scrollTop - slides[0].offsetTop) / slideshowEl.clientHeight))
  );
  if (nextIndex === index) {
    if (cursorCounterEl && cursorCounterEl.classList.contains('is-visible')) {
      updateCursorCounterText();
    }
    return;
  }

  index = nextIndex;
  slides.forEach(function(slide, slideIndex) {
    slide.classList.toggle('active', slideIndex === index);
  });
  prepareNearbySlideImages();
  updateCursorCounterText();
}

slideshowEl.addEventListener('scroll', syncSlideIndexWithScroll, { passive: true });

let lastWheelTime = -Infinity;
let lastSidebarSlideTime = -Infinity;
let wheelTransitionLocked = false;

function handleGalleryWheel(event, fromSidebar) {
  const now = performance.now();
  const newGesture = now - lastWheelTime > 200;
  if (newGesture) wheelTransitionLocked = false;
  lastWheelTime = now;
  if (wheelTransitionLocked) {
    if (!fromSidebar && event.cancelable) event.preventDefault();
    return;
  }
  if (projectLoading) {
    if (!fromSidebar && event.cancelable) event.preventDefault();
    return;
  }
  if (!fromSidebar) targetSlideIndex = null;

  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? slideshowEl.clientHeight : 1;

  if (fromSidebar) {
    const intro = slides[index] && slides[index].querySelector('.intro-slide-content.is-scrollable');
    const introCanScroll = intro && (event.deltaY < 0
      ? intro.scrollTop > 0
      : intro.scrollTop < intro.scrollHeight - intro.clientHeight - 1);
    if (introCanScroll) {
      intro.scrollBy({ top: event.deltaY * unit, behavior: 'instant' });
      return;
    }
    if (newGesture || now - lastSidebarSlideTime > 650) {
      lastSidebarSlideTime = now;
      goTo(index + (event.deltaY > 0 ? 1 : -1));
    }
  }
}

slideshowEl.addEventListener('wheel', function(event) {
  handleGalleryWheel(event, false);
}, { passive: false });
slideshowEl.addEventListener('site-sidebar-wheel', function(event) {
  handleGalleryWheel(event.detail, true);
});

slideshowEl.addEventListener('touchstart', function() {
  targetSlideIndex = null;
}, { passive: true });

slideshowEl.addEventListener('touchmove', function(event) {
  if (projectLoading && event.cancelable) event.preventDefault();
}, { passive: false });

function goBackToSection() {
  window.navigateWithFade(sectionConfig.indexPage);
}

slideshowEl.addEventListener('click', function(e) {
  if (e.target.closest('.project-scroll-hint')) {
    goTo(slides.indexOf(e.target.closest('.slide')) + 1);
    return;
  }
  if (e.target.closest('.intro-slide-content.is-scrollable')) return;
  if (slides.length <= 1 && projectOrder.length <= 1) return;
  const currentIndex = targetSlideIndex === null ? index : targetSlideIndex;
  goTo(currentIndex + (isInBottomHalf(e.clientY) ? 1 : -1));
});

slideshowEl.addEventListener('mousemove', function(e) {
  if (e.target.closest('.intro-slide-content.is-scrollable')) {
    if (cursorCounterEl) cursorCounterEl.classList.remove('is-visible');
    return;
  }
  positionCursorCounter(e);
});

slideshowEl.addEventListener('mouseenter', function(e) {
  positionCursorCounter(e);
});

slideshowEl.addEventListener('mouseleave', function() {
  if (!cursorCounterEl) return;
  cursorCounterEl.classList.remove('is-visible');
});

document.addEventListener('keydown', function(e) {
  if (e.target.closest && e.target.closest('.intro-slide-content.is-scrollable')) return;
  if ((slides.length > 1 || projectOrder.length > 1) && (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown')) {
    e.preventDefault();
    goTo((targetSlideIndex === null ? index : targetSlideIndex) + 1);
  }
  if ((slides.length > 1 || projectOrder.length > 1) && (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp')) {
    e.preventDefault();
    goTo((targetSlideIndex === null ? index : targetSlideIndex) - 1);
  }
  if (e.key === 'Escape') {
    e.preventDefault();
    goBackToSection();
  }
});

let finishProjectTransition = null;

function setCurrentProject(newSlug) {
  slug = newSlug;
  project = sectionConfig.projects[slug];
  history.replaceState(null, '', projectPath(section, slug));
  window.dispatchEvent(new Event('site-project-change'));
  document.title = project.pageTitle + ' | Matteo Monzali';
  if (projectTitleEl) projectTitleEl.textContent = project.introLabel || project.pageTitle;
  if (projectAccessibleTitleEl) projectAccessibleTitleEl.textContent = project.introLabel || project.pageTitle;
  updateAdjacentTitles();
}

function prepareAdjacentProjects() {
  const currentOrderIndex = projectOrder.indexOf(slug);
  const baseIndex = currentOrderIndex === -1 ? 0 : currentOrderIndex;
  const loadId = projectLoadId;

  [-1, 1].forEach(function(direction) {
    const adjacentSlug = projectOrder[(baseIndex + direction + projectOrder.length) % projectOrder.length];
    const adjacent = adjacentSlides[direction];
    adjacent.slug = adjacentSlug;

    buildSlides(sectionConfig.projects[adjacentSlug]).then(function(state) {
      if (loadId !== projectLoadId || adjacentSlides[direction] !== adjacent) return;
      const edgeIndex = direction < 0 ? state.slides.length - 1 : 0;
      const edgeSlide = state.slides[edgeIndex];
      adjacent.element.className = edgeSlide.className;
      adjacent.element.classList.remove('active');
      adjacent.element.replaceChildren(...edgeSlide.childNodes);
      state.slides[edgeIndex] = adjacent.element;
      adjacent.state = state;
      loadSlideImage(adjacent.element);
      if (adjacent.element.classList.contains('slide--intro')) {
        updateIntroLayoutForSlide(adjacent.element);
      }
      syncSlideIndexWithScroll();
    }).catch(function(error) {
      if (loadId !== projectLoadId || adjacentSlides[direction] !== adjacent) return;
      console.error('Unable to load adjacent project:', adjacentSlug, error);
      adjacent.element.textContent = italian ? 'Impossibile caricare il progetto.' : 'Unable to load project.';
    });
  });
}

function enterAdjacentProject(adjacent, entryEdge) {
  wheelTransitionLocked = true;
  projectLoading = true;
  ++projectLoadId;
  setCurrentProject(adjacent.slug);
  updateSeoMeta(project, adjacent.state.introText);
  commitProject(adjacent.state, entryEdge);
}

function commitProject(slideshowState, entryEdge) {
  slides = slideshowState.slides;
  hasIntroSlide = slideshowState.hasIntro;
  totalImagesCount = slideshowState.validImagesCount;
  adjacentSlides = {};
  if (projectOrder.length > 1) {
    [-1, 1].forEach(function(direction) {
      const element = document.createElement('div');
      element.className = 'slide';
      element.textContent = italian ? 'Caricamento del progetto...' : 'Loading project...';
      element.setAttribute('aria-hidden', 'true');
      element.inert = true;
      adjacentSlides[direction] = { element: element, state: null, slug: '' };
    });
    slideshowEl.replaceChildren(adjacentSlides[-1].element, ...slides, adjacentSlides[1].element);
  } else {
    slideshowEl.replaceChildren(...slides);
  }
  slides.forEach(function(slideEl) {
    slideEl.classList.remove('active');
    slideEl.removeAttribute('aria-hidden');
    slideEl.inert = false;
  });
  addNextProjectHint();
  index = entryEdge === 'end' ? slides.length - 1 : 0;
  targetSlideIndex = null;
  slides[index].classList.add('active');
  if (entryEdge !== 'end'
      && window.matchMedia('(max-width: 700px), (max-height: 500px) and (pointer: coarse)').matches
      && !sessionStorage.getItem('gallery-touch-hint-shown')
      && slides[index].querySelector('.project-scroll-hint')) {
    slides[index].classList.add('show-mobile-gallery-hint');
    sessionStorage.setItem('gallery-touch-hint-shown', 'true');
  }
  slideshowEl.scrollTo({ top: slides[index].offsetTop, behavior: 'instant' });
  slideshowEl.style.setProperty('--gallery-transition-scale', '1');
  const intro = slides.find(function(slideEl) { return slideEl.classList.contains('slide--intro'); });
  const introContent = intro && intro.querySelector('.intro-slide-content');
  if (introContent) {
    introContent.addEventListener('scroll', function() {
      updateIntroScrollIndicator(intro);
    }, { passive: true });
    updateIntroLayoutForSlide(intro);
  }
  prepareNearbySlideImages();
  projectLoading = false;
  updateCursorCounterText();
  if (projectOrder.length > 1) prepareAdjacentProjects();
}

function animateProjectTransition(slideshowState, entryEdge, direction) {
  const incomingIndex = entryEdge === 'end' ? slideshowState.slides.length - 1 : 0;
  const incoming = document.adoptNode(slideshowState.slides[incomingIndex]);
  const outgoing = slides[index];
  const image = incoming.querySelector('img[data-src]');
  if (image) {
    image.loading = 'eager';
    loadSlideImage(incoming);
  }
  const imageReady = image && image.decode
    ? image.decode().catch(function(error) {
      console.warn('Unable to decode project image:', image.src, error);
    })
    : Promise.resolve();

  return imageReady.then(function() {
    if (slideshowState.loadId !== projectLoadId) return;
    slideshowEl.replaceChildren(...(direction > 0 ? [outgoing, incoming] : [incoming, outgoing]));
    slideshowEl.scrollTo({ top: outgoing.offsetTop, behavior: 'instant' });
    if (incoming.classList.contains('slide--intro')) updateIntroLayoutForSlide(incoming);

    return new Promise(function(resolve) {
      let timeout;
      let frame;
      function finish() {
        if (!finishProjectTransition) return;
        finishProjectTransition = null;
        clearTimeout(timeout);
        cancelAnimationFrame(frame);
        slideshowEl.removeEventListener('scrollend', onScrollEnd);
        slideshowEl.scrollTo({ top: incoming.offsetTop, behavior: 'instant' });
        commitProject(slideshowState, entryEdge);
        resolve();
      }
      function onScrollEnd() {
        if (Math.abs(slideshowEl.scrollTop - incoming.offsetTop) < 2) finish();
      }
      finishProjectTransition = finish;
      slideshowEl.addEventListener('scrollend', onScrollEnd);
      frame = requestAnimationFrame(function() {
        frame = requestAnimationFrame(function() {
          slideshowEl.scrollTo({ top: incoming.offsetTop, behavior: 'smooth' });
          timeout = setTimeout(finish, 2000);
        });
      });
    });
  });
}

function loadProject(newSlug, entryEdge, direction) {
  if (finishProjectTransition) finishProjectTransition();
  const loadId = ++projectLoadId;
  projectLoading = true;
  targetSlideIndex = null;
  setCurrentProject(newSlug);
  updateSeoMeta(project);

  return buildSlides(project).then(function(slideshowState) {
    if (loadId !== projectLoadId) return;
    updateSeoMeta(project, slideshowState.introText);
    if (direction && slides.length > 0
        && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      slideshowState.loadId = loadId;
      return animateProjectTransition(slideshowState, entryEdge, direction);
    }
    commitProject(slideshowState, entryEdge);
  });
}

loadProject(slug, 'start');
window.addEventListener('hashchange', function() {
  window.location.reload();
});
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CATALOG: CATALOG, imageAlt: imageAlt };
} else {
  initializeGallery();
}
