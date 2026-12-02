/**
 * Post-build SEO step (runs after `vite build`):
 * - pre-renders public pages to dist/<path>/index.html with that page's title, description, canonical
 *   and Open Graph tags, plus a plain-HTML copy of its main content and links. The React app replaces
 *   that copy on load (createRoot clears #root), so price and stock still come from live data and are
 *   deliberately left out of the visible pre-rendered text. Product and organization JSON-LD in the head is a catalog snapshot from this build; useSeo then replaces that single seo-json-ld script with the live product or the same organization profile. A WooCommerce price or stock change stays unseen by no-JS crawlers until the next production build. The store, cart, and checkout are not changed by this step.
 * - keeps the untouched SPA shell as dist/app.html, which vercel.json serves for every other route;
 * - writes dist/sitemap.xml.
 * If products can't be fetched, product pages fall back to the SPA shell and the sitemap copied from
 * public/sitemap.xml is kept.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';
import { fetchAllWooProducts } from '../server/wooProducts.js';

const DIST = path.resolve('dist');

const vite = await createServer({
  configFile: false,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true, include: [] },
});

let seo;
let woo;
let homeCatalog;
let careGuides;
let renderArticleHtml;
let renderEditorialHtml;
let faqItems;
let homeFaqs;
let googleReviews;
let contact;
let hiddenIds;
let policies;
let productCareLinks;
let getArticleStoreProducts;
let getIntentRelatedArticles;
let messages;
let pageCopy;
let journeyCopy;
let productCopy;
let guideCopy;
try {
  [
    seo,
    woo,
    homeCatalog,
    { careGuides, renderArticleHtml, renderEditorialHtml },
    { faqItems },
    { homeFaqs },
    { googleReviews },
    contact,
    { LISTING_HIDDEN_PRODUCT_IDS: hiddenIds },
    policies,
    productCareLinks,
    { getArticleStoreProducts, getIntentRelatedArticles },
    messages,
    pageCopy,
    journeyCopy,
    productCopy,
    guideCopy,
  ] = await Promise.all(
      [
        '/src/utils/seo.js',
        '/src/api/woocommerce.js',
        '/src/utils/homeCatalog.js',
        '/src/data/careGuides.js',
        '/src/data/faqPage.js',
        '/src/data/homeFaq.js',
        '/src/data/googleReviews.js',
        '/src/data/contact.js',
        '/src/data/hiddenProducts.js',
        '/src/data/storePolicies.js',
        '/src/data/productCareLinks.js',
        '/src/data/knowledgeHub.js',
        '/src/i18n/messages.js',
        '/src/i18n/pageCopy.js',
        '/src/i18n/journeyCopy.js',
        '/src/i18n/productCopy.js',
        '/src/i18n/localizeGuide.js',
      ].map((id) => vite.ssrLoadModule(id)),
    );
} finally {
  await vite.close();
}

function relatedArticlesHtml(slug) {
  const articles = getIntentRelatedArticles(slug);
  if (!articles.length) return '';
  return `<aside aria-label="บทความที่เกี่ยวข้อง"><p>บทความที่เกี่ยวข้อง</p><ul>${articles
    .map((item) => `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`)
    .join('')}</ul></aside>`;
}

function storeProductsHtml(articleId) {
  const products = getArticleStoreProducts(articleId);
  if (!products.length) return '';
  return `<aside aria-label="สินค้าที่เกี่ยวข้อง"><h2>สินค้าที่เกี่ยวข้อง</h2><ul>${products
    .map((item) => {
      const image = item.image
        ? `<img src="${esc(item.image)}" alt="" width="72" height="72">`
        : '';
      return `<li><a href="${esc(item.href)}">${image}${esc(item.label)}</a></li>`;
    })
    .join('')}</ul></aside>`;
}

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const text = (value) => esc(value).replace(/\n+/g, '<br>');
function verifiedDateHtml(guide) {
  const published = seo.getVerifiedArticleDates(guide)?.published;
  if (!published) return '';
  const parsed = new Date(`${published}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return '';
  const label = new Intl.DateTimeFormat('th-TH', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
  return `<time datetime="${esc(published)}">${esc(label)}</time>`;
}
const link = (href, label) => `<a href="${esc(href)}">${esc(label)}</a>`;
const careLinkHtml = (productId) => {
  const careLink = productCareLinks.getProductCareLink(productId);
  return careLink ? `<p>${link(careLink.href, careLink.label)}</p>` : '';
};
const list = (items) => (items.length ? `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>` : '');

const NAV = [
  ['/', 'หน้าแรก'],
  ['/products', 'สินค้า'],
  ['/recommended', 'TOP PRODUCT'],
  ['/articles', 'บทความ'],
  ['/reviews', 'รีวิว'],
  ['/faq', 'FAQ'],
  ['/contact', 'ติดต่อเรา'],
];

const enMessages = messages.messages.en;
const enPages = pageCopy.pageCopy.en;
const enJourney = journeyCopy.journeyCopy.en;
const EN_NAV = [
  ['/', enMessages.nav.home],
  ['/products', enMessages.nav.products],
  ['/recommended', enMessages.footer.recommended],
  ['/articles', enMessages.nav.articles],
  ['/reviews', enMessages.nav.reviews],
  ['/faq', enMessages.nav.faq],
  ['/contact', enMessages.nav.contact],
];

const PRERENDER_STYLE = `<style>.seo-prerender{max-width:1080px;margin:0 auto;padding:96px 20px 48px;line-height:1.7;animation:seo-prerender-reveal 0s 2.5s both}.seo-prerender nav a{margin-right:16px}@keyframes seo-prerender-reveal{from{visibility:hidden}to{visibility:visible}}</style>`;

const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
fs.writeFileSync(path.join(DIST, 'app.html'), template);

const MANAGED_HEAD = [
  /<title>[\s\S]*?<\/title>\s*/,
  /<meta\s+name="description"[\s\S]*?\/>\s*/,
  /<meta\s+property="og:(type|title|description|image|url)"[\s\S]*?\/>\s*/g,
  /<meta\s+name="twitter:(title|description|image)"[\s\S]*?\/>\s*/g,
];

