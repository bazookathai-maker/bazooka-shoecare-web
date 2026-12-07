import { Fragment, useEffect, useRef, useState } from 'react';
import ArticleProductHighlight from './ArticleProductHighlight';
import LocaleLink from './LocaleLink';
import { getIntentRelatedArticles, getArticleStoreProducts } from '../data/knowledgeHub';
import { getCareGuideBySlug } from '../data/careGuides';
import { useLocale } from '../i18n/LocaleContext';
import { displayHubLabel, localizeGuide } from '../i18n/localizeGuide';
import './EditorialArticle.css';

function RichText({ value }) {
  if (typeof value === 'string') return value;
  if (!Array.isArray(value)) return null;
  return value.map((part, index) => {
    if (typeof part === 'string') return <span key={index}>{part}</span>;
    if (!part?.href) return <span key={index}>{part?.text}</span>;
    if (/^https?:\/\//i.test(part.href)) {
      return (
        <a key={index} href={part.href} target="_blank" rel="noopener noreferrer">
          {part.text}
        </a>
      );
    }
    return (
      <LocaleLink key={index} to={part.href}>
        {part.text}
      </LocaleLink>
    );
  });
}

function Paragraphs({ items }) {
  return (items || []).map((item, index) => (
    <p key={index}>
      <RichText value={item} />
    </p>
  ));
}

function isLocalPreviewHost() {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1' || host === '::1';
}

function Figure({ media, wide = false }) {
  if (!media?.src) return null;
  return (
    <figure className={`editorial-article__slot editorial-article__figure${wide ? ' editorial-article__figure--wide' : ''}`}>
      <img
        src={media.src}
        alt={media.alt || ''}
        width="1024"
        height="768"
        loading="lazy"
        decoding="async"
        style={media.position ? { objectPosition: media.position } : undefined}
      />
      {media.caption ? <figcaption>{media.caption}</figcaption> : null}
    </figure>
  );
}

function Placeholder({ media, label, wide = false }) {
  const text = media?.alt || '';
  return (
    <div
      className={`editorial-article__slot editorial-article__placeholder${wide ? ' editorial-article__placeholder--wide' : ''}`}
      role="img"
      aria-label={text ? `${label}. ${text}` : label}
    >
      <div>
        <strong>{label}</strong>
        {text ? <p>{text}</p> : null}
      </div>
    </div>
  );
}

function Media({ media, wide = false, showPlaceholder, placeholderLabel }) {
  if (media?.src) return <Figure media={media} wide={wide} />;
  if (!showPlaceholder || !media) return null;
  return <Placeholder media={media} label={placeholderLabel} wide={wide} />;
}

function visibleReviewClips(reviews) {
  return (reviews?.clips || []).filter((clip) => clip?.src);
}

function ReviewClip({ clip, active, onPlay, playLabel }) {
  const videoRef = useRef(null);
  const label = clip.title ? `${playLabel}: ${clip.title}` : playLabel;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || active) return undefined;
    video.pause();
    return undefined;
  }, [active]);

  function play() {
    const video = videoRef.current;
    if (!video) return;
    if (!video.getAttribute('src')) video.src = clip.src;
    onPlay(clip.id);
    const pending = video.play();
    if (pending?.catch) pending.catch(() => {});
  }

  return (
    <figure className="editorial-article__review">
      <div className="editorial-article__review-frame">
        {clip.poster ? (
          <img src={clip.poster} alt={clip.posterAlt || ''} width="1080" height="1920" />
        ) : null}
        <video
          ref={videoRef}
          className={active ? 'is-active' : ''}
          controls={active}
          playsInline
          preload="none"
        />
        {active ? null : (
          <button type="button" className="editorial-article__review-play" onClick={play} aria-label={label}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5-11-6.5z" fill="currentColor" />
            </svg>
          </button>
        )}
      </div>
      {clip.title ? <h3>{clip.title}</h3> : null}
      {clip.description ? <p>{clip.description}</p> : null}
    </figure>
  );
}

function ReviewVideos({ reviews, playLabel }) {
  const clips = visibleReviewClips(reviews);
  const [activeId, setActiveId] = useState(null);
  if (!clips.length) return null;
  return (
    <section id={reviews.id || 'video-reviews'} className="editorial-article__reviews" aria-labelledby="editorial-reviews">
      {reviews.title ? <h2 id="editorial-reviews">{reviews.title}</h2> : null}
      <div className="editorial-article__reviews-track">
        {clips.map((clip) => (
          <ReviewClip
            key={clip.id}
            clip={clip}
            active={activeId === clip.id}
            onPlay={setActiveId}
            playLabel={playLabel}
          />
        ))}
      </div>
    </section>
  );
}

function visibleMedia(media, showPlaceholder) {
  return Boolean(media?.src) || (showPlaceholder && media);
}

