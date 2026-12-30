// Generate static project pages from the same catalog, introductions and image order used by gallery.js.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const origin = 'https://matteomonzali.com';
const gallerySource = fs.readFileSync(path.join(root, 'gallery.js'), 'utf8');

function catalogFor(lang) {
  const context = {
    window: { SITE_NAV: { 'inside-research': 'Inside Research', habitare: 'Habitāre' } },
    document: { documentElement: { lang: lang } },
    module: { exports: {} }
  };
  vm.runInNewContext(gallerySource, context, { filename: 'gallery.js' });
  return context.module.exports;
}

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function inlineMarkdown(value) {
  return escapeHtml(value)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function descriptionFor(text) {
  const description = text.replace(/\s+/g, ' ').trim();
  if (description.length <= 160) return description;
  const excerpt = description.slice(0, 157);
  const lastSpace = excerpt.lastIndexOf(' ');
  return (lastSpace > 0 ? excerpt.slice(0, lastSpace) : excerpt) + '…';
}

function buildPage(lang, section, slug, sectionConfig, project, imageAlt) {
  const italian = lang === 'it';
  const prefix = italian ? '/it/' : '/';
  const route = section + '/' + slug + '/';
  const url = origin + prefix + route;
  const enUrl = origin + '/' + route;
  const itUrl = origin + '/it/' + route;
  const title = project.pageTitle + ' | Matteo Monzali';
  const intro = fs.readFileSync(path.join(root, project.introTextPath), 'utf8').trim();
  const description = descriptionFor(intro);
  const paragraphs = intro.replace(/\r\n/g, '\n').split('\n')
    .filter(line => !line.trimStart().startsWith('###')).join('\n')
    .trim().split(/\n\s*\n/).map(part => part.replace(/\s+/g, ' ').trim()).filter(Boolean);
  const base = project.basePath || 'images/' + (sectionConfig.imageDirectory || section) + '/' + project.folder;
  const orderPath = path.join(root, base, 'gallery-order.txt');
  const names = fs.readFileSync(orderPath, 'utf8').split(/\r?\n/)
    .map(line => line.trim()).filter(line => line && !line.startsWith('#'));
  if (!intro || !names.length) throw new Error('Empty introduction or gallery: ' + route);
  names.forEach(name => {
    if (!fs.statSync(path.join(root, base, name)).isFile()) throw new Error('Missing image: ' + base + '/' + name);
  });
  const imagePath = name => encodeURI('/' + base + '/' + name);
  const preview = origin + imagePath(names[0]);
  const introMarkup = paragraphs.map((paragraph, index) =>
    '          <p class="' + (index === 0 && paragraphs.length > 1 ? 'intro-slide-subtitle' : 'intro-slide-text') + '">' + inlineMarkdown(paragraph) + '</p>'
  ).join('\n');
  const images = names.map((name, index) =>
    '      <div class="slide"><img src="' + escapeHtml(imagePath(name)) + '" alt="' +
    escapeHtml(imageAlt(project, name, index + 1)) + '" loading="lazy" decoding="async"></div>'
  ).join('\n');
  const languageLabel = italian ? 'Lingua' : 'Language';
  const collectionLabel = sectionConfig.indexLabel;
  const projectLabel = project.introLabel || project.pageTitle;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(title)}</title>
<meta id="meta-description" name="description" content="${escapeHtml(description)}">
<meta name="robots" content="index,follow">
<link id="meta-canonical" rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${enUrl}">
<link rel="alternate" hreflang="it" href="${itUrl}">
<link rel="alternate" hreflang="x-default" href="${enUrl}">
<meta property="og:locale" content="${italian ? 'it_IT' : 'en_US'}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Matteo Monzali">
<meta id="meta-og-title" property="og:title" content="${escapeHtml(title)}">
<meta id="meta-og-description" property="og:description" content="${escapeHtml(description)}">
<meta id="meta-og-url" property="og:url" content="${url}">
<meta id="meta-og-image" property="og:image" content="${escapeHtml(preview)}">
<meta name="twitter:card" content="summary_large_image">
<meta id="meta-twitter-title" name="twitter:title" content="${escapeHtml(title)}">
<meta id="meta-twitter-description" name="twitter:description" content="${escapeHtml(description)}">
<meta id="meta-twitter-image" name="twitter:image" content="${escapeHtml(preview)}">
<link rel="icon" type="image/png" href="/images/Res/website-icon.png">
<link rel="stylesheet" href="/style.css?v=2">
<script src="/site-data.js?v=4"></script>
<script src="/shared-ui.js?v=7"></script>
<noscript><style>
  .project-frame { height: auto; overflow: visible; }
  .slideshow { overflow: visible; cursor: auto; }
  .slide { height: auto; min-height: 0; padding: 1rem; }
  .slide--intro { display: block; overflow: visible; }
  .slide img { max-height: none; }
</style></noscript>
</head>
<body>
  <nav class="language-switch" aria-label="${languageLabel}"><a href="/${route}" hreflang="en" lang="en"${italian ? '' : ' aria-current="page"'}>EN</a><span aria-hidden="true"> / </span><a href="/it/${route}" hreflang="it" lang="it"${italian ? ' aria-current="page"' : ''}>IT</a></nav>
  <div class="project-frame">
    <div class="project-header">
      <a class="gallery-nav-link gallery-nav-link--left" href="${prefix}${section}/" data-site-label="${section}" data-site-label-prefix="←&nbsp;">←&nbsp;${escapeHtml(collectionLabel)}</a>
      <div class="project-title-group" id="projectTitleGroup">
        <span class="project-title-adjacent project-title-adjacent--prev" id="projectTitlePrev"></span>
        <span class="gallery-nav-link project-title" id="projectTitle" aria-hidden="true">${escapeHtml(projectLabel)}</span>
        <span class="project-title-adjacent project-title-adjacent--next" id="projectTitleNext"></span>
      </div>
      <div class="gallery-nav-combo gallery-nav-link--right">
        <a class="gallery-nav-link" href="${prefix}">Home</a>
        <span class="gallery-nav-separator" aria-hidden="true">&nbsp;&mdash;&nbsp;</span>
        <a class="gallery-nav-link" href="${prefix}bio/">Bio</a>
      </div>
    </div>
    <h1 class="visually-hidden" id="projectAccessibleTitle">${escapeHtml(projectLabel)}</h1>
    <main class="slideshow" id="slideshow" tabindex="0" role="region" aria-label="${italian ? 'Fotografie del progetto' : 'Project photographs'}">
      <div class="slide slide--intro active">
        <div class="intro-slide-content">
          <p class="intro-slide-label">${escapeHtml(projectLabel)}</p>
${introMarkup}
        </div>
      </div>
${images}
    </main>
    <div class="cursor-counter" id="cursorCounter" aria-hidden="true"></div>
  </div>
  <script src="/gallery.js?v=5"></script>
</body>
</html>
`;
}

const catalogs = { en: catalogFor('en'), it: catalogFor('it') };
const projectRoutes = [];
for (const lang of ['en', 'it']) {
  const { CATALOG, imageAlt } = catalogs[lang];
  for (const [section, config] of Object.entries(CATALOG)) {
    for (const slug of config.order) {
      const relativePath = (lang === 'it' ? 'it/' : '') + section + '/' + slug;
      const directory = path.join(root, relativePath);
      fs.mkdirSync(directory, { recursive: true });
      fs.writeFileSync(path.join(directory, 'index.html'), buildPage(lang, section, slug, config, config.projects[slug], imageAlt));
      projectRoutes.push({ lang, route: section + '/' + slug + '/' });
    }
  }
}

const sitemapPath = path.join(root, 'sitemap.xml');
const sitemap = fs.readFileSync(sitemapPath, 'utf8');
const marker = /  <!-- Project pages start -->[\s\S]*?  <!-- Project pages end -->\n/;
const baseSitemap = sitemap.replace(marker, '');
const entries = projectRoutes.map(({ lang, route }) => {
  const enUrl = origin + '/' + route;
  const itUrl = origin + '/it/' + route;
  return `  <url>
    <loc>${lang === 'it' ? itUrl : enUrl}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>
    <xhtml:link rel="alternate" hreflang="it" href="${itUrl}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}"/>
  </url>`;
}).join('\n');
if (!baseSitemap.includes('</urlset>')) throw new Error('Invalid sitemap: missing </urlset>');
fs.writeFileSync(sitemapPath, baseSitemap.replace('</urlset>', '  <!-- Project pages start -->\n' + entries + '\n  <!-- Project pages end -->\n</urlset>'));
console.log('Generated ' + projectRoutes.length + ' project pages and updated sitemap.xml.');
