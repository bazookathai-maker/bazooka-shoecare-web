import { getCatalogPrimaryImage } from './catalogPrimaryImages';
import { careGuides, getTopicRelatedGuides } from './careGuides';
import { faqItems } from './faqPage';
import { findProductBySlug } from './products';
import { getProductDetailBySlug } from './productDetails';

export const hubRoutes = {
  article: (slug, faqId) =>
    faqId ? `/articles/${slug}?faq=${faqId}` : `/articles/${slug}`,
  faq: (id) => `/faq#faq-${id}`,
  product: (slug) => `/products/${slug}`,
};

/**
 * Real shop URLs for products named in an article.
 * Labels match the article text. No prices or stock are stored here.
 */
const STORE_PRODUCT_LINKS = {
  130: { href: '/products/130', label: 'แปรงทำความสะอาดหนังกลับ 2 in 1' },
  128: { href: '/products/128', label: 'สเปรย์กันน้ำรองเท้า' },
  145: { href: '/products/145', label: 'ชุดสเปรย์กันน้ำรองเท้าและแปรงหนังกลับ' },
  126: { href: '/products/126', label: 'โฟมทำความสะอาดรองเท้า' },
  68: { href: '/products/68', label: 'ชุดโฟมทำความสะอาดรองเท้า' },
  134: { href: '/products/134', label: 'สเปรย์ดับกลิ่นรองเท้า' },
  140: { href: '/products/140', label: 'ชุดโฟมแพ็กคู่' },
  143: { href: '/products/143', label: 'สเปรย์กันน้ำรองเท้าแพ็กคู่' },
};

const articleRelations = {
  'suede-clean': {
    faqs: ['suede-cleaning', 'protector-benefits', 'water-needed'],
    articles: ['protect-refresh', 'white-canvas'],
    products: ['130', '128', '145'],
  },
  'white-canvas': {
    faqs: ['water-needed'],
    articles: ['shoe-cleaner', 'lazy-sneaker-care', 'protect-refresh'],
    products: ['126', '68'],
  },
  'shoe-cleaner': {
    faqs: ['water-needed'],
    articles: ['white-canvas', 'suede-clean', 'lazy-sneaker-care'],
    products: ['126', '68', '140'],
  },
  'protect-refresh': {
    faqs: ['protector-benefits'],
    articles: ['suede-clean', 'white-canvas'],
    products: ['128', '143', '145'],
  },
  'shoe-deodorize': {
    faqs: [],
    articles: ['shoe-cleaner', 'white-canvas'],
    products: ['134'],
  },
  'running-shoe-clean': {
    faqs: [],
    articles: ['white-canvas', 'shoe-deodorize', 'protect-refresh'],
    products: ['126', '68', '134'],
  },
  'on-cloud-clean': {
    faqs: [],
    articles: ['running-shoe-clean', 'shoe-deodorize'],
    products: ['126', '68', '128'],
  },
  'studs-clean': {
    faqs: [],
    articles: ['shoe-deodorize', 'running-shoe-clean'],
    products: ['134'],
  },
  'lazy-sneaker-care': {
    faqs: ['water-needed', 'shoe-types'],
    articles: ['white-canvas', 'shoe-cleaner', 'shoe-deodorize'],
    products: ['126', '68'],
  },
  'crocs-wash': {
    faqs: [],
    articles: ['white-canvas', 'suede-clean'],
    products: [],
  },
};

const faqRelations = {
  'shoe-types': ['white-canvas'],
  'water-needed': ['suede-clean'],
  'protector-benefits': ['protect-refresh'],
  'protector-frequency': ['protect-refresh'],
  'deodorizer-effect': [
    'white-canvas',
    'suede-clean',
    'running-shoe-clean',
    'on-cloud-clean',
    'studs-clean',
  ],
  'sport-shoe-wash': [
    'running-shoe-clean',
    'on-cloud-clean',
    'studs-clean',
  ],
  'suede-cleaning': ['shoe-deodorize'],
};

const productRelations = {
  'bazooka-spray-twin-pack': ['protect-refresh', 'suede-clean'],
  'bazooka-spray': ['protect-refresh', 'on-cloud-clean'],
  'bazooka-cleaner-cloth-brush': ['suede-clean', 'white-canvas', 'lazy-sneaker-care'],
  'suede-brush-2in1': ['suede-clean'],
  'refresh-spray-portable': ['shoe-deodorize'],
  'refresh-spray-2plus1': ['shoe-deodorize'],
  'set-complete-bazooka': ['lazy-sneaker-care', 'white-canvas'],
  'promo-pair-bundle': ['suede-clean'],
  'spray-cleaner-pro2': ['white-canvas', 'protect-refresh'],
};

