// ============================================================
// Experience page — nav + chapter header + roles + education
// ============================================================
function ExperiencePage() {
  useLang();
  return (
    <div className="pf">
      <SiteNav current="experience" />
      <header className="pf-page-header pf-has-wave">
        <FieldNotesWave seed={292} />
        <div className="pf-container">
          <span className="pf-eyebrow"><Icon name="microscope" /> {t('expPage.eyebrow')}</span>
          <h1 className="pf-page-title">{t('expPage.title')}</h1>
          <div className="rule-dot-mark pf-page-rule" aria-hidden="true">
            <span className="blue-rule" />
            <span className="blue-dot" />
          </div>
          <p className="pf-page-sub">{t('expPage.sub')}</p>
        </div>
      </header>
      <main id="main-content">
        <Experience />
        <Awards />
        <Teaching />
        <Education />
        <Skills />
      </main>
      <SiteFooter />
    </div>
  );
}

window.ExperiencePage = ExperiencePage;
