// ============================================================
// Publications — filter chips + grouped by year
// Type pills follow Field Notes series order:
//   blue → yellow → teal → orange → purple (+ dashed neutral)
// ============================================================
const TYPE_ORDER = ['All', 'Journal', 'Conference', 'Chapter', 'Dataset', 'Report', 'Thesis'];
const TYPE_PILL_CLASS = {
  Journal: 'fn-pill--blue',
  Dataset: 'fn-pill--yellow',
  Conference: 'fn-pill--teal',
  Report: 'fn-pill--orange',
  Chapter: 'fn-pill--purple',
  Thesis: 'fn-pill--dashed',
};

function Publications() {
  useLang();
  const [filter, setFilter] = React.useState('All');
  const all = window.PUBLICATIONS;

  const counts = React.useMemo(() => {
    const c = { All: all.length };
    all.forEach((p) => { c[p.type] = (c[p.type] || 0) + 1; });
    return c;
  }, [all]);

  const shown = filter === 'All' ? all : all.filter((p) => p.type === filter);

  const groups = React.useMemo(() => {
    const map = new Map();
    shown.forEach((p) => {
      if (!map.has(p.year)) map.set(p.year, []);
      map.get(p.year).push(p);
    });
    return [...map.entries()].sort((a, b) => b[0] - a[0]);
  }, [shown]);

  return (
    <section className="pf-section pf-container" id="publications">
      <div className="pf-filter-row">
        <div className="pf-filterbar" role="group" aria-label={t('pubs.filterLabel')}>
          {TYPE_ORDER.filter((type) => type === 'All' || counts[type]).map((type) => (
            <button
              type="button"
              key={type}
              aria-pressed={filter === type}
              className={'pf-chip' + (filter === type ? ' is-active' : '')}
              onClick={() => setFilter(type)}
            >
              {t('pubs.types.' + type)} <span className="pf-chip-count">{counts[type] || 0}</span>
            </button>
          ))}
        </div>
        <span className="pf-sr-only" aria-live="polite">
          {t('pubs.showing')} {shown.length} {t('pubs.entries')}
        </span>
      </div>

      <div className="pf-pub-groups">
        {groups.map(([year, items]) => (
          <div className="pf-pub-group" key={year}>
            <div className="pf-pub-year">{year}</div>
            <div className="pf-pub-list">
              {items.map((p, i) => {
                const pillClass = 'fn-pill ' + (TYPE_PILL_CLASS[p.type] || '');
                const typeLabel = t('pubs.typeSingular.' + p.type) || p.type;
                const inner = (
                  <React.Fragment>
                    <div className="pf-pub-main">
                      <div className="pf-pub-title">{p.title}</div>
                      <div className="pf-pub-authors">{p.authors}</div>
                      <div className="pf-pub-venue">{p.venue}</div>
                    </div>
                    <div className="pf-pub-side">
                      <span className={pillClass}>{typeLabel}</span>
                      {p.link && <span className="pf-pub-go"><Icon name="arrow-up-right" /></span>}
                    </div>
                  </React.Fragment>
                );
                return p.link
                  ? <a className="pf-pub-item is-link" href={p.link} target="_blank" rel="noreferrer" key={p.title + i}>{inner}</a>
                  : <div className="pf-pub-item" key={p.title + i}>{inner}</div>;
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

window.Publications = Publications;
