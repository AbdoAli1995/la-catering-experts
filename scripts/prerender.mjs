/**
 * Writes one static HTML file per route after `vite build`.
 *
 * Each file gets its own <title>, meta description, self-referencing canonical,
 * Open Graph/Twitter tags, JSON-LD and the route's rendered React markup, so a
 * crawler that does not run JavaScript still sees the real page. The client app
 * hydrates the same markup in the browser (see src/main.tsx).
 *
 * Output: dist/index.html for "/", dist/<path>.html for every other route.
 * Cloudflare Workers static assets serves those with `html_handling:
 * "auto-trailing-slash"` (default), so /companies is answered by
 * dist/companies.html with a 200 and no redirect.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

const { render, PRERENDER_ROUTES, SITE, CORPORATE_FAQ, COST_FAQ, COST_LOS_ANGELES_FAQ, REPORT_PATH, REPORT_CHECKED, REPORT_FAQ, REPORT_STATS, CORPORATE_CATERERS, FILM_CATERERS, FILM_FAQ, AREA_PAGES, ALL_COMPANIES, TACO_PROVIDERS, TACO_PAGE_FAQ, COMPANIES_FAQ, GUIDE_TACOS, GUIDE_TACOS_FAQ, WEDDING_CATERERS, WEDDING_FAQ, COMPANY_PAGES, photoFor, formatPrice } =
  await import(pathToFileURL(ssrEntry).href);
const companyPagesByPath = new Map(COMPANY_PAGES.map((page) => [page.path, page]));
const reviewedCompanyPaths = new Set([
  '/companies/stems-catering-experiences',
  '/companies/tender-greens',
  '/companies/mendocino-farms',
  '/companies/cynthia-brooks-distinctive-catering',
  '/companies/adens-taco-catering',
  '/companies/carmelized-productions',
]);
const template = await readFile(path.join(distDir, 'index.html'), 'utf8');

/**
 * Pages whose body is a list of directory businesses. Each one is a
 * CollectionPage whose mainEntity is the list, gets the organization node,
 * a FAQPage built from its own data file, and its own breadcrumb trail.
 */
const DIRECTORY_PAGES = {
  // The full directory. This page carries the site's heaviest impressions, and
  // until now it was the only listing page with no ItemList: it was typed as a
  // plain WebPage while the smaller pages had CollectionPage + ItemList + FAQ.
  '/companies': {
    caterers: ALL_COMPANIES,
    faq: COMPANIES_FAQ,
    listName: 'Catering companies listed in the Los Angeles directory',
    listDescription:
      'Catering companies compiled from public information. Not ranked, rated or paid for, and not booked through this site.',
    breadcrumb: [{ name: 'Catering companies in Los Angeles', path: '/companies' }],
  },
  // /taco-catering lists twelve taco carts, trucks and taco bars, so it is the
  // same kind of page as the others in this file and gets the same treatment.
  // It was typed as a plain WebPage with no ItemList and no FAQPage while
  // carrying the site's largest share of impressions.
  '/taco-catering': {
    caterers: TACO_PROVIDERS,
    faq: TACO_PAGE_FAQ,
    listName: 'Taco caterers listed in the Los Angeles directory',
    listDescription:
      'Taco carts, taco trucks and taco bars compiled from public information. Not ranked, rated or paid for, and not booked through this site.',
    breadcrumb: [{ name: 'Taco catering in Los Angeles', path: '/taco-catering' }],
  },
  '/wedding-catering': {
    caterers: WEDDING_CATERERS,
    faq: WEDDING_FAQ,
    listName: 'Wedding caterers listed in the Los Angeles directory',
    listDescription:
      'Wedding catering companies compiled from public information. Not ranked, rated or paid for, and not booked through this site.',
    breadcrumb: [{ name: 'Wedding catering in Los Angeles', path: '/wedding-catering' }],
  },
  '/corporate-catering': {
    caterers: CORPORATE_CATERERS,
    faq: CORPORATE_FAQ,
    listName: 'Corporate caterers listed in the Los Angeles directory',
    listDescription:
      'Catering companies compiled from public information. Not ranked, rated or paid for, and not booked through this site.',
    breadcrumb: [{ name: 'Corporate Catering in Los Angeles', path: '/corporate-catering' }],
  },
  '/film-set-catering': {
    caterers: FILM_CATERERS,
    faq: FILM_FAQ,
    listName: 'Film and TV caterers listed in the Los Angeles directory',
    listDescription:
      'Catering companies tagged film in the directory, compiled from public information. Not ranked, rated or paid for, and not booked through this site.',
    breadcrumb: [
      { name: 'Corporate catering in Los Angeles', path: '/corporate-catering' },
      { name: 'Film set catering in Los Angeles', path: '/film-set-catering' },
    ],
  },
  // Area pages under /catering/: the same CollectionPage + FAQPage +
  // BreadcrumbList treatment, with the list generated from the directory
  // listings whose own coverage line names the area.
  ...Object.fromEntries(
    AREA_PAGES.map((area) => [
      area.path,
      {
        caterers: area.listings,
        faq: area.faqResolved,
        listName: `Caterers listed in the Los Angeles directory that name ${area.name} in their coverage`,
        listDescription:
          'Companies compiled from public information. Not ranked, rated or paid for, and not booked through this site.',
        breadcrumb: [{ name: `Catering in ${area.name}`, path: area.path }],
      },
    ])
  ),
};

