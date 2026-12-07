import LocaleLink from './LocaleLink';
import './ArticleProductHighlight.css';

/**
 * Editorial product rows for an article.
 * Each article passes its own title, field labels, and any number of products.
 */
export default function ArticleProductHighlight({ highlight }) {
  const items = Array.isArray(highlight?.items) ? highlight.items.filter((item) => item?.href && item?.name) : [];
  if (!items.length) return null;

  return (
    <section
      className="article-product-highlight"
      id={highlight.id || 'products'}
      data-component="ArticleProductHighlight"
      aria-labelledby="article-product-highlight-title"
    >
      <h2 id="article-product-highlight-title">{highlight.title}</h2>
      {highlight.intro ? <p className="article-product-highlight__intro">{highlight.intro}</p> : null}
      <ol className="article-product-highlight__list">
        {items.map((item) => (
          <li key={item.href} className="article-product-highlight__item">
            <div className="article-product-highlight__media">
              {item.image ? (
                <img src={item.image} alt={item.alt || ''} width="1024" height="1024" />
              ) : null}
            </div>
            <div className="article-product-highlight__copy">
              <h3>{item.name}</h3>
              {item.body ? <p className="article-product-highlight__body">{item.body}</p> : null}
              {!item.body && item.role ? (
                <>
                  <h4>{highlight.functionLabel}</h4>
                  {(Array.isArray(item.role) ? item.role : [item.role]).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </>
              ) : null}
              {!item.body && item.points?.length ? (
                <>
                  <h4>{highlight.pointsLabel}</h4>
                  <ul>
                    {item.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </>
              ) : null}
              {!item.body && item.materials?.length ? (
                <>
                  <h4>{highlight.materialsLabel}</h4>
                  <ul>
                    {item.materials.map((material) => <li key={material}>{material}</li>)}
                  </ul>
                </>
              ) : null}
              {!item.body && item.volume ? (
                <>
                  <h4>{highlight.volumeLabel}</h4>
                  <p>{item.volume}</p>
                </>
              ) : null}
              {!item.body && item.benefit ? (
                <>
                  <h4>{highlight.benefitLabel}</h4>
                  <p>{item.benefit}</p>
                </>
              ) : null}
              <LocaleLink className="article-product-highlight__cta" to={item.href}>
                {highlight.cta}
              </LocaleLink>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