const jsonLdScript = (data) =>
  `<script type="application/ld+json" id="seo-json-ld">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

function renderPage({ seo: page, body, jsonLd, locale = 'th', noindex = false }) {
  const title = seo.formatTitle(page);
  const description = page.description || seo.DEFAULT_DESCRIPTION;
  const canonical = seo.absoluteUrl(page.path);
  const image = page.image || (page.type === 'product' ? '' : seo.DEFAULT_OG_IMAGE);
  const alternates = seo.hreflangAlternates(page.path)
    .map((item) => `<link rel="alternate" hreflang="${esc(item.hreflang)}" href="${esc(item.href)}" />`)
    .join('\n    ');
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : '',
    `<link rel="canonical" href="${esc(canonical)}" />`,
    alternates,
    `<meta property="og:locale" content="${locale === 'en' ? 'en_US' : 'th_TH'}" />`,
    `<meta property="og:locale:alternate" content="${locale === 'en' ? 'th_TH' : 'en_US'}" />`,
    `<meta property="og:type" content="${esc(page.type || 'website')}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    image ? `<meta property="og:image" content="${esc(image)}" />` : '',
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    page.twitterImage ? `<meta name="twitter:image" content="${esc(page.twitterImage)}" />` : '',
    jsonLd ? jsonLdScript(jsonLd) : '',
    PRERENDER_STYLE,
  ]
    .filter(Boolean)
    .join('\n    ');

  let html = template;
  for (const pattern of MANAGED_HEAD) html = html.replace(pattern, '');
  html = html.replace('<html lang="th">', `<html lang="${locale === 'en' ? 'en' : 'th'}">`);
  html = html.replace(/\s*<\/head>/, `\n    ${head}\n  </head>`);

  const navItems = locale === 'en' ? EN_NAV : NAV;
  const nav = `<nav aria-label="${locale === 'en' ? 'Primary' : 'เมนูหลัก'}">${navItems
    .map(([href, label]) => link(locale === 'en' ? seo.localizedPublicPath(href, 'en') : href, label))
    .join('')}</nav>`;
  const footer = locale === 'en'
    ? `<footer>${link(seo.localizedPublicPath('/shipping-policy', 'en'), enJourney.policy.shipping.title)} · ${link(seo.localizedPublicPath('/return-policy', 'en'), enJourney.policy.returns.title)}</footer>`
    : `<footer>${policies.STORE_POLICIES.map((policy) => link(policy.path, policy.title)).join(' · ')}</footer>`;
  const snapshot = `<div class="seo-prerender">${nav}<main>${body}</main>${footer}</div>`;
  if (!html.includes('<div id="root"></div>')) throw new Error('#root not found in dist/index.html');
  return html.replace('<div id="root"></div>', `<div id="root">${snapshot}</div>`);
}