const escapeHtml = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const escapeAttr = (value) => escapeHtml(value).replace(/'/g, '&#39;');

function replaceOnce(html, pattern, replacement, label) {
  const matches = html.match(new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : pattern.flags + 'g'));
  if (!matches || matches.length !== 1) {
    throw new Error(
      `prerender: expected exactly one ${label} in dist/index.html, found ${matches ? matches.length : 0}. ` +
        'Update scripts/prerender.mjs to match index.html.'
    );
  }
  return html.replace(pattern, () => replacement);
}

const urlFor = (routePath) => `${SITE}${routePath}`;

function jsonLdFor(route) {
  const url = urlFor(route.path);
  const graph = [
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      name: 'Los Angeles Catering Experts',
      url: `${SITE}/`,
      description:
        'Free Los Angeles catering cost calculator and local caterer directory for weddings, corporate events, private parties, and taco bars across Greater Los Angeles.',
      inLanguage: 'en-US',
      publisher: { '@id': `${SITE}/#organization` },
    },
    // One organization node for the whole site, in every page's graph, so the
    // site itself is described as an entity on pages that are not directory
    // listings too (home, about, contact, the cost pages).
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Los Angeles Catering Experts',
      url: `${SITE}/`,
      description:
        'An independent directory that helps people find and compare caterers in Los Angeles. It does not cater or take bookings.',
      image: {
        '@type': 'ImageObject',
        url: `${SITE}/og-image.jpg`,
        width: 1200,
        height: 630,
      },
      areaServed: {
        '@type': 'City',
        name: 'Los Angeles',
        containedInPlace: { '@type': 'State', name: 'California' },
      },
    },
  ];

  if (route.path === '/') {
    graph.push(
      {
        '@type': 'WebApplication',
        '@id': `${SITE}/#estimator`,
        name: 'Los Angeles Catering Cost Calculator',
        url,
        description:
          'Calculate instant per-guest and total catering costs in Los Angeles based on event type, guest count, service style, and menu tier.',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        isPartOf: { '@id': `${SITE}/#website` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How much does catering cost in Los Angeles?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Catering in Los Angeles typically ranges from $18 to $150+ per guest depending on the event type and service style. Taco cart catering averages $18–$35 per person, corporate drop-off catering runs $25–$55 per guest, and full-service wedding catering ranges from $75 to $150+ per guest.',
            },
          },
          {
            '@type': 'Question',
            name: 'How can I compare Los Angeles catering companies?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'You can use the free Los Angeles Catering Cost Calculator at losangelescateringexperts.com to estimate your budget and browse a curated directory of vetted LA caterers, taco carts, food trucks, and private chefs.',
            },
          },
        ],
      }
    );
  } else {
    // This site is a directory: it does not cater, so no page here may declare
    // a catering Service with this site as the provider. A page that lists
    // businesses is a CollectionPage whose mainEntity is the list itself.
    const directoryPage = DIRECTORY_PAGES[route.path];
    const isDirectoryListing = Boolean(directoryPage);

    const pageNode = {
      '@type': isDirectoryListing ? 'CollectionPage' : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: route.title,
      description: route.description,
      inLanguage: 'en-US',
      isPartOf: { '@id': `${SITE}/#website` },
      publisher: { '@id': `${SITE}/#organization` },
    };

    if (directoryPage) {
      pageNode.mainEntity = {
        '@type': 'ItemList',
        '@id': `${url}#caterers`,
        name: directoryPage.listName,
        description: directoryPage.listDescription,
        numberOfItems: directoryPage.caterers.length,
        itemListOrder: 'https://schema.org/ItemListUnordered',
        itemListElement: directoryPage.caterers.map((company, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
          '@type': 'Organization',
          name: company.name,
          ...(company.url ? { url: company.url } : {}),
          ...(photoFor(company.id)
            ? {
                image: {
                  '@type': 'ImageObject',
                  contentUrl: SITE + photoFor(company.id).src,
                  caption: photoFor(company.id).alt,
                  width: photoFor(company.id).width,
                  height: photoFor(company.id).height,
                },
              }
            : {}),
        },
        })),
      };
    }

    const companyPage = companyPagesByPath.get(route.path);
    if (companyPage) {
      const { company } = companyPage;
      const businessId = `${url}#caterer`;
      const photo = photoFor(company.id);
      pageNode.mainEntity = { '@id': businessId };
      pageNode.breadcrumb = { '@id': `${url}#breadcrumb` };
      graph.push(
        {
          '@type': 'LocalBusiness',
          '@id': businessId,
          name: company.name,
          url: company.url,
          description: company.description,
          areaServed: company.area,
          image: photo ? urlFor(photo.src) : undefined,
          priceRange: company.price ? formatPrice(company.price) : undefined,
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${url}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'Catering directory', item: `${SITE}/companies` },
            { '@type': 'ListItem', position: 3, name: company.name, item: url },
          ],
        }
      );
    }

    graph.push(pageNode);

    if (directoryPage) {
      graph.push(
        {
          '@type': 'FAQPage',
          '@id': `${url}#faq`,
          mainEntity: directoryPage.faq.map((entry) => ({
            '@type': 'Question',
            name: entry.question,
            acceptedAnswer: { '@type': 'Answer', text: entry.answer },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${url}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
            ...directoryPage.breadcrumb.map((crumb, index) => ({
              '@type': 'ListItem',
              position: index + 2,
              name: crumb.name,
              item: `${SITE}${crumb.path}`,
            })),
          ],
        }
      );
    }

    if (route.path === '/catering-cost/los-angeles') {
      graph.push(
        {
          '@type': 'FAQPage',
          '@id': `${url}#faq`,
          mainEntity: COST_LOS_ANGELES_FAQ.map((entry) => ({
            '@type': 'Question',
            name: entry.question,
            acceptedAnswer: { '@type': 'Answer', text: entry.answer },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${url}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Catering costs in Los Angeles',
              item: `${SITE}/catering-costs`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Catering cost in Los Angeles',
              item: url,
            },
          ],
        }
      );
    }

    if (route.path === '/catering-costs') {
      graph.push(
        {
          '@type': 'FAQPage',
          '@id': `${url}#faq`,
          mainEntity: COST_FAQ.map((entry) => ({
            '@type': 'Question',
            name: entry.question,
            acceptedAnswer: { '@type': 'Answer', text: entry.answer },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${url}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Catering costs in Los Angeles',
              item: url,
            },
          ],
        }
      );
    }
    // Published-price report: Article + FAQPage + breadcrumb, same pattern
    // as the editorial guide below. Author/publisher are the Organization
    // node, never a person.
    if (route.path === REPORT_PATH) {
      graph.push(
        {
          '@type': 'Article',
          '@id': `${url}#article`,
          headline: `Only ${REPORT_STATS.publishers} of ${REPORT_STATS.companies} LA Caterers Publish a Price`,
          description: route.description,
          datePublished: REPORT_CHECKED,
          dateModified: REPORT_CHECKED,
          author: { '@id': `${SITE}/#organization` },
          publisher: { '@id': `${SITE}/#organization` },
          image: {
            '@type': 'ImageObject',
            url: `${SITE}/og-image.jpg`,
            width: 1200,
            height: 630,
          },
          isPartOf: { '@id': `${SITE}/#website` },
          mainEntityOfPage: { '@id': `${url}#webpage` },
          inLanguage: 'en-US',
        },
        {
          '@type': 'FAQPage',
          '@id': `${url}#faq`,
          mainEntity: REPORT_FAQ.map((entry) => ({
            '@type': 'Question',
            name: entry.question,
            acceptedAnswer: { '@type': 'Answer', text: entry.answer },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${url}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Catering costs in Los Angeles',
              item: `${SITE}/catering-costs`,
            },
            { '@type': 'ListItem', position: 3, name: 'Published-price report', item: url },
          ],
        }
      );
    }
    // Editorial guide: Article + FAQPage + breadcrumb. The author and publisher
    // are the site's Organization node, never a person: the owner does not want
    // his name published anywhere on the site.
    if (route.path === GUIDE_TACOS.path) {
      graph.push(
        {
          '@type': 'Article',
          '@id': `${url}#article`,
          headline: 'How Many Tacos Per Person? A Los Angeles Taco Catering Guide',
          description: GUIDE_TACOS.description,
          datePublished: GUIDE_TACOS.published,
          dateModified: GUIDE_TACOS.updated,
          author: { '@id': `${SITE}/#organization` },
          publisher: { '@id': `${SITE}/#organization` },
          image: {
            '@type': 'ImageObject',
            url: `${SITE}/og-image.jpg`,
            width: 1200,
            height: 630,
          },
          isPartOf: { '@id': `${SITE}/#website` },
          mainEntityOfPage: { '@id': `${url}#webpage` },
          inLanguage: 'en-US',
        },
        {
          '@type': 'FAQPage',
          '@id': `${url}#faq`,
          mainEntity: GUIDE_TACOS_FAQ.map((entry) => ({
            '@type': 'Question',
            name: entry.question,
            acceptedAnswer: { '@type': 'Answer', text: entry.answer },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${url}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'How many tacos per person', item: url },
          ],
        }
      );
    }
  }

  return `<script type="application/ld+json">\n${JSON.stringify(
    { '@context': 'https://schema.org', '@graph': graph },
    null,
    2
  ).replace(/</g, '\\u003c')}\n  </script>`;
}

function withHead(html, route) {
  const url = urlFor(route.path);
  const title = escapeHtml(route.title);
  const description = escapeAttr(route.description);

  let out = html;
  out = replaceOnce(out, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, '<title>');
  out = replaceOnce(
    out,
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${description}">`,
    'meta description'
  );
  out = replaceOnce(
    out,
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${url}">`,
    'canonical link'
  );
  out = replaceOnce(
    out,
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeAttr(route.title)}">`,
    'og:title'
  );
  out = replaceOnce(
    out,
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${description}">`,
    'og:description'
  );
  out = replaceOnce(
    out,
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${url}">`,
    'og:url'
  );
  out = replaceOnce(
    out,
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeAttr(route.title)}">`,
    'twitter:title'
  );
  out = replaceOnce(
    out,
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${description}">`,
    'twitter:description'
  );
  out = replaceOnce(
    out,
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    jsonLdFor(route),
    'JSON-LD block'
  );
  return out;
}

function withBody(html, markup) {
  const rootOpen = html.indexOf('<div id="root">');
  const bodyEnd = html.lastIndexOf('</body>');
  const rootClose = bodyEnd === -1 ? -1 : html.lastIndexOf('</div>', bodyEnd);

  if (rootOpen === -1 || rootClose === -1 || rootClose < rootOpen) {
    throw new Error('prerender: could not locate <div id="root"> in dist/index.html');
  }

  const openTagEnd = rootOpen + '<div id="root">'.length;
  return html.slice(0, openTagEnd) + markup + html.slice(rootClose);
}

const readTag = (html, pattern) => {
  const match = html.match(pattern);
  return match ? match[1].trim() : '(missing)';
};

const decode = (value) =>
  value
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

const written = [];

for (const route of PRERENDER_ROUTES) {
  const markup = render(route.path);
  const html = withBody(withHead(template, route), markup);

  const target = route.path === '/' ? path.join(distDir, 'index.html') : path.join(distDir, `${route.path.replace(/^\//, '')}.html`);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html, 'utf8');

  // Self-check: the file on disk must carry this route's own tags and one H1.
  const onDisk = await readFile(target, 'utf8');
  const title = decode(readTag(onDisk, /<title>([\s\S]*?)<\/title>/));
  const canonical = readTag(onDisk, /<link rel="canonical" href="([^"]*)"/);
  const h1s = [...onDisk.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decode(m[1]));

  if (title !== route.title) throw new Error(`prerender: ${route.path} title mismatch: ${title}`);
  if (canonical !== urlFor(route.path)) throw new Error(`prerender: ${route.path} canonical mismatch: ${canonical}`);
  if (h1s.length !== 1) throw new Error(`prerender: ${route.path} has ${h1s.length} <h1> elements, expected 1`);
  if (route.path !== '/' && h1s[0] === 'Find Local Catering in Greater Los Angeles') {
    throw new Error(`prerender: ${route.path} rendered the homepage body`);
  }
  if (!onDisk.includes(markup.slice(0, 200))) {
    throw new Error(`prerender: ${route.path} markup was not written into #root`);
  }

  written.push({ path: route.path, file: path.relative(root, target), title, canonical, h1: h1s[0], bytes: Buffer.byteLength(onDisk) });
}

