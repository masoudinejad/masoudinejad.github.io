// ============================================================
// App shell — sticky nav, synced theme toggle, contact, footer
// ============================================================
const NS_APP = window.MojtabaMasoudinejadDesignSystem_141387;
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

  return (
    <button
      type="button"
      className={('mm-themetoggle ' + className).trim()}
      onClick={() => applyTheme(next)}
      aria-label={label}
      title={label}
    >
      <svg className="mm-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
      <svg className="mm-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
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
  const content = (
    <React.Fragment>
      <span className="blue-rule blue-rule--short" aria-hidden="true" />
      <span>Mojtaba Masoudinejad</span>
    </React.Fragment>
  );
  return home
    ? <a className="mm-navbar__brand" href="#top" onClick={scrollToSection('top')}>{content}</a>
    : <a className="mm-navbar__brand" href="index.html">{content}</a>;
}

// Shared sticky nav. current ∈ 'home' | 'experience' | 'pubs' | 'downloads'
function SiteNav({ current }) {
  useLang();
  const { Navbar, NavLink, NavLinks, NavSpacer, NavActions, Button } = NS_APP;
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

  return (
    <React.Fragment>
      <a className="skip-link" href="#main-content">{t('skipToContent')}</a>
      <Navbar brand={<Brand home={home} />} className={scrolled ? 'is-scrolled' : ''}>
        <NavLinks>
          <NavLink active={home} {...(home ? { href: '#about', onClick: scrollToSection('about') } : { href: 'index.html#about' })}>{t('nav.about')}</NavLink>
          <NavLink href="experience.html" active={current === 'experience'}>{t('nav.experience')}</NavLink>
          <NavLink href="publications.html" active={current === 'pubs'}>{t('nav.publications')}</NavLink>
          <NavLink href="downloads.html" active={current === 'downloads'}>{t('nav.downloads')}</NavLink>
        </NavLinks>
        <NavSpacer />
        <NavActions>
          <span className="pf-nav-lang"><LangToggle /></span>
          <span className="pf-nav-theme"><SiteThemeToggle /></span>
          <span className="pf-nav-contact">
            <Button size="sm" variant="primary"
              onClick={home ? scrollToSection('contact') : () => { window.location.href = 'index.html#contact'; }}>
              {t('nav.contact')}
            </Button>
          </span>
          <button
            type="button"
            className={'pf-hamburger' + (open ? ' is-open' : '')}
            aria-label={t('nav.toggleMenu')}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </NavActions>
      </Navbar>
      {open && (
        <nav id="mobile-nav" className="pf-mobile-nav" aria-label={t('nav.mobileMenu')} onPointerDown={(e) => e.stopPropagation()}>
          <a className={'pf-mobile-link' + (home ? ' is-active' : '')}
            href={home ? '#about' : 'index.html#about'}
            onClick={(e) => { if (home) scrollToSection('about')(e); setOpen(false); }}>
            {t('nav.about')}
          </a>
          <a className={'pf-mobile-link' + (current === 'experience' ? ' is-active' : '')} href="experience.html" onClick={() => setOpen(false)}>{t('nav.experience')}</a>
          <a className={'pf-mobile-link' + (current === 'pubs' ? ' is-active' : '')} href="publications.html" onClick={() => setOpen(false)}>{t('nav.publications')}</a>
          <a className={'pf-mobile-link' + (current === 'downloads' ? ' is-active' : '')} href="downloads.html" onClick={() => setOpen(false)}>{t('nav.downloads')}</a>
          <div className="pf-mobile-sep" />
          <a className="pf-mobile-link"
            href={home ? '#contact' : 'index.html#contact'}
            onClick={(e) => { if (home) scrollToSection('contact')(e); setOpen(false); }}>
            {t('nav.contact')}
          </a>
          <div className="pf-mobile-foot">
            <LangToggle />
            <SiteThemeToggle />
          </div>
        </nav>
      )}
    </React.Fragment>
  );
}

function Teaser({ href, icon, eyebrow, title, sub, cta }) {
  return (
    <a className="pf-teaser" href={href}>
      <div>
        <span className="pf-eyebrow"><Icon name={icon} /> {eyebrow}</span>
        <div className="pf-teaser-title">{title}</div>
        <p className="pf-teaser-sub">{sub}</p>
      </div>
      <span className="pf-teaser-action">
        <span>{cta}</span>
        <Icon name="arrow-right" />
      </span>
    </a>
  );
}

function HomeTeasers() {
  useLang();
  const pubCount = window.PUBLICATIONS ? window.PUBLICATIONS.length : 0;
  return (
    <section className="pf-section pf-container pf-teaser-grid">
      <Teaser
        href="experience.html"
        icon="briefcase"
        eyebrow={t('nav.experience')}
        title={window.POSITIONS.length + ' ' + t('home.teaserRoles')}
        sub={t('home.teaserSub')}
        cta={t('home.teaserCta')}
      />
      <Teaser
        href="publications.html"
        icon="book-open"
        eyebrow={t('nav.publications')}
        title={pubCount + ' ' + t('home.pubsTeaserTitle')}
        sub={t('home.pubsTeaserSub')}
        cta={t('home.pubsTeaserCta')}
      />
    </section>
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
  return (
    <section className="pf-contact" id="contact">
      <div className="pf-container">
        <div className="pf-contact-card">
          <div className="pf-contact-copy">
            <span className="pf-eyebrow"><Icon name="mail" /> {t('contact.eyebrow')}</span>
            <h2 className="pf-section-title">{t('contact.title')}</h2>
            <div className="rule-dot-mark pf-contact-rule" aria-hidden="true">
              <span className="blue-rule" />
              <span className="blue-dot" />
            </div>
            <p className="pf-contact-lede">{t('contact.lede')}</p>
          </div>
          <div className="pf-contact-links">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="pf-contact-link"
              >
                <span className="pf-contact-link-icon"><Icon name={l.icon} /></span>
                <span className="pf-contact-link-label">{l.label}</span>
                <span className="pf-contact-link-go"><Icon name={l.external ? 'arrow-up-right' : 'arrow-right'} /></span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SiteFooter({ home }) {
  useLang();
  return (
    <footer className="pf-footer">
      <div className="pf-container pf-footer-grid">
        <div className="pf-footer-note">© {new Date().getFullYear()} Mojtaba Masoudinejad</div>
        {home
          ? <a className="pf-footer-top" href="#top" onClick={scrollToSection('top')}>{t('footer.backTop')} <Icon name="arrow-up-right" /></a>
          : <a className="pf-footer-top" href="index.html">{t('footer.backHome')} <Icon name="arrow-up-right" /></a>}
      </div>
    </footer>
  );
}

function App() {
  useLang();
  return (
    <div className="pf">
      <SiteNav current="home" />
      <Hero />
      <main id="main-content">
        <HomeTeasers />
        <ContactSection />
      </main>
      <SiteFooter home />
    </div>
  );
}

Object.assign(window, { SiteApp: App, SiteNav, SiteThemeToggle, ContactSection, SiteFooter });
