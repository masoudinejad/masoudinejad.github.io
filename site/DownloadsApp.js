// ============================================================
// Downloads page — nav + chapter header + downloads + footer
// ============================================================
(function () {
  const h = React.createElement;

  function DownloadsPage() {
    useLang();
    return h(
      'div',
      { className: 'pf' },
      h(SiteNav, { current: 'downloads' }),
      h(
        'header',
        { className: 'pf-page-header pf-has-wave' },
        h(FieldNotesWave, { seed: 686 }),
        h(
          'div',
          { className: 'pf-container' },
          h('span', { className: 'pf-eyebrow' }, h(Icon, { name: 'download' }), ' ', t('downloads.eyebrow')),
          h('h1', { className: 'pf-page-title' }, t('downloads.title')),
          h('div', { className: 'rule-dot-mark pf-page-rule', 'aria-hidden': 'true' }, h('span', { className: 'blue-rule' }), h('span', { className: 'blue-dot' })),
          h('p', { className: 'pf-page-sub' }, t('downloads.sub'))
        )
      ),
      h(Downloads),
      h(SiteFooter)
    );
  }

  window.DownloadsPage = DownloadsPage;
})();
