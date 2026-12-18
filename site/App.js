// ============================================================
// App shell — sticky nav, synced theme toggle, contact, footer
// ============================================================
(function () {
  const h = React.createElement;
  const THEME_KEY = 'mm-theme';

  function getCurrentTheme() {
    if (typeof document === 'undefined') return 'dark';
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
    try {
      const stored = localStorage.getItem(THEME_KEY);
      if (stored === 'light' || stored === 'dark') return stored;
    } catch {}
    return 'dark';
  }

  function applyTheme(next) {
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem(THEME_KEY, next); } catch {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#F4F4F2' : '#222222');
    window.dispatchEvent(new CustomEvent('themechange', { detail: next }));
  }

  function SiteThemeToggle({ className = '' }) {
    useLang();
    const [theme, setTheme] = React.useState(getCurrentTheme);

    React.useEffect(() => {
      const onChange = (e) => setTheme(e.detail || getCurrentTheme());
      window.addEventListener('themechange', onChange);
      return () => window.removeEventListener('themechange', onChange);
    }, []);

    const next = theme === 'dark' ? 'light' : 'dark';
    const label = theme === 'dark' ? t('nav.switchToLight') : t('nav.switchToDark');

    return h(
      'button',
      {
        type: 'button',
        className: ('mm-themetoggle ' + className).trim(),
        onClick: () => applyTheme(next),
        'aria-label': label,
        title: label,
      },
      h(
        'svg',
        { className: 'mm-moon', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2', 'aria-hidden': 'true' },
        h('path', { d: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z' })
      ),
      h(
        'svg',
        { className: 'mm-sun', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2', 'aria-hidden': 'true' },
        h('circle', { cx: '12', cy: '12', r: '4' }),
        h('path', { d: 'M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4' })
      )
    );
  }

  const scrollToSection = (id) => (e) => {
    if (e) e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72);
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  function Brand({ home }) {
    const props = home
      ? { className: 'mm-navbar__brand', href: '#top', onClick: scrollToSection('top') }
      : { className: 'mm-navbar__brand', href: 'index.html' };
    return h(
      'a',
      props,
      h('span', { className: 'blue-rule blue-rule--short', 'aria-hidden': 'true' }),
      h('span', null, 'Mojtaba Masoudinejad')
    );
  }

  function SiteNav({ current }) {
    useLang();
    const home = current === 'home';
    const [open, setOpen] = React.useState(false);
    const [scrolled, setScrolled] = React.useState(false);

    React.useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 8);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }, []);

    React.useEffect(() => {
      if (!open) return;
      const close = () => setOpen(false);
      const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
      document.addEventListener('pointerdown', close);
      document.addEventListener('keydown', onKey);
      return () => {
        document.removeEventListener('pointerdown', close);
        document.removeEventListener('keydown', onKey);
      };
    }, [open]);

    const aboutProps = home
      ? { href: '#about', onClick: scrollToSection('about') }
      : { href: 'index.html#about' };

    return h(
      React.Fragment,
      null,
      h('a', { className: 'skip-link', href: '#main-content' }, t('skipToContent')),
      h(
        'nav',
        { className: 'mm-navbar' + (scrolled ? ' is-scrolled' : '') },
        h(Brand, { home }),
        h(
          'div',
          { className: 'mm-navbar__links' },
          h('a', { className: 'mm-navlink' + (home ? ' mm-navlink--active' : ''), ...aboutProps }, t('nav.about')),
          h('a', { className: 'mm-navlink' + (current === 'experience' ? ' mm-navlink--active' : ''), href: 'experience.html' }, t('nav.experience')),
          h('a', { className: 'mm-navlink' + (current === 'pubs' ? ' mm-navlink--active' : ''), href: 'publications.html' }, t('nav.publications')),
          h('a', { className: 'mm-navlink' + (current === 'downloads' ? ' mm-navlink--active' : ''), href: 'downloads.html' }, t('nav.downloads'))
        ),
        h('div', { className: 'mm-navbar__spacer' }),
        h(
          'div',
          { className: 'mm-navbar__actions' },
          h('span', { className: 'pf-nav-lang' }, h(LangToggle)),
          h('span', { className: 'pf-nav-theme' }, h(SiteThemeToggle)),
          h(
            'span',
            { className: 'pf-nav-contact' },
            h(
              'button',
              {
                type: 'button',
                className: 'mm-btn mm-btn--primary',
                onClick: home ? scrollToSection('contact') : () => { window.location.href = 'index.html#contact'; },
              },
              t('nav.contact')
            )
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'pf-hamburger' + (open ? ' is-open' : ''),
              'aria-label': t('nav.toggleMenu'),
              'aria-expanded': open,
              'aria-controls': 'mobile-nav',
              onPointerDown: (e) => e.stopPropagation(),
              onClick: () => setOpen((o) => !o),
            },
            h('span'),
            h('span'),
            h('span')
          )
        )
      ),
      open && h(
        'nav',
        { id: 'mobile-nav', className: 'pf-mobile-nav', 'aria-label': t('nav.mobileMenu'), onPointerDown: (e) => e.stopPropagation() },
        h(
          'a',
          {
            className: 'pf-mobile-link' + (home ? ' is-active' : ''),
            href: home ? '#about' : 'index.html#about',
            onClick: (e) => { if (home) scrollToSection('about')(e); setOpen(false); },
          },
          t('nav.about')
        ),
        h('a', { className: 'pf-mobile-link' + (current === 'experience' ? ' is-active' : ''), href: 'experience.html', onClick: () => setOpen(false) }, t('nav.experience')),
        h('a', { className: 'pf-mobile-link' + (current === 'pubs' ? ' is-active' : ''), href: 'publications.html', onClick: () => setOpen(false) }, t('nav.publications')),
        h('a', { className: 'pf-mobile-link' + (current === 'downloads' ? ' is-active' : ''), href: 'downloads.html', onClick: () => setOpen(false) }, t('nav.downloads')),
        h('div', { className: 'pf-mobile-sep' }),
        h(
          'a',
          {
            className: 'pf-mobile-link',
            href: home ? '#contact' : 'index.html#contact',
            onClick: (e) => { if (home) scrollToSection('contact')(e); setOpen(false); },
          },
          t('nav.contact')
        ),
        h('div', { className: 'pf-mobile-foot' }, h(LangToggle), h(SiteThemeToggle))
      )
    );
  }

  function Teaser({ href, icon, eyebrow, title, sub, cta }) {
    return h(
      'a',
      { className: 'pf-teaser', href },
      h(
        'div',
        null,
        h('span', { className: 'pf-eyebrow' }, h(Icon, { name: icon }), ' ', eyebrow),
        h('div', { className: 'pf-teaser-title' }, title),
        h('p', { className: 'pf-teaser-sub' }, sub)
      ),
      h('span', { className: 'pf-teaser-action' }, h('span', null, cta), h(Icon, { name: 'arrow-right' }))
    );
  }

  function HomeTeasers() {
    useLang();
    const pubCount = window.PUBLICATIONS ? window.PUBLICATIONS.length : 0;
    return h(
      'section',
      { className: 'pf-section pf-container pf-teaser-grid' },
      h(Teaser, {
        href: 'experience.html',
        icon: 'briefcase',
        eyebrow: t('nav.experience'),
        title: window.POSITIONS.length + ' ' + t('home.teaserRoles'),
        sub: t('home.teaserSub'),
        cta: t('home.teaserCta'),
      }),
      h(Teaser, {
        href: 'publications.html',
        icon: 'book-open',
        eyebrow: t('nav.publications'),
        title: pubCount + ' ' + t('home.pubsTeaserTitle'),
        sub: t('home.pubsTeaserSub'),
        cta: t('home.pubsTeaserCta'),
      })
    );
  }

  function ContactSection() {
    useLang();
    const S = window.SOCIAL;
    const links = [
      { label: 'Email', icon: 'mail', href: 'mailto:' + S.email, external: false },
      { label: 'GitHub', icon: 'github', href: S.github, external: true },
      { label: 'LinkedIn', icon: 'linkedin', href: S.linkedin, external: true },
      { label: 'Google Scholar', icon: 'graduation-cap', href: S.scholar, external: true },
      { label: 'ORCID', icon: 'orcid', href: S.orcid, external: true },
    ];
    return h(
      'section',
      { className: 'pf-contact', id: 'contact' },
      h(
        'div',
        { className: 'pf-container' },
        h(
          'div',
          { className: 'pf-contact-card' },
          h(
            'div',
            { className: 'pf-contact-copy' },
            h('span', { className: 'pf-eyebrow' }, h(Icon, { name: 'mail' }), ' ', t('contact.eyebrow')),
            h('h2', { className: 'pf-section-title' }, t('contact.title')),
            h(
              'div',
              { className: 'rule-dot-mark pf-contact-rule', 'aria-hidden': 'true' },
              h('span', { className: 'blue-rule' }),
              h('span', { className: 'blue-dot' })
            ),
            h('p', { className: 'pf-contact-lede' }, t('contact.lede'))
          ),
          h(
            'div',
            { className: 'pf-contact-links' },
            links.map((l) =>
              h(
                'a',
                {
                  key: l.label,
                  href: l.href,
                  className: 'pf-contact-link',
                  ...(l.external ? { target: '_blank', rel: 'noreferrer' } : {}),
                },
                h('span', { className: 'pf-contact-link-icon' }, h(Icon, { name: l.icon })),
                h('span', { className: 'pf-contact-link-label' }, l.label),
                h('span', { className: 'pf-contact-link-go' }, h(Icon, { name: l.external ? 'arrow-up-right' : 'arrow-right' }))
              )
            )
          )
        )
      )
    );
  }

  function SiteFooter({ home }) {
    useLang();
    return h(
      'footer',
      { className: 'pf-footer' },
      h(
        'div',
        { className: 'pf-container pf-footer-grid' },
        h('div', { className: 'pf-footer-note' }, '© ', new Date().getFullYear(), ' Mojtaba Masoudinejad'),
        home
          ? h('a', { className: 'pf-footer-top', href: '#top', onClick: scrollToSection('top') }, t('footer.backTop'), ' ', h(Icon, { name: 'arrow-up-right' }))
          : h('a', { className: 'pf-footer-top', href: 'index.html' }, t('footer.backHome'), ' ', h(Icon, { name: 'arrow-up-right' }))
      )
    );
  }

  function SiteApp() {
    useLang();
    return h(
      'div',
      { className: 'pf' },
      h(SiteNav, { current: 'home' }),
      h(Hero),
      h('main', { id: 'main-content' }, h(HomeTeasers), h(ContactSection)),
      h(SiteFooter, { home: true })
    );
  }

  Object.assign(window, { SiteApp, SiteNav, SiteThemeToggle, ContactSection, SiteFooter });
})();
