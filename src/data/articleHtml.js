import { localizePath } from '../i18n/locale';

export function youtubeVideoId(value) {
  const raw = String(value || '').trim();
  if (/^[\w-]{11}$/.test(raw)) return raw;

  try {
    const url = new URL(raw);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0] || '';
      return /^[\w-]{11}$/.test(id) ? id : '';
    }
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const fromQuery = url.searchParams.get('v') || '';
      if (/^[\w-]{11}$/.test(fromQuery)) return fromQuery;
      const parts = url.pathname.split('/').filter(Boolean);
      const marker = parts.findIndex((part) => part === 'embed' || part === 'shorts');
      const id = marker >= 0 ? parts[marker + 1] || '' : '';
      return /^[\w-]{11}$/.test(id) ? id : '';
    }
  } catch {
    return '';
  }

  return '';
}

function formatPublishedDate(isoDate, locale = 'th') {
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'th-TH', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderParts(parts, locale) {
  return parts
    .map((part) => {
      if (typeof part === 'string') return esc(part);
      if (!part.href) return esc(part.text);
      const external = /^https?:\/\//i.test(part.href);
      const href = external ? part.href : localizePath(part.href, locale);
      const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${esc(href)}"${attrs}>${esc(part.text)}</a>`;
    })
    .join('');
}

function renderBlock(block, locale) {
  if (block.type === 'h2') return `<h2>${esc(block.text)}</h2>`;
  if (block.type === 'h3') return `<h3>${esc(block.text)}</h3>`;
  if (block.type === 'p') {
    const inner = block.parts ? renderParts(block.parts, locale) : esc(block.text);
    return `<p>${inner}</p>`;
  }
  if (block.type === 'figure') {
    const loading = block.eager ? 'eager' : 'lazy';
    return `<figure><img src="${esc(block.src)}" alt="${esc(block.alt)}" width="1024" height="1024" loading="${loading}" decoding="async"><figcaption>${esc(block.caption)}</figcaption></figure>`;
  }
  if (block.type === 'youtube') return renderYoutube(block, locale);
  if (block.type === 'video' && block.src) {
    return renderVideo(block.src, block.caption, {
      poster: block.poster,
      posterAlt: block.posterAlt,
      title: block.title,
      description: block.description,
      locale,
    });
  }
  return '';
}

function renderVideo(src, caption, extras = {}) {
  const poster = extras.poster
    ? `<img src="${esc(extras.poster)}" alt="${esc(extras.posterAlt || '')}" width="720" height="1280">`
    : '';
  const playLabel = extras.locale === 'en' ? 'Play video' : 'เล่นวิดีโอ';
  const label = extras.title ? `${playLabel}: ${extras.title}` : playLabel;
  const titleHtml = extras.title
    ? `<p class="longform-article__video-title">${esc(extras.title)}</p>`
    : '';
  const descriptionHtml = extras.description
    ? `<p class="longform-article__video-description">${esc(extras.description)}</p>`
    : '';
  const captionHtml = caption
    ? `<figcaption class="longform-article__video-caption">${esc(caption)}</figcaption>`
    : '';
  return `<figure class="longform-article__video"><a href="${esc(src)}">${poster}${esc(label)}</a>${titleHtml}${descriptionHtml}${captionHtml}</figure>`;
}

function renderYoutube(block, locale = 'th') {
  const id = youtubeVideoId(block.videoId || block.url);
  if (!id) return '';
  const title = block.title || (locale === 'en' ? 'YouTube video' : 'วิดีโอบน YouTube');
  const captionHtml = block.caption
    ? `<figcaption class="longform-article__video-caption">${esc(block.caption)}</figcaption>`
    : '';
  return `<figure class="longform-article__video longform-article__video--youtube"><a href="https://www.youtube.com/watch?v=${esc(id)}">${esc(title)}</a>${captionHtml}</figure>`;
}

/** Shared by React's matching component and the HTML pre-render. */
export function renderArticleHtml({
  title,
  blocks,
  className,
  videoSrc,
  videoCaption,
  videoPoster,
  videoPosterAlt,
  videoTitle,
  videoDescription,
  publishedAt,
  locale = 'th',
}) {
  const parts = [];
  let placed = false;
  blocks.forEach((block) => {
    parts.push(renderBlock(block, locale));
    if (!placed && videoSrc && block.type === 'p') {
      parts.push(renderVideo(videoSrc, videoCaption, {
        poster: videoPoster,
        posterAlt: videoPosterAlt,
        title: videoTitle,
        description: videoDescription,
        locale,
      }));
      placed = true;
    }
  });
  const dateHtml = publishedAt
    ? `<time class="longform-article__date" datetime="${esc(publishedAt)}">${esc(formatPublishedDate(publishedAt, locale))}</time>`
    : '';
  return `<article class="${esc(className)}"><h1>${esc(title)}</h1>${dateHtml}${parts.join('')}</article>`;
}

function inlineHtml(value, locale) {
  if (typeof value === 'string') return esc(value);
  if (Array.isArray(value)) return renderParts(value, locale);
  return '';
}

function paragraphHtml(list, locale) {
  return (list || []).map((item) => `<p>${inlineHtml(item, locale)}</p>`).join('');
}

function editorialFigure(media) {
  if (!media?.src) return '';
  const caption = media.caption
    ? `<figcaption>${esc(media.caption)}</figcaption>`
    : '';
  return `<figure><img src="${esc(media.src)}" alt="${esc(media.alt || '')}" width="1024" height="768" loading="lazy" decoding="async">${caption}</figure>`;
}

function renderProductHighlight(highlight, locale) {
  const items = (highlight.items || []).filter((item) => item?.href && item?.name).map((item) => {
    const image = item.image
      ? `<div class="article-product-highlight__media"><img src="${esc(item.image)}" alt="${esc(item.alt || '')}" width="1024" height="1024"></div>`
      : '';
    if (item.body) {
      const body = esc(item.body).replace(/\n/g, '<br>');
      return `<li class="article-product-highlight__item">${image}<div><h3>${esc(item.name)}</h3><p class="article-product-highlight__body">${body}</p><a href="${esc(localizePath(item.href, locale))}">${esc(highlight.cta || '')}</a></div></li>`;
    }
    const points = (item.points || []).map((point) => `<li>${esc(point)}</li>`).join('');
    const roleText = Array.isArray(item.role) ? item.role : (item.role ? [item.role] : []);
    const role = roleText.length
      ? `<h4>${esc(highlight.functionLabel || '')}</h4>${roleText.map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}`
      : '';
    const list = points
      ? `<h4>${esc(highlight.pointsLabel || '')}</h4><ul>${points}</ul>`
      : '';
    const materials = (item.materials || []).map((material) => `<li>${esc(material)}</li>`).join('');
    const materialsHtml = materials
      ? `<h4>${esc(highlight.materialsLabel || '')}</h4><ul>${materials}</ul>`
      : '';
    const volume = item.volume
      ? `<h4>${esc(highlight.volumeLabel || '')}</h4><p>${esc(item.volume)}</p>`
      : '';
    const benefit = item.benefit
      ? `<h4>${esc(highlight.benefitLabel || '')}</h4><p>${esc(item.benefit)}</p>`
      : '';
    return `<li class="article-product-highlight__item">${image}<div><h3>${esc(item.name)}</h3>${role}${list}${materialsHtml}${volume}${benefit}<a href="${esc(localizePath(item.href, locale))}">${esc(highlight.cta || '')}</a></div></li>`;
  }).join('');
  return `<section class="article-product-highlight" id="${esc(highlight.id || 'products')}" data-component="ArticleProductHighlight"><h2>${esc(highlight.title || '')}</h2>${highlight.intro ? `<p>${esc(highlight.intro)}</p>` : ''}<ol>${items}</ol></section>`;
}

function editorialSplit(copy, media, align, layout) {
  const figure = editorialFigure(media);
  if (!figure) return copy;
  const flip = align === 'start' ? ' editorial-article__split--flip' : '';
  const kit = layout === 'kit' ? ' editorial-article__split--kit' : '';
  return `<div class="editorial-article__split${flip}${kit}"><div class="editorial-article__copy">${copy}</div>${figure}</div>`;
}

/** Plain HTML for the reusable editorial article. Empty image slots are omitted. */
export function renderEditorialHtml({
  title,
  category,
  cover,
  coverAlt,
  editorial,
  locale = 'th',
  homeLabel,
  journalLabel,
  productsTitle = '',
  productNote = '',
  productLinks = [],
  relatedTitle = '',
  relatedLinks = [],
}) {
  if (!editorial) return '';
  const home = localizePath('/', locale);
  const journal = localizePath('/articles', locale);
  const reviewId = editorial.reviews?.id || 'video-reviews';
  const reviewTitle = editorial.reviews?.title || '';
  const toc = (Array.isArray(editorial.tocItems) && editorial.tocItems.length
    ? editorial.tocItems.map((item) => [item.id, item.label])
    : [
        ...(editorial.sections || []).map((section) => [section.id, section.toc || section.title]),
        ...((editorial.reviews?.clips || []).some((clip) => clip?.src) && reviewTitle ? [[reviewId, reviewTitle]] : []),
        editorial.tips ? [editorial.tips.id, editorial.tips.title] : [],
      ]
  ).filter((item) => item.length === 2 && item[0] && item[1]);
  const sections = (editorial.sections || []).map((section) => {
    const heading = `<h2>${esc(section.title)}</h2>`;
    if (section.compare) {
      const compare = section.compare;
      if (!compare.src) return `<section id="${esc(section.id)}">${heading}</section>`;
      const marks = (compare.marks || []).map((mark) => (
        `<p class="editorial-article__result-mark" style="top:${Number(mark.at)}%">${esc(mark.label)}</p>`
      )).join('');
      const figure = `<figure class="editorial-article__result"><div class="editorial-article__result-marks" aria-hidden="true">${marks}</div><img src="${esc(compare.src)}" alt="${esc(compare.alt || '')}" width="${Number(compare.width) || 522}" height="${Number(compare.height) || 641}" loading="lazy" decoding="async"></figure>`;
      return `<section id="${esc(section.id)}">${heading}${figure}</section>`;
    }
    if (section.steps) {
      const note = section.note ? `<p>${esc(section.note)}</p>` : '';
      const steps = section.steps.map((step) => {
        const body = `<h3>${esc(step.title)}</h3>${paragraphHtml(step.paragraphs, locale)}`;
        if (step.layout === 'before-after') {
          const frames = (step.pair || []).map((item) => {
            const figure = editorialFigure(item);
            const label = item.label ? `<p class="editorial-article__compare-label">${esc(item.label)}</p>` : '';
            return `<div>${figure}${label}</div>`;
          }).join('');
          return `<div class="editorial-article__substep">${body}<div class="editorial-article__compare">${frames}</div></div>`;
        }
        if (step.pair) {
          const figures = step.pair.map((item) => editorialFigure(item)).filter(Boolean);
          const pair = figures.length > 1 ? `<div>${figures.join('')}</div>` : figures.join('');
          return `<div>${body}${pair}</div>`;
        }
        return editorialSplit(body, step.media, step.align);
      }).join('');
      return `<section id="${esc(section.id)}">${heading}${note}${steps}</section>`;
    }
    if (section.items) {
      const list = `<ul>${section.items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;
      return `<section id="${esc(section.id)}">${editorialSplit(`${heading}${list}`, section.media, section.align, 'kit')}</section>`;
    }
    const intro = paragraphHtml(section.paragraphs, locale);
    const source = section.source ? `<p>${inlineHtml(section.source, locale)}</p>` : '';
    const groups = (section.groups || []).map((group) => {
      const body = `<h3>${esc(group.title)}</h3>${paragraphHtml(group.paragraphs, locale)}`;
      const wide = editorialFigure(group.wide);
      const after = group.after
        ? editorialSplit(`<div>${paragraphHtml(group.after, locale)}</div>`, group.afterMedia, group.afterAlign)
        : '';
      return `${editorialSplit(body, group.media, group.align)}${wide}${after}`;
    }).join('');
    const paired = groups
      ? `${heading}${intro}${groups}`
      : editorialSplit(`${heading}${intro}${source}`, section.media, section.align);
    return `<section id="${esc(section.id)}">${paired}</section>`;
  }).join('');
  const reviewClips = (editorial.reviews?.clips || []).filter((clip) => clip?.src);
  const reviews = reviewClips.length
    ? `<section id="${esc(editorial.reviews.id || 'video-reviews')}"><h2>${esc(editorial.reviews.title || '')}</h2>${reviewClips.map((clip) => {
        const poster = clip.poster
          ? `<img src="${esc(clip.poster)}" alt="${esc(clip.posterAlt || clip.title || '')}" width="1080" height="1920">`
          : '';
        const heading = clip.title ? `<h3>${esc(clip.title)}</h3>` : '';
        const description = clip.description ? `<p>${esc(clip.description)}</p>` : '';
        return `<figure>${poster}${heading}${description}</figure>`;
      }).join('')}</section>`
    : '';
  const tips = editorial.tips
    ? `<section id="${esc(editorial.tips.id)}"><h2>${esc(editorial.tips.title)}</h2>${(editorial.tips.items || []).map((item) => `<h3>${esc(item.title)}</h3>${paragraphHtml(item.paragraphs, locale)}`).join('')}</section>`
    : '';
  const products = (productLinks || []).filter((item) => item?.href && item?.label);
  const highlight = editorial.productHighlight;
  const productHtml = highlight?.items?.length
    ? renderProductHighlight(highlight, locale)
    : products.length
    ? `<section aria-labelledby="editorial-products"><h2 id="editorial-products">${esc(productsTitle)}</h2>${productNote ? `<p>${esc(productNote)}</p>` : ''}<ul>${products.map((item) => `<li><a href="${esc(item.href)}">${item.image ? `<img src="${esc(item.image)}" alt="${esc(item.label)}" width="72" height="72">` : ''}<h3>${esc(item.label)}</h3>${item.note ? `<p>${esc(item.note)}</p>` : ''}</a></li>`).join('')}</ul></section>`
    : '';
  const related = (relatedLinks || []).filter((item) => item?.href && item?.label);
  const relatedHtml = related.length
    ? `<section aria-labelledby="editorial-related"><h2 id="editorial-related">${esc(relatedTitle)}</h2><ul>${related.map((item) => `<li><a href="${esc(item.href)}">${item.image ? `<img src="${esc(item.image)}" alt="" width="72" height="72">` : ''}${item.category ? `<p>${esc(item.category)}</p>` : ''}<h3>${esc(item.label)}</h3>${item.readMore ? `<p>${esc(item.readMore)}</p>` : ''}</a></li>`).join('')}</ul></section>`
    : '';
  const hero = editorial.hero?.hidden ? null : (editorial.hero?.src ? editorial.hero : null);
  const heroSrc = hero?.src || (editorial.hero ? '' : cover);
  const heroAlt = hero?.alt || coverAlt || '';
  const coverHtml = heroSrc
    ? `<figure><img src="${esc(heroSrc)}" alt="${esc(heroAlt)}" width="${Number(hero?.width) || 1600}" height="${Number(hero?.height) || 900}"></figure>`
    : '';
  return [
    `<nav aria-label="breadcrumb"><a href="${esc(home)}">${esc(homeLabel)}</a> / <a href="${esc(journal)}">${esc(journalLabel)}</a> / <span>${esc(title)}</span></nav>`,
    category ? `<p>${esc(category)}</p>` : '',
    `<h1>${esc(title)}</h1>`,
    editorial.dek ? `<p>${esc(editorial.dek)}</p>` : '',
    coverHtml,
    editorial.lede ? `<p>${esc(editorial.lede)}</p>` : '',
    toc.length
      ? `<nav aria-label="${esc(editorial.tocLabel)}">${editorial.hideTocLabel ? '' : `<p>${esc(editorial.tocLabel)}</p>`}<ol>${toc.map(([id, label]) => `<li><a href="#${esc(id)}">${esc(label)}</a></li>`).join('')}</ol></nav>`
      : '',
    sections,
    reviews,
    tips,
    productHtml,
    relatedHtml,
  ].join('');
}
