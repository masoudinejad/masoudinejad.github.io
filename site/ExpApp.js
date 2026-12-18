// ============================================================
// Experience page — nav + chapter header + roles + education
// ============================================================
(function () {
  const h = React.createElement;

  function ExperiencePage() {
    useLang();
    return h(
      'div',
      { className: 'pf' },
      h(SiteNav, { current: 'experience' }),
      h(
        'header',
        { className: 'pf-page-header pf-has-wave' },
        h(FieldNotesWave, { seed: 292 }),
        h(
          'div',
          { className: 'pf-container' },
          h('span', { className: 'pf-eyebrow' }, h(Icon, { name: 'microscope' }), ' ', t('expPage.eyebrow')),
          h('h1', { className: 'pf-page-title' }, t('expPage.title')),
          h('div', { className: 'rule-dot-mark pf-page-rule', 'aria-hidden': 'true' }, h('span', { className: 'blue-rule' }), h('span', { className: 'blue-dot' })),
          h('p', { className: 'pf-page-sub' }, t('expPage.sub'))
        )
      ),
      h('main', { id: 'main-content' }, h(Experience), h(Awards), h(Teaching), h(Education), h(Skills)),
      h(SiteFooter)
    );
  }

  window.ExperiencePage = ExperiencePage;
})();
