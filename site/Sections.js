// ============================================================
// Sections — Hero, Experience, Education, Awards, Teaching, Skills
// ============================================================
(function () {
  const h = React.createElement;

  function Hero() {
    useLang();
    const pubCount = window.PUBLICATIONS ? window.PUBLICATIONS.length : 0;
    return h(
      'header',
      { className: 'pf-hero pf-has-wave', id: 'top' },
      h(FieldNotesWave, { seed: 95 }),
      h(
        'div',
        { className: 'pf-container pf-hero-grid' },
        h(
          'div',
          { id: 'about' },
          h('span', { className: 'pf-eyebrow' }, h(Icon, { name: 'flask' }), ' ', t('hero.eyebrow')),
          h('h1', null, 'Mojtaba Masoudinejad'),
          h(
            'div',
            { className: 'rule-dot-mark pf-hero-rule', 'aria-hidden': 'true' },
            h('span', { className: 'blue-rule' }),
            h('span', { className: 'blue-dot' })
          ),
          h(
            'div',
            { className: 'pf-prose pf-hero-prose' },
            h(
              'p',
              null,
              h('strong', null, 'Mojtaba Masoudinejad'),
              ' ',
              h('span', { className: 'pf-farsi' }, '(مجتبی مسعودی نژاد)'),
              ',',
              window.LANG === 'de' ? ' bekannt als ' : ' known as ',
              h('strong', null, 'Moji'),
              ', ',
              t('hero.bio1a'),
              ' ',
              h('a', { href: 'https://www.bosch.com/research/bcai/', target: '_blank', rel: 'noreferrer' }, 'Bosch Center for Artificial Intelligence'),
              ' ',
              t('hero.bio1b'),
              ' ',
              h('a', { href: 'https://en.wikipedia.org/wiki/Dezful', target: '_blank', rel: 'noreferrer' }, 'Dezful'),
              ', ',
              t('hero.bio1c')
            ),
            h(
              'p',
              null,
              t('hero.bio2a'),
              ' ',
              h('strong', null, t('hero.bio2b')),
              t('hero.bio2c'),
              ' ',
              h('strong', null, t('hero.bio2d')),
              ' ',
              t('hero.bio2e')
            )
          ),
          h(
            'div',
            { className: 'pf-hero-meta' },
            h('span', null, h(Icon, { name: 'map-pin' }), ' ', t('hero.metaLocation')),
            h('span', null, h(Icon, { name: 'graduation-cap' }), ' ', t('hero.metaPhd')),
            pubCount > 0 && h('span', null, h(Icon, { name: 'book-open' }), ' ', pubCount, ' ', t('hero.metaPubs'))
          )
        ),
        h(
          'div',
          { className: 'pf-hero-aside' },
          h(
            'div',
            { className: 'pf-portrait-wrap' },
            h('img', {
              className: 'pf-headshot',
              src: 'uploads/headshot.webp',
              alt: 'Mojtaba Masoudinejad',
              width: 738,
              height: 738,
              fetchPriority: 'high',
            })
          ),
          h(
            'aside',
            { className: 'pf-now-card' },
            h('div', { className: 'pf-now-head' }, h('span', { className: 'pf-now-dot', 'aria-hidden': 'true' }), ' ', t('now.heading')),
            h(
              'dl',
              { className: 'pf-now-list' },
              h('div', null, h('dt', null, t('now.role')), h('dd', null, t('now.roleValue'))),
              h('div', null, h('dt', null, t('now.at')), h('dd', null, t('now.atValue')))
            )
          )
        )
      )
    );
  }

  function Experience() {
    useLang();
    return h(
      'section',
      { className: 'pf-section pf-container', id: 'experience' },
      h(
        'div',
        { className: 'pf-section-head' },
        h(
          'div',
          null,
          h('span', { className: 'pf-eyebrow' }, h(Icon, { name: 'briefcase' }), ' ', t('experience.eyebrow')),
          h('h2', { className: 'pf-section-title' }, t('experience.title'))
        )
      ),
      h(
        'div',
        { className: 'pf-timeline' },
        window.POSITIONS.map((p) =>
          h(
            'div',
            { className: 'pf-entry' + (p.now ? ' is-active' : ''), key: p.role + p.when },
            h('div', { className: 'pf-entry-when' }, p.when),
            h(
              'div',
              null,
              h(
                'div',
                { className: 'pf-entry-role' },
                p.role,
                p.now && h('span', { className: 'pf-now-pill' }, t('experience.now'))
              ),
              h('div', { className: 'pf-entry-org' }, p.org),
              h('div', { className: 'pf-entry-desc' }, p.place),
              p.bullets && h('ul', { className: 'pf-entry-bullets' }, p.bullets.map((b, i) => h('li', { key: i }, b)))
            )
          )
        )
      )
    );
  }

  function Awards() {
    useLang();
    return h(
      'section',
      { className: 'pf-section pf-section--tight pf-container', id: 'awards' },
      h(
        'div',
        { className: 'pf-section-head' },
        h(
          'div',
          null,
          h('span', { className: 'pf-eyebrow' }, h(Icon, { name: 'award' }), ' ', t('experience.awardsEyebrow')),
          h('h2', { className: 'pf-section-title' }, t('experience.awardsTitle'))
        )
      ),
      h(
        'div',
        { className: 'pf-timeline' },
        window.AWARDS.map((a) =>
          h(
            'div',
            { className: 'pf-entry', key: a.year + a.title },
            h('div', { className: 'pf-entry-when' }, a.year),
            h('div', null, h('div', { className: 'pf-entry-role' }, a.title), h('div', { className: 'pf-entry-desc' }, a.org))
          )
        )
      )
    );
  }

  function Teaching() {
    useLang();
    return h(
      'section',
      { className: 'pf-section pf-section--tight pf-container', id: 'teaching' },
      h(
        'div',
        { className: 'pf-section-head' },
        h(
          'div',
          null,
          h('span', { className: 'pf-eyebrow' }, h(Icon, { name: 'book-open' }), ' ', t('experience.teachingEyebrow')),
          h('h2', { className: 'pf-section-title' }, t('experience.teachingTitle'))
        )
      ),
      h(
        'div',
        { className: 'pf-timeline' },
        window.TEACHING.map((tc) =>
          h(
            'div',
            { className: 'pf-entry', key: tc.when + tc.course },
            h('div', { className: 'pf-entry-when' }, tc.when),
            h(
              'div',
              null,
              h('div', { className: 'pf-entry-role' }, tc.course),
              h('div', { className: 'pf-entry-org' }, tc.role),
              h('div', { className: 'pf-entry-desc' }, tc.org)
            )
          )
        )
      )
    );
  }

  function Skills() {
    useLang();
    return h(
      'section',
      { className: 'pf-section pf-section--tight pf-container', id: 'skills' },
      h(
        'div',
        { className: 'pf-section-head' },
        h(
          'div',
          null,
          h('span', { className: 'pf-eyebrow' }, h(Icon, { name: 'flask' }), ' ', t('experience.skillsEyebrow')),
          h('h2', { className: 'pf-section-title' }, t('experience.skillsTitle'))
        )
      ),
      h(
        'div',
        { className: 'pf-skills-grid' },
        window.SKILLS.map((s) =>
          h(
            'div',
            { className: 'pf-skills-group', key: s.category },
            h('div', { className: 'pf-skills-cat' }, s.category),
            h('div', { className: 'pf-tags' }, s.items.map((item) => h('span', { className: 'pf-field-tag', key: item }, item)))
          )
        ),
        h(
          'div',
          { className: 'pf-skills-group pf-skills-group--wide' },
          h('div', { className: 'pf-skills-cat' }, t('experience.fieldsLabel')),
          h('div', { className: 'pf-tags' }, window.FIELDS.map((f) => h('span', { className: 'pf-field-tag', key: f }, f)))
        )
      )
    );
  }

  function Education() {
    useLang();
    return h(
      'section',
      { className: 'pf-section pf-section--tight pf-container', id: 'education' },
      h(
        'div',
        { className: 'pf-section-head' },
        h(
          'div',
          null,
          h('span', { className: 'pf-eyebrow' }, h(Icon, { name: 'graduation-cap' }), ' ', t('experience.eduEyebrow')),
          h('h2', { className: 'pf-section-title' }, t('experience.eduTitle'))
        )
      ),
      h(
        'div',
        { className: 'pf-edu-grid' },
        window.EDUCATION.map((e) =>
          h(
            'article',
            { className: 'pf-edu-card', key: e.when },
            h('div', { className: 'pf-edu-when' }, e.when),
            h('div', { className: 'pf-edu-degree' }, e.degree),
            h('div', { className: 'pf-edu-org' }, e.org),
            h('p', { className: 'pf-edu-detail' }, e.detail),
            h('div', { className: 'pf-edu-advisors' }, h(Icon, { name: 'chevron-right' }), ' ', e.advisors)
          )
        )
      )
    );
  }

  Object.assign(window, { Hero, Experience, Education, Awards, Teaching, Skills });
})();
