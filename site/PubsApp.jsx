// ============================================================
// Publications page — nav + chapter header + publication list
// ============================================================
function PubsPage() {
  useLang();
  return (
    <div className="pf">
      <SiteNav current="pubs" />
      <header className="pf-page-header pf-has-wave">
        <FieldNotesWave seed={489} />
        <div className="pf-container pf-page-header-inner">
          <div>
            <span className="pf-eyebrow"><Icon name="book-open" /> {t('pubsPage.eyebrow')}</span>
            <h1 className="pf-page-title">{t('pubsPage.title')}</h1>
            <div className="rule-dot-mark pf-page-rule" aria-hidden="true">
              <span className="blue-rule" />
              <span className="blue-dot" />
            </div>
            <p className="pf-page-sub">{t('pubsPage.sub')}</p>
          </div>
          <a className="pf-scholar-link" href={window.SOCIAL.scholar} target="_blank" rel="noreferrer">
            <Icon name="graduation-cap" /> {t('pubs.scholar')} <Icon name="arrow-up-right" />
          </a>
        </div>
      </header>
      <main id="main-content">
        <Publications />
      </main>
      <SiteFooter />
    </div>
  );
}

window.PubsPage = PubsPage;