function writePage(route, page) {
  const file = route === '/' ? path.join(DIST, 'index.html') : path.join(DIST, route.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, renderPage(page));
  return route;
}

let products = [];
try {
  products = (await fetchAllWooProducts())
    .filter((product) => !hiddenIds.has(String(product.id)))
    .map((product) => woo.mapStoreProductDetail(product));
} catch (err) {
  console.warn(`[seo] product fetch failed, product pages fall back to the SPA shell: ${err?.message || err}`);
}

const productLinks = (items) => list(items.map((product) => link(seo.productPath(product.id), product.name)));
const rendered = [];

rendered.push(
  writePage('/', {
    seo: seo.PAGE_SEO.home,
    jsonLd: seo.buildOrganizationJsonLd(),
    body: [
      '<h1>ดูแลรองเท้าคู่โปรด ได้ครบในเซตเดียว</h1>',
      `<p>${text(seo.DEFAULT_DESCRIPTION)}</p>`,
      products.length
        ? `<h2>TOP PRODUCT</h2>${productLinks(
            homeCatalog.buildHomeTopPicks(products, 6, homeCatalog.HOME_TOP_PICKS_APPEND_IDS),
          )}`
        : '',
      `<p>${link('/products', 'ดูสินค้าทั้งหมด')}</p>`,
      `<h2>บทความ</h2>${list(careGuides.map((guide) => link(seo.articlePath(guide.slug), guide.title.replace(/\s+/g, ' '))))}`,
      '<h2>คำถามที่พบบ่อย</h2>',
      homeFaqs
        .map((item) => {
          const related = (item.links || []).map((entry) => link(entry.href, entry.label)).join(' · ');
          return `<h3>${esc(item.question)}</h3><p>${text(item.answer)}${related ? ` ${related}` : ''}</p>`;
        })
        .join(''),
    ].join(''),
  }),
);

rendered.push(
  writePage('/products', {
    seo: seo.PAGE_SEO.products,
    body: `<h1>BAZOOKA STORE</h1>${productLinks(products)}`,
  }),
);

rendered.push(
  writePage('/recommended', {
    seo: seo.PAGE_SEO.recommended,
    body: `<h1>TOP PRODUCT</h1>${products.length ? productLinks(homeCatalog.buildHomeTopPicks(products, 6)) : ''}`,
  }),
);

for (const product of products) {
  rendered.push(
    writePage(seo.productPath(product.id), {
      seo: seo.productSeo(product),
      jsonLd: seo.buildProductJsonLd(product),
      body: [
        `<nav aria-label="เส้นทางนำทาง">${link('/', 'หน้าแรก')} / ${link('/products', 'สินค้า')} / ${esc(product.name)}</nav>`,
        `<h1>${esc(product.name)}</h1>`,
        seo.productPrimaryImage(product)
          ? `<img src="${esc(seo.productPrimaryImage(product))}" alt="${esc(product.name)}">`
          : '',
        product.heroDescription ? `<p>${text(product.heroDescription)}</p>` : '',
        product.aboutDescription
          ? `<h2>เกี่ยวกับสินค้า</h2><p>${text(product.aboutDescription)}</p>${product.howToText ? '' : careLinkHtml(product.id)}`
          : '',
        product.benefits?.length ? `<h2>จุดเด่น</h2>${list(product.benefits.slice(0, 6).map(esc))}` : '',
        product.howToText
          ? `<h2>วิธีใช้</h2><p>${text(product.howToText)}</p>${careLinkHtml(product.id)}`
          : '',
        !product.howToText && !product.aboutDescription ? careLinkHtml(product.id) : '',
        product.sku ? `<p>SKU: ${esc(product.sku)}</p>` : '',
        `<p>${link('/products', 'กลับไปที่สินค้า')}</p>`,
      ].join(''),
    }),
  );
}