const reviewRelations = {
  'review-t': {
    slug: 'bazooka-spray-twin-pack',
    label: 'BAZOOKA สเปรย์ x 2',
  },
  snoozerjoule: {
    slug: 'bazooka-cleaner-cloth-brush',
    label: 'BAZOOKA คลีนเนอร์',
  },
  nattakornprommanop: {
    slug: 'spray-cleaner-pro2',
    label: 'BAZOOKA สเปรย์ x 2 + BAZOOKA คลีนเนอร์',
  },
  'kod-or': {
    slug: 'set-complete-bazooka',
    label: 'ชุดครบเซ็ต BAZOOKA',
  },
  'user-review': {
    slug: 'set-complete-bazooka',
    label: 'ชุดครบเซ็ต BAZOOKA',
  },
  'user-review-protector': {
    slug: 'bazooka-spray-twin-pack',
    label: 'BAZOOKA สเปรย์ x 2',
  },
};

function formatProductName(name) {
  return name.replace(/\n/g, ' ').trim();
}

function getArticleSlug(id) {
  const guide = careGuides.find((item) => item.id === id);
  return guide?.slug ?? id;
}

function getArticleTitle(id) {
  const guide = careGuides.find((item) => item.id === id);
  return guide ? guide.title.replace(/\n/g, ' ') : id;
}

function getFaqQuestion(id) {
  return faqItems.find((item) => item.id === id)?.question ?? id;
}

function getProductLabel(slug) {
  const product = findProductBySlug(slug);
  return product ? formatProductName(product.name) : slug;
}

function toHubLink(type, id, label) {
  if (type === 'article') {
    return { href: hubRoutes.article(getArticleSlug(id)), label };
  }
  if (type === 'faq') {
    return { href: hubRoutes.faq(id), label };
  }
  if (type === 'product') {
    return STORE_PRODUCT_LINKS[id] ?? { href: hubRoutes.product(id), label };
  }
  return { href: '#', label };
}

/** Shop links for an article. Images come from the product page's primary image. */
export function getArticleStoreProducts(articleId) {
  const ids = articleRelations[articleId]?.products ?? [];
  return ids
    .map((id) => {
      const link = STORE_PRODUCT_LINKS[id];
      if (!link) return null;
      const image = getCatalogPrimaryImage(id);
      return image ? { ...link, image } : { ...link };
    })
    .filter(Boolean);
}

function mapIds(type, ids, labelFn) {
  return ids.map((id) => toHubLink(type, id, labelFn(id)));
}

function isProductLinkable(slug) {
  return Boolean(getProductDetailBySlug(slug));
}

export function getArticleRelatedContent(articleId) {
  const relations = articleRelations[articleId];
  if (!relations) {
    return { faqs: [], articles: [], products: [] };
  }

  return {
    faqs: mapIds('faq', relations.faqs, getFaqQuestion),
    articles: mapIds('article', relations.articles, getArticleTitle),
    products: relations.products.flatMap((id) => {
      if (STORE_PRODUCT_LINKS[id]) return [STORE_PRODUCT_LINKS[id]];
      if (!isProductLinkable(id)) return [];
      return [toHubLink('product', id, getProductLabel(id))];
    }),
  };
}

export function getFaqRelatedArticles(faqId) {
  const articleIds = faqRelations[faqId] ?? [];
  return articleIds.map((id) => ({
    href: hubRoutes.article(getArticleSlug(id), faqId),
    label: getArticleTitle(id),
  }));
}

/** Two or three articles chosen by the guide's next question. Never the current page. */
export function getIntentRelatedArticles(slug) {
  const current = getCareGuide(slug);
  const ids = articleRelations[current?.id]?.articles ?? [];
  const seen = new Set();

  return ids.flatMap((id) => {
    const guide = getCareGuide(id);
    if (!guide || guide.slug === current?.slug || seen.has(guide.slug)) return [];
    seen.add(guide.slug);
    return [
      {
        href: hubRoutes.article(guide.slug),
        label: guide.title.replace(/\s+/g, ' ').trim(),
      },
    ];
  }).slice(0, 3);
}

function getCareGuide(id) {
  return careGuides.find((item) => item.id === id || item.slug === id) ?? null;
}

export function getTopicRelatedArticles(slug, faqId) {
  let related = getTopicRelatedGuides(slug);

  if (faqId && faqRelations[faqId]) {
    const allowedIds = new Set(faqRelations[faqId]);
    related = related.filter((guide) => allowedIds.has(guide.id));
  }

  return related.map((guide) => ({
    href: hubRoutes.article(guide.slug, faqId),
    label: guide.title.replace(/\n/g, ' '),
  }));
}

export function getProductRelatedArticles(slug) {
  const articleIds = productRelations[slug] ?? [];
  return mapIds('article', articleIds, getArticleTitle);
}

export function getReviewRelatedProduct(reviewId) {
  const relation = reviewRelations[reviewId];
  if (!relation || !isProductLinkable(relation.slug)) return null;

  return {
    href: hubRoutes.product(relation.slug),
    label: relation.label ?? getProductLabel(relation.slug),
  };
}
