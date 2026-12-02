import '../styles/redesign.css';

export default function PageBanner({ title, subtitle, image, imageAlt = '' }) {
  return (
    <header className="page-banner">
      <img className="page-banner__media" src={image} alt={imageAlt} />
      <div className="page-banner__overlay" aria-hidden="true" />
      <div className="page-banner__copy">
        <h1 className="page-banner__title">{title}</h1>
        {subtitle ? <p className="page-banner__subtitle">{subtitle}</p> : null}
      </div>
    </header>
  );
}
