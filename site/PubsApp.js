// ============================================================
// Publications page — nav + chapter header + publication list
// ============================================================
(function () {
  const h = React.createElement;

  function PubsPage() {
    useLang();
    return h(
      'div',
      { className: 'pf' },
      h(SiteNav, { current: 'pubs' }),
      h(
        'header',
        { className: 'pf-page-header pf-has-wave' },
        h(FieldNotesWave, { seed: 489 }),
        h(
          'div',
          { className: 'pf-container pf-page-header-inner' },
          h(
            'div',
            null,
            h('span', { className: 'pf-eyebrow' }, h(Icon, { name: 'book-open' }), ' ', t('pubsPage.eyebrow')),
            h('h1', { className: 'pf-page-title' }, t('pubsPage.title')),
            h('div', { className: 'rule-dot-mark pf-page-rule', 'aria-hidden': 'true' }, h('span', { className: 'blue-rule' }), h('span', { className: 'blue-dot' })),
            h('p', { className: 'pf-page-sub' }, t('pubsPage.sub'))
          ),
          h(
            'a',
            { className: 'pf-scholar-link', href: window.SOCIAL.scholar, target: '_blank', rel: 'noreferrer' },
            h(Icon, { name: 'graduation-cap' }),
            ' ',
            t('pubs.scholar'),
            ' ',
            h(Icon, { name: 'arrow-up-right' })
          )
        )
      ),
      h('main', { id: 'main-content' }, h(Publications)),
      h(SiteFooter)
    );
  }

  window.PubsPage = PubsPage;
})();
