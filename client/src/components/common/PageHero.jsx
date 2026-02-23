function PageHero({ kicker, title, subtitle, tags = [] }) {
  return (
    <section className="page-hero">
      <div>
        {kicker ? <p className="eyebrow">{kicker}</p> : null}
        <h1>{title}</h1>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>

      {tags.length ? (
        <div className="hero-tags">
          {tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </section>
  );
}

export default PageHero;
