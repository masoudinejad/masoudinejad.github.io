// ============================================================
// Downloads — CV, certificates, courses
// ============================================================
(function () {
  const h = React.createElement;

  function DownloadTypeBadge({ type }) {
    const cls = type === 'PDF' ? 'fn-pill fn-pill--blue' : 'fn-pill';
    return h('span', { className: cls }, type);
  }

  function DownloadCard({ item }) {
    useLang();
    return h(
      'div',
      { className: 'dl-card' },
      h(
        'div',
        { className: 'dl-card-head' },
        h(DownloadTypeBadge, { type: item.type || 'PDF' }),
        item.year && h('span', { className: 'dl-card-year' }, item.year)
      ),
      h('div', { className: 'dl-card-name' }, item.name),
      item.issuer && h('div', { className: 'dl-card-meta' }, item.issuer),
      item.desc && h('div', { className: 'dl-card-desc' }, item.desc),
      h(
        'div',
        { className: 'dl-card-foot' },
        h('a', { className: 'dl-btn', href: item.file, download: true }, h(Icon, { name: 'download', size: 15 }), ' ', t('downloadLabel'))
      )
    );
  }

  function DownloadListItem({ item }) {
    useLang();
    const meta = [item.issuer, item.year, item.type].filter(Boolean).join(' · ');
    return h(
      'div',
      { className: 'dl-list-item' },
      h(
        'div',
        { className: 'dl-list-main' },
        h('span', { className: 'dl-list-name' }, item.name),
        h('span', { className: 'dl-list-issuer' }, meta)
      ),
      h(
        'div',
        { className: 'dl-list-actions' },
        item.verifyUrl && h('a', { className: 'dl-list-verify', href: item.verifyUrl, target: '_blank', rel: 'noreferrer' }, t('verifyLabel')),
        h('a', { className: 'dl-btn dl-btn--sm', href: item.file, download: true }, h(Icon, { name: 'download', size: 13 }), ' ', t('downloadLabel'))
      )
    );
  }

  function DownloadSection({ section }) {
    useLang();
    const label = t('downloads.cats.' + section.category) || section.category;
    const head = h('div', { className: 'dl-section-head' }, h('span', { className: 'pf-eyebrow' }, h(Icon, { name: section.icon }), ' ', label));

    if (section.variant === 'grouped-list') {
      return h(
        'section',
        { className: 'dl-section' },
        head,
        h(
          'div',
          { className: 'dl-list' },
          section.groups.map((group) =>
            h(
              React.Fragment,
              { key: group.label },
              h('div', { className: 'dl-group-label' }, group.label),
              group.items.map((item, i) => h(DownloadListItem, { key: item.file + i, item }))
            )
          )
        )
      );
    }

    if (section.variant === 'list') {
      return h(
        'section',
        { className: 'dl-section' },
        head,
        h('div', { className: 'dl-list' }, section.items.map((item, i) => h(DownloadListItem, { key: item.file + i, item })))
      );
    }

    return h(
      'section',
      { className: 'dl-section' },
      head,
      h('div', { className: 'dl-grid' }, section.items.map((item, i) => h(DownloadCard, { key: item.file + i, item })))
    );
  }

  function Downloads() {
    useLang();
    const featured = window.DOWNLOADS.slice(0, 1);
    const rest = window.DOWNLOADS.slice(1);
    return h(
      'main',
      { id: 'main-content', className: 'pf-section pf-container dl-main' },
      h('div', { className: 'dl-featured' }, featured.map((s) => h(DownloadSection, { key: s.category, section: s }))),
      rest.map((s) => h(DownloadSection, { key: s.category, section: s }))
    );
  }

  window.Downloads = Downloads;
})();