rendered.push(
  writePage('/articles', {
    seo: seo.PAGE_SEO.articles,
    body: [
      '<h1>บทความ</h1>',
      '<p>คู่มือดูแลรองเท้าสั้นๆ จากทีม BAZOOKA</p>',
      list(
        careGuides.map((guide) => {
          const title = guide.title.replace(/\s+/g, ' ');
          const image = guide.cover
            ? `<img src="${esc(guide.cover)}" alt="${esc(guide.coverAlt || '')}" width="1024" height="1024">`
            : '';
          return `<h2>${link(seo.articlePath(guide.slug), title)}</h2>${image}<p>${text(guide.summary)}</p>${verifiedDateHtml(guide)}`;
        }),
      ),
    ].join(''),
  }),
);

function editorialBody(view, locale, homeLabel, journalLabel) {
  if (!view?.editorial) return '';
  const english = locale === 'en';
  const labelFor = (item) => (
    english ? guideCopy.displayHubLabel(item, 'en', { ...enMessages, ...enPages }) : item.label
  );
  const productLinks = getArticleStoreProducts(view.id).map((item, index) => ({
    href: english ? seo.localizedPublicPath(item.href, 'en') : item.href,
    image: item.image || '',
    label: labelFor(item),
    note: view.editorial.productNotes?.[index] || '',
  }));
  const relatedLinks = getIntentRelatedArticles(view.slug).map((item) => {
    const slug = String(item.href).split('/').filter(Boolean).pop();
    const relatedGuide = careGuides.find((guide) => guide.slug === slug);
    const localized = guideCopy.localizeGuide(relatedGuide, locale);
    return {
      href: english ? seo.localizedPublicPath(item.href, 'en') : item.href,
      image: relatedGuide?.cover || '',
      category: localized?.category || '',
      label: labelFor(item),
      readMore: english ? enJourney.journal.readMore : 'อ่านเพิ่มเติม',
    };
  });
  return renderEditorialHtml({
    title: view.title,
    category: view.category,
    cover: view.cover,
    coverAlt: view.coverAlt,
    editorial: view.editorial,
    locale,
    homeLabel,
    journalLabel,
    productsTitle: english ? enJourney.journal.relatedProducts : 'สินค้าที่เกี่ยวข้อง',
    productNote: view.editorial.productNote || '',
    productLinks,
    relatedTitle: english ? enJourney.journal.relatedArticles : 'บทความที่เกี่ยวข้อง',
    relatedLinks,
  });
}

for (const guide of careGuides) {
  const longform = guide.longform === true && Array.isArray(guide.blocks) && guide.blocks.length > 0;
  const verifiedDates = seo.getVerifiedArticleDates(guide);
  const editorial = editorialBody(guide, 'th', 'หน้าแรก', 'บทความ');
  rendered.push(
    writePage(seo.articlePath(guide.slug), {
      seo: seo.articleSeo(guide),
      jsonLd: seo.buildArticleJsonLd(guide),
      body: editorial
        ? editorial
        : longform
        ? `<p>${link('/articles', '← กลับไปดูบทความทั้งหมด')}</p>${renderArticleHtml({
            title: guide.title,
            blocks: guide.blocks,
            className: guide.articleClass || 'longform-article',
            videoSrc: guide.embedVideo ? guide.video : undefined,
            videoPoster: guide.embedVideo ? guide.videoPoster : undefined,
            videoPosterAlt: guide.embedVideo ? guide.videoPosterAlt : undefined,
            videoTitle: guide.embedVideo ? guide.videoTitle : undefined,
            videoDescription: guide.embedVideo ? guide.videoDescription : undefined,
            videoCaption: guide.embedVideo ? guide.videoCaption : undefined,
            publishedAt: verifiedDates?.published,
          })}${storeProductsHtml(guide.id)}${relatedArticlesHtml(guide.slug)}`
        : [
            `<p>${link('/articles', '← กลับไปดูบทความทั้งหมด')}</p>`,
            `<h1>${text(guide.title)}</h1>`,
            `<p>${text(guide.summary)}</p>`,
            guide.products?.length
              ? `<p>สินค้าแนะนำ</p>${list(guide.products.map((item) => esc(item.label)))}`
              : '',
          ].join(''),
    }),
  );
}