// Preserve all hand-maintained sitemap metadata and generate company URLs from
// the same records that drive the directory and the prerenderer.
const sitemap = await readFile(path.join(root, 'public', 'sitemap.xml'), 'utf8');
// Company profiles carry the directory data checked on REPORT_CHECKED, so
// that is their honest lastmod; update it only when listings are re-checked.
const companyUrls = COMPANY_PAGES.map((page) => {
  const photo = photoFor(page.company.id);
  const image = photo
    ? '<image:image><image:loc>' + escapeHtml(SITE + photo.src) + '</image:loc><image:caption>' + escapeHtml(photo.alt) + '</image:caption></image:image>'
    : '';
  return '  <url><loc>' + escapeHtml(urlFor(page.path)) + '</loc><lastmod>' + (reviewedCompanyPaths.has(page.path) ? '2026-12-25' : REPORT_CHECKED) + '</lastmod>' + image + '</url>';
}).join(String.fromCharCode(10));
await writeFile(
  path.join(distDir, 'sitemap.xml'),
  replaceOnce(sitemap, /<\/urlset>/, `${companyUrls}\n</urlset>`, 'sitemap closing tag'),
  'utf8'
);

const homeH1 = written[0].h1;
for (const row of written.slice(1)) {
  if (row.h1 === homeH1) throw new Error(`prerender: ${row.path} H1 matches the homepage`);
}

const pad = (value, width) => String(value).padEnd(width);
console.log(`\nPrerendered ${written.length} routes:\n`);
console.log(pad('route', 22) + pad('bytes', 8) + pad('title', 62) + 'canonical');
for (const row of written) {
  console.log(pad(row.path, 22) + pad(row.bytes, 8) + pad(row.title.slice(0, 60), 62) + row.canonical);
}
console.log('\nH1 per route:');
for (const row of written) console.log(`  ${pad(row.path, 22)}${row.h1}`);
