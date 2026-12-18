// ============================================================
// Publications — filter chips + grouped by year
// Type pills follow Field Notes series order:
//   blue → yellow → teal → orange → purple (+ dashed neutral)
// ============================================================
(function () {
  const h = React.createElement;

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

    return h(
      'section',
      { className: 'pf-section pf-container', id: 'publications' },
      h(
        'div',
        { className: 'pf-filter-row' },
        h(
          'div',
          { className: 'pf-filterbar', role: 'group', 'aria-label': t('pubs.filterLabel') },
          TYPE_ORDER.filter((type) => type === 'All' || counts[type]).map((type) =>
            h(
              'button',
              {
                type: 'button',
                key: type,
                'aria-pressed': filter === type,
                className: 'pf-chip' + (filter === type ? ' is-active' : ''),
                onClick: () => setFilter(type),
              },
              t('pubs.types.' + type),
              ' ',
              h('span', { className: 'pf-chip-count' }, counts[type] || 0)
            )
          )
        ),
        h('span', { className: 'pf-sr-only', 'aria-live': 'polite' }, t('pubs.showing'), ' ', shown.length, ' ', t('pubs.entries'))
      ),
      h(
        'div',
        { className: 'pf-pub-groups' },
        groups.map(([year, items]) =>
          h(
            'div',
            { className: 'pf-pub-group', key: year },
            h('div', { className: 'pf-pub-year' }, year),
            h(
              'div',
              { className: 'pf-pub-list' },
              items.map((p, i) => {
                const pillClass = 'fn-pill ' + (TYPE_PILL_CLASS[p.type] || '');
                const typeLabel = t('pubs.typeSingular.' + p.type) || p.type;
                const children = [
                  h(
                    'div',
                    { className: 'pf-pub-main', key: 'main' },
                    h('div', { className: 'pf-pub-title' }, p.title),
                    h('div', { className: 'pf-pub-authors' }, p.authors),
                    h('div', { className: 'pf-pub-venue' }, p.venue)
                  ),
                  h(
                    'div',
                    { className: 'pf-pub-side', key: 'side' },
                    h('span', { className: pillClass }, typeLabel),
                    p.link && h('span', { className: 'pf-pub-go' }, h(Icon, { name: 'arrow-up-right' }))
                  ),
                ];
                return p.link
                  ? h('a', { className: 'pf-pub-item is-link', href: p.link, target: '_blank', rel: 'noreferrer', key: p.title + i }, children)
                  : h('div', { className: 'pf-pub-item', key: p.title + i }, children);
              })
            )
          )
        )
      )
    );
  }

  window.Publications = Publications;
})();
