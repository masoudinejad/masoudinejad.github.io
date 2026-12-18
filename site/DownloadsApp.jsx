// ============================================================
// Downloads page — nav + chapter header + downloads + footer
// ============================================================
function DownloadsPage() {
  useLang();
  return (
    <div className="pf">
      <SiteNav current="downloads" />
      <header className="pf-page-header pf-has-wave">
        <FieldNotesWave seed={686} />
        <div className="pf-container">
          <span className="pf-eyebrow"><Icon name="download" /> {t('downloads.eyebrow')}</span>
          <h1 className="pf-page-title">{t('downloads.title')}</h1>
          <div className="rule-dot-mark pf-page-rule" aria-hidden="true">
            <span className="blue-rule" />
            <span className="blue-dot" />
          </div>
          <p className="pf-page-sub">{t('downloads.sub')}</p>
        </div>
      </header>
      <Downloads />
      <SiteFooter />
    </div>
  );
}

window.DownloadsPage = DownloadsPage;