rendered.push(
  writePage('/reviews', {
    seo: seo.PAGE_SEO.reviews,
    body: [
      '<h1>Reviews</h1>',
      '<p>เสียงจากลูกค้าที่ใช้ BAZOOKA จริง</p>',
      list(
        googleReviews.map(
          (review) =>
            `<p><strong>${esc(review.name)}</strong>${review.productName ? ` – ${esc(review.productName)}` : ''}</p><p>${text(review.text)}</p>`,
        ),
      ),
    ].join(''),
  }),
);

rendered.push(
  writePage('/faq', {
    seo: seo.PAGE_SEO.faq,
    body: [
      '<h1>คำถามที่พบบ่อย</h1>',
      '<p>คำตอบสั้น ๆ เกี่ยวกับสินค้า การสั่งซื้อ และการจัดส่ง</p>',
      faqItems
        .map((item) => {
          const related = (item.links || []).map((entry) => link(entry.href, entry.label)).join(' · ');
          return `<h2>${esc(item.question)}</h2><p>${text(item.answer)}${related ? ` ${related}` : ''}</p>`;
        })
        .join(''),
    ].join(''),
  }),
);

rendered.push(
  writePage('/contact', {
    seo: seo.PAGE_SEO.contact,
    body: [
      '<h1>Contact</h1>',
      '<p>ติดต่อทีม BAZOOKA สำหรับคำถามเรื่องสินค้าและการดูแลรองเท้า</p>',
      list(
        contact.contactInfo.map(
          (item) => `${esc(item.label)}: ${item.href ? link(item.href, item.value) : esc(item.value)}`,
        ),
      ),
      list(contact.socialLinks.map((item) => link(item.href, item.label))),
    ].join(''),
  }),
);

for (const policy of policies.STORE_POLICIES) {
  rendered.push(
    writePage(policy.path, {
      seo: seo.PAGE_SEO[policy.key],
      jsonLd: seo.buildStorePoliciesJsonLd(),
      body: [
        `<h1>${esc(policy.title)}</h1>`,
        policy.sections.map((section) => `<h2>${esc(section.heading)}</h2>${list(section.items.map(esc))}`).join(''),
        policy.contacts
          ? `<h2>ช่องทางติดต่อ</h2>${list(policy.contacts.map((item) => `${esc(item.label)} ${link(item.href, item.value)}`))}`
          : '',
      ].join(''),
    }),
  );
}

const enLink = (bare, label) => link(seo.localizedPublicPath(bare, 'en'), label);
const enProduct = (product) => productCopy.localizeStoreProduct(product, 'en');
const enProductLinks = (items) =>
  list(items.map((product) => enLink(seo.productPath(product.id), enProduct(product).name)));
const hubLabel = (item) => guideCopy.displayHubLabel(item, 'en', { ...enMessages, ...enPages });

function writeEnglish(bare, page) {
  const route = seo.localizedPublicPath(bare, 'en');
  rendered.push(
    writePage(route, {
      ...page,
      seo: { ...page.seo, path: route },
      locale: 'en',
      noindex: !seo.INDEX_ENGLISH || page.holdIndex === true,
    }),
  );
}