function MediaPair({ items, showPlaceholder, placeholderLabel }) {
  const visible = (items || []).filter((item) => visibleMedia(item, showPlaceholder));
  if (!visible.length) return null;
  if (visible.length === 1) {
    return <Media media={visible[0]} showPlaceholder={showPlaceholder} placeholderLabel={placeholderLabel} />;
  }
  return (
    <div className="editorial-article__pair">
      {visible.map((item, index) => (
        <Media key={item.src || item.alt || index} media={item} showPlaceholder={showPlaceholder} placeholderLabel={placeholderLabel} />
      ))}
    </div>
  );
}

function Compare({ compare }) {
  if (!compare?.src) return null;
  const marks = Array.isArray(compare.marks) ? compare.marks : [];
  return (
    <figure className="editorial-article__result">
      <div className="editorial-article__result-marks" aria-hidden="true">
        {marks.map((mark) => (
          <p
            key={mark.label}
            className="editorial-article__result-mark"
            style={{ top: `${mark.at}%` }}
          >
            {mark.label}
          </p>
        ))}
      </div>
      <img
        src={compare.src}
        alt={compare.alt || ''}
        width={compare.width || 522}
        height={compare.height || 641}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}

function Split({ align, layout, children, media, showPlaceholder, placeholderLabel }) {
  const visible = Boolean(media?.src) || (showPlaceholder && media);
  if (!visible) return <div className="editorial-article__copy">{children}</div>;
  const flip = align === 'start';
  const kit = layout === 'kit';
  const classes = [
    'editorial-article__split',
    flip ? 'editorial-article__split--flip' : '',
    kit ? 'editorial-article__split--kit' : '',
  ].filter(Boolean).join(' ');
  return (
    <div className={classes}>
      <div className="editorial-article__copy">{children}</div>
      <Media media={media} showPlaceholder={showPlaceholder} placeholderLabel={placeholderLabel} />
    </div>
  );
}

export default function EditorialArticle({ article }) {
  const { locale, t } = useLocale();
  const editorial = article?.editorial;
  if (!editorial) return null;

  const products = getArticleStoreProducts(article.id);
  const related = getIntentRelatedArticles(article.slug).map((item) => {
    const slug = String(item.href).split('/').filter(Boolean).pop();
    const guide = localizeGuide(getCareGuideBySlug(slug), locale);
    return {
      href: item.href,
      title: displayHubLabel(item, locale, t),
      category: guide?.category || '',
      image: guide?.cover || '',
    };
  });
  const reviewClips = (editorial.reviews?.clips || []).filter((clip) => clip?.src);
  const toc = Array.isArray(editorial.tocItems) && editorial.tocItems.length
    ? editorial.tocItems.filter((item) => item?.id && item?.label)
    : [
        ...editorial.sections.map((section) => ({ id: section.id, label: section.toc || section.title })),
        ...(reviewClips.length && editorial.reviews?.title
          ? [{ id: editorial.reviews.id || 'video-reviews', label: editorial.reviews.title }]
          : []),
        { id: editorial.tips.id, label: editorial.tips.title },
      ];
  const showPlaceholder = isLocalPreviewHost();
  const placeholderLabel = locale === 'en' ? 'Image still needed' : 'ต้องเตรียมภาพเพิ่ม';
  const playLabel = locale === 'en' ? 'Play video' : 'เล่นวิดีโอ';
  const mediaProps = { showPlaceholder, placeholderLabel };

  return (
    <article className="editorial-article">
      <nav className="editorial-article__crumb" aria-label={locale === 'en' ? 'Breadcrumb' : 'เส้นทาง'}>
        <LocaleLink to="/">{locale === 'en' ? 'Home' : 'หน้าแรก'}</LocaleLink>
        <span aria-hidden="true">/</span>
        <LocaleLink to="/articles">{locale === 'en' ? 'Journal' : 'บทความ'}</LocaleLink>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{article.title}</span>
      </nav>
      {article.category ? <p className="editorial-article__kicker">{article.category}</p> : null}
      <h1>{article.title}</h1>
      {editorial.dek ? <p className="editorial-article__dek">{editorial.dek}</p> : null}
      {(() => {
        const hero = editorial.hero?.hidden
          ? null
          : editorial.hero?.src
            ? editorial.hero
            : article.cover
              ? { src: article.cover, alt: article.coverAlt || '', fit: 'cover' }
              : null;
        if (!hero) return null;
        const natural = hero.fit === 'natural';
        return (
          <figure className={`editorial-article__cover${natural ? ' editorial-article__cover--natural' : ''}`}>
            <img
              src={hero.src}
              alt={hero.alt || ''}
              width={hero.width || 1600}
              height={hero.height || 900}
              style={!natural && hero.position ? { objectPosition: hero.position } : undefined}
            />
          </figure>
        );
      })()}
      {editorial.lede ? <p className="editorial-article__lede">{editorial.lede}</p> : null}
      <nav
        className={`editorial-article__toc${editorial.hideTocLabel ? ' editorial-article__toc--plain' : ''}`}
        aria-label={editorial.tocLabel}
      >
        {editorial.hideTocLabel ? null : <p>{editorial.tocLabel}</p>}
        <ol>
          {toc.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="editorial-article__steps">
        {editorial.sections.map((section) => (
          <section key={section.id} id={section.id} className="editorial-article__step">
            {section.compare ? (
              <>
                <h2>{section.title}</h2>
                <Compare compare={section.compare} />
              </>
            ) : section.steps ? (
              <>
                <h2>{section.title}</h2>
                {section.note ? <p>{section.note}</p> : null}
                {section.steps.map((step) => (
                  <div key={step.title} className="editorial-article__substep">
                    {step.layout === 'before-after' ? (
                      <>
                        <h3>{step.title}</h3>
                        <Paragraphs items={step.paragraphs} />
                        <div className="editorial-article__compare">
                          {(step.pair || []).map((item) => (
                            <div key={item.label || item.alt}>
                              <Media media={item} {...mediaProps} />
                              {item.label ? <p className="editorial-article__compare-label">{item.label}</p> : null}
                            </div>
                          ))}
                        </div>
                      </>
                    ) : step.pair ? (
                      <>
                        <h3>{step.title}</h3>
                        <Paragraphs items={step.paragraphs} />
                        <MediaPair items={step.pair} {...mediaProps} />
                      </>
                    ) : (
                      <Split align={step.align} media={step.media} {...mediaProps}>
                        <h3>{step.title}</h3>
                        <Paragraphs items={step.paragraphs} />
                      </Split>
                    )}
                  </div>
                ))}
              </>
            ) : section.items ? (
              <Split align={section.align} layout="kit" media={section.media} {...mediaProps}>
                <h2>{section.title}</h2>
                <ul className="editorial-article__kit">
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </Split>
            ) : section.groups ? (
              <>
                <h2>{section.title}</h2>
                <Paragraphs items={section.paragraphs} />
                {section.groups.map((group) => (
                  <div key={group.title}>
                    <Split align={group.align} media={group.media} {...mediaProps}>
                      <h3>{group.title}</h3>
                      <Paragraphs items={group.paragraphs} />
                    </Split>
                    <Media media={group.wide} wide {...mediaProps} />
                    {group.after ? (
                      <Split align={group.afterAlign} media={group.afterMedia} {...mediaProps}>
                        <Paragraphs items={group.after} />
                      </Split>
                    ) : null}
                  </div>
                ))}
              </>
            ) : (
              <Split align={section.align} media={section.media} {...mediaProps}>
                <h2>{section.title}</h2>
                <Paragraphs items={section.paragraphs} />
                {section.source ? (
                  <p>
                    <RichText value={section.source} />
                  </p>
                ) : null}
              </Split>
            )}
          </section>
        ))}

        <ReviewVideos reviews={editorial.reviews} playLabel={playLabel} />

        <section id={editorial.tips.id} className="editorial-article__tips">
          <h2>{editorial.tips.title}</h2>
          {editorial.tips.items.map((item) => (
            <Fragment key={item.title}>
              <h3>{item.title}</h3>
              <Paragraphs items={item.paragraphs} />
            </Fragment>
          ))}
        </section>
      </div>

      {editorial.productHighlight ? (
        <ArticleProductHighlight highlight={editorial.productHighlight} />
      ) : products.length ? (
        <section className="editorial-article__related" aria-labelledby="editorial-products">
          <h2 id="editorial-products">{t.journal.relatedProducts}</h2>
          {editorial.productNote ? <p className="editorial-article__note">{editorial.productNote}</p> : null}
          <ul>
            {products.map((item, index) => (
              <li key={item.href}>
                <LocaleLink to={item.href}>
                  {item.image ? (
                    <span className="editorial-article__media">
                      <img src={item.image} alt={displayHubLabel(item, locale, t)} />
                    </span>
                  ) : null}
                  <h3>{displayHubLabel(item, locale, t)}</h3>
                  {editorial.productNotes?.[index] ? <p>{editorial.productNotes[index]}</p> : null}
                </LocaleLink>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {related.length ? (
        <section className="editorial-article__related" aria-labelledby="editorial-related">
          <h2 id="editorial-related">{t.journal.relatedArticles}</h2>
          <ul>
            {related.map((item) => (
              <li key={item.href}>
                <LocaleLink to={item.href}>
                  {item.image ? (
                    <span className="editorial-article__media">
                      <img src={item.image} alt="" />
                    </span>
                  ) : null}
                  {item.category ? <p className="editorial-article__kicker">{item.category}</p> : null}
                  <h3>{item.title}</h3>
                  <p>{t.journal.readMore}</p>
                </LocaleLink>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