writeEnglish('/', {
  seo: {
    fullTitle: enMessages.home.seoTitle,
    description: enMessages.home.seoDescription,
  },
  jsonLd: seo.buildOrganizationJsonLd('en'),
  body: [
    `<h1>${esc(`${enMessages.home.heroLine1} ${enMessages.home.heroLine2}`)}</h1>`,
    `<p>${text(enMessages.home.seoDescription)}</p>`,
    products.length
      ? `<h2>TOP PRODUCT</h2>${enProductLinks(
          homeCatalog.buildHomeTopPicks(products, 6, homeCatalog.HOME_TOP_PICKS_APPEND_IDS),
        )}`
      : '',
    `<p>${enLink('/products', enMessages.home.viewAllProducts)}</p>`,
    `<h2>${esc(enMessages.nav.articles)}</h2>${list(
      careGuides.map((guide) => {
        const view = guideCopy.localizeGuide(guide, 'en');
        return enLink(seo.articlePath(guide.slug), view.title.replace(/\s+/g, ' '));
      }),
    )}`,
    `<h2>${esc(enMessages.home.faqTitle)}</h2>`,
    homeFaqs
      .map((item) => {
        const extra = enMessages.home.faqs[item.id];
        const related = (item.links || [])
          .map((entry) => enLink(entry.href, extra?.links?.[entry.href] || entry.label))
          .join(' · ');
        return `<h3>${esc(extra?.question || item.question)}</h3><p>${text(extra?.answer || item.answer)}${related ? ` ${related}` : ''}</p>`;
      })
      .join(''),
  ].join(''),
});

writeEnglish('/products', {
  seo: { title: enPages.products.seoTitle, description: enPages.products.seoDescription },
  body: `<h1>${esc(enPages.products.title)}</h1>${enProductLinks(products)}`,
});

writeEnglish('/recommended', {
  seo: { title: enJourney.featured.title, description: enJourney.featured.subtitle },
  body: `<h1>TOP PRODUCT</h1>${products.length ? enProductLinks(homeCatalog.buildHomeTopPicks(products, 6)) : ''}`,
});

const untranslatedProducts = [];
for (const product of products) {
  const view = enProduct(product);
  const ready = productCopy.hasEnglishProductCopy(product.id);
  if (!ready) untranslatedProducts.push(product.id);
  const careLink = productCareLinks.getProductCareLink(product.id);
  const careHtml = careLink ? `<p>${enLink(careLink.href, hubLabel(careLink))}</p>` : '';
  writeEnglish(seo.productPath(product.id), {
    holdIndex: !ready,
    seo: {
      title: view.name,
      description: seo.shortenText([view.name, view.heroDescription || view.aboutDescription].filter(Boolean).join(' – ')),
      image: seo.productPrimaryImage(product),
      type: 'product',
    },
    jsonLd: ready ? seo.buildProductJsonLd(view, 'en') : null,
    body: [
      `<nav aria-label="${esc(enPages.pdp.breadcrumb)}">${enLink('/', enPages.pdp.home)} / ${enLink('/products', enPages.pdp.products)} / ${esc(view.name)}</nav>`,
      `<h1>${esc(view.name)}</h1>`,
      seo.productPrimaryImage(product)
        ? `<img src="${esc(seo.productPrimaryImage(product))}" alt="${esc(view.name)}">`
        : '',
      view.heroDescription ? `<p>${text(view.heroDescription)}</p>` : '',
      view.aboutDescription ? `<h2>${esc(enPages.pdp.about)}</h2><p>${text(view.aboutDescription)}</p>` : '',
      view.benefits?.length ? `<h2>${esc(enPages.pdp.highlights)}</h2>${list(view.benefits.slice(0, 6).map(esc))}` : '',
      view.howToText ? `<h2>${esc(enPages.pdp.usage)}</h2><p>${text(view.howToText)}</p>` : '',
      careHtml,
      view.sku ? `<p>${esc(enPages.pdp.sku)}: ${esc(view.sku)}</p>` : '',
      `<p>${enLink('/products', enPages.pdp.back)}</p>`,
    ].join(''),
  });
}

writeEnglish('/articles', {
  seo: { title: enJourney.journal.seoTitle, description: enJourney.journal.seoDescription },
  body: [
    '<h1>Journal</h1>',
    `<p>${esc(enJourney.journal.subtitle)}</p>`,
    list(
      careGuides.map((guide) => {
        const view = guideCopy.localizeGuide(guide, 'en');
        const title = view.title.replace(/\s+/g, ' ');
        const image = view.cover
          ? `<img src="${esc(view.cover)}" alt="${esc(view.coverAlt || '')}" width="1024" height="1024">`
          : '';
        return `<h2>${enLink(seo.articlePath(guide.slug), title)}</h2>${image}<p>${text(view.summary)}</p>`;
      }),
    ),
  ].join(''),
});

for (const guide of careGuides) {
  const view = guideCopy.localizeGuide(guide, 'en');
  const longform = view.longform === true && Array.isArray(view.blocks) && view.blocks.length > 0;
  const verifiedDates = seo.getVerifiedArticleDates(guide);
  const editorial = editorialBody(view, 'en', 'Home', 'Journal');
  const related = getIntentRelatedArticles(guide.slug);
  const storeProducts = getArticleStoreProducts(guide.id);
  writeEnglish(seo.articlePath(guide.slug), {
    seo: {
      title: view.title.replace(/\s+/g, ' ').trim(),
      description: view.description || seo.shortenText(view.summary),
      image: seo.toAbsoluteAssetUrl(view.seoImage || view.cover),
      ...(view.seoImage ? { twitterImage: seo.toAbsoluteAssetUrl(view.seoImage) } : {}),
      type: 'article',
    },
    jsonLd: seo.buildArticleJsonLd(view, 'en'),
    body: editorial
      ? editorial
      : longform
      ? `<p>${enLink('/articles', enJourney.journal.back)}</p>${renderArticleHtml({
          title: view.title,
          blocks: view.blocks,
          className: view.articleClass || 'longform-article',
          videoSrc: view.embedVideo ? view.video : undefined,
          videoPoster: view.embedVideo ? view.videoPoster : undefined,
          videoPosterAlt: view.embedVideo ? view.videoPosterAlt : undefined,
          videoTitle: view.embedVideo ? view.videoTitle : undefined,
          videoDescription: view.embedVideo ? view.videoDescription : undefined,
          videoCaption: view.embedVideo ? view.videoCaption : undefined,
          publishedAt: verifiedDates?.published,
          locale: 'en',
        })}${
          storeProducts.length
            ? `<aside aria-label="${esc(enJourney.journal.relatedProducts)}"><h2>${esc(enJourney.journal.relatedProducts)}</h2><ul>${storeProducts
                .map((item) => `<li>${enLink(item.href, hubLabel(item))}</li>`)
                .join('')}</ul></aside>`
            : ''
        }${
          related.length
            ? `<aside aria-label="${esc(enJourney.journal.relatedHeading)}"><h2>${esc(enJourney.journal.relatedHeading)}</h2><ul>${related
                .map((item) => `<li>${enLink(item.href, hubLabel(item))}</li>`)
                .join('')}</ul></aside>`
            : ''
        }`
      : `<p>${enLink('/articles', enJourney.journal.back)}</p><h1>${text(view.title)}</h1><p>${text(view.summary)}</p>`,
  });
}

writeEnglish('/reviews', {
  seo: { title: enPages.reviews.seoTitle, description: enPages.reviews.seoDescription },
  body: [
    `<h1>${esc(enPages.reviews.title)}</h1>`,
    `<p>${esc(enPages.reviews.subtitle)}</p>`,
    list(
      googleReviews.map((review) => {
        const extra = enPages.reviews.items[review.id];
        const name = review.name;
        const productName = extra?.productName || review.productName;
        const bodyText = extra?.text || review.text;
        return `<p><strong>${esc(name)}</strong>${productName ? ` – ${esc(productName)}` : ''}</p><p>${text(bodyText)}</p>`;
      }),
    ),
  ].join(''),
});

writeEnglish('/faq', {
  seo: { title: enPages.faq.seoTitle, description: enPages.faq.seoDescription },
  body: [
    `<h1>${esc(enPages.faq.title)}</h1>`,
    `<p>${esc(enPages.faq.subtitle)}</p>`,
    faqItems
      .map((item) => {
        const extra = enPages.faq.items[item.id] || enMessages.home.faqs[item.id] || item;
        const links = (item.links || [])
          .map((entry) => enLink(entry.href, enMessages.home.faqs[item.id]?.links?.[entry.href] || entry.label))
          .join(' · ');
        return `<h2>${esc(extra.question)}</h2><p>${text(extra.answer)}${links ? ` ${links}` : ''}</p>`;
      })
      .join(''),
  ].join(''),
});

writeEnglish('/contact', {
  seo: { title: enPages.contact.seoTitle, description: enPages.contact.seoDescription },
  body: [
    `<h1>${esc(enPages.contact.title)}</h1>`,
    `<p>${esc(enPages.contact.subtitle)}</p>`,
    list(
      contact.contactInfo.map((item) => {
        const shown = item.id === 'facebook'
          ? { ...item, value: enPages.contact.facebook }
          : item.id === 'hours'
            ? { ...item, label: enPages.contact.hoursLabel, value: enPages.contact.hours }
            : item;
        return `${esc(shown.label)}: ${shown.href ? link(shown.href, shown.value) : esc(shown.value)}`;
      }),
    ),
    list(contact.socialLinks.map((item) => link(item.href, item.label))),
  ].join(''),
});

for (const policy of policies.STORE_POLICIES) {
  const overlay = policy.key === 'shippingPolicy' ? enJourney.policy.shipping : enJourney.policy.returns;
  writeEnglish(policy.path, {
    seo: { title: overlay.title, description: overlay.description },
    jsonLd: seo.buildStorePoliciesJsonLd('en'),
    body: [
      `<h1>${esc(overlay.title)}</h1>`,
      overlay.sections.map((section) => `<h2>${esc(section.heading)}</h2>${list(section.items.map(esc))}`).join(''),
      policy.contacts
        ? `<h2>${esc(enJourney.policy.contact)}</h2>${list(policy.contacts.map((item) => `${esc(item.id === 'email' ? enJourney.policy.email : item.label)} ${link(item.href, item.value)}`))}`
        : '',
    ].join(''),
  });
}

console.log(`[seo] pre-rendered ${rendered.length} pages (${products.length} products)`);

const thaiSitemapPaths = [
  ...Object.values(seo.PAGE_SEO).map((page) => page.path),
  ...products.map((product) => seo.productPath(product.id)),
  ...careGuides.map((guide) => seo.articlePath(guide.slug)),
];
const englishReadyPaths = [
  ...Object.values(seo.PAGE_SEO).map((page) => seo.localizedPublicPath(page.path, 'en')),
  ...products
    .filter((product) => productCopy.hasEnglishProductCopy(product.id))
    .map((product) => seo.localizedPublicPath(seo.productPath(product.id), 'en')),
  ...careGuides.map((guide) => seo.localizedPublicPath(seo.articlePath(guide.slug), 'en')),
];

if (products.length === 0) {
  console.warn('[seo] keeping the committed sitemap because no products were loaded');
} else {
  const sitemapPaths = seo.INDEX_ENGLISH
    ? [...thaiSitemapPaths, ...englishReadyPaths]
    : thaiSitemapPaths;
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapPaths.map((route) => `  <url><loc>${esc(seo.absoluteUrl(route))}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), xml);
  console.log(`[seo] sitemap: ${sitemapPaths.length} URLs (${products.length} products)`);
  console.log(
    seo.INDEX_ENGLISH
      ? `[seo] english index: ${englishReadyPaths.length} public English URLs are in sitemap.xml`
      : `[seo] english index held: ${englishReadyPaths.length} public English URLs are prerendered with noindex and are not in sitemap.xml`,
  );
  if (untranslatedProducts.length) {
    console.log(`[seo] products without English copy stay noindex: ${untranslatedProducts.join(', ')}`);
  }
}
