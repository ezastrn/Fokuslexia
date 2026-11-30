import type { DocumentLanguage, SyntheticDocument } from '../types/documents';

interface BeforeDocumentPaneProps {
  doc: SyntheticDocument;
  language: DocumentLanguage;
  nativeFallbackActive?: boolean;
}

export function BeforeDocumentPane({
  doc,
  language,
  nativeFallbackActive = false,
}: BeforeDocumentPaneProps) {
  const localized = doc.content[language];
  const isPdf = doc.kind !== 'web-article';
  const compactUrl = doc.simulatedUrl.replace(/^https?:\/\//, '').replace(/^chrome-extension:\/\//, '');

  return (
    <section className="sim-frame" aria-label={`Native before view of ${localized.title}`}>
      <div className={`sim-frame-bar ${isPdf ? 'is-pdf-chrome' : ''}`}>
        <span className="sim-frame-tag">
          {nativeFallbackActive ? 'Native PDF Viewer' : 'Before: Native'}
        </span>
        <span className="sim-url-pill" title={doc.simulatedUrl}>
          {compactUrl}
        </span>
      </div>

      {doc.kind === 'web-article' ? (
        <div className="before-portal-body fx-scroll">
          <div className="before-portal-ticker">{localized.clutterWidgets.tickerText}</div>
          <div className="before-portal-banner">
            <strong>{localized.clutterWidgets.promoBannerTitle}</strong>
            <span>{localized.clutterWidgets.promoBannerBody}</span>
          </div>
          <div className="before-portal-columns">
            <article className="before-portal-article">
              <h3>{localized.title}</h3>
              {localized.blocks.map((block) => {
                if (block.tag === 'h2') {
                  return <h4 key={block.id}>{block.text}</h4>;
                }
                if (block.tag === 'li') {
                  return (
                    <p key={block.id} style={{ paddingLeft: 10 }}>
                      - {block.text}
                    </p>
                  );
                }
                return <p key={block.id}>{block.text}</p>;
              })}
            </article>
            <aside className="before-portal-aside" aria-label="Simulated portal sidebar clutter">
              <p className="before-portal-aside-title">{localized.clutterWidgets.sidebarTitle}</p>
              <ul>
                {localized.clutterWidgets.sidebarLinks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      ) : null}

      {doc.kind === 'text-pdf' ? (
        <div className="before-pdf-stage fx-scroll">
          <div className="before-pdf-sheet">
            <div className="before-pdf-letterhead">
              <strong>{localized.clutterWidgets.promoBannerTitle}</strong>
              <span>{localized.clutterWidgets.promoBannerBody}</span>
            </div>
            <div className="before-pdf-two-col">
              <h4>{localized.title}</h4>
              {localized.blocks.map((block) => {
                if (block.tag === 'h2') {
                  return <h4 key={block.id}>{block.text}</h4>;
                }
                return <p key={block.id}>{block.text}</p>;
              })}
            </div>
          </div>
        </div>
      ) : null}

      {doc.kind === 'scanned-pdf' ? (
        <div className="before-pdf-stage fx-scroll">
          <div className="scanned-pdf-sheet" role="img" aria-label="Simulated scanned PDF raster page with no selectable text layer">
            <div className="scanned-stamp-box">SCAN 150 DPI · IMAGE LAYER ONLY</div>
            <p style={{ margin: '0 0 6px 0', fontWeight: 700, fontSize: '0.84rem' }}>
              {localized.clutterWidgets.promoBannerTitle}
            </p>
            <p style={{ margin: '0 0 12px 0', fontSize: '0.76rem', color: '#47433c' }}>
              {localized.title}
            </p>
            <div className="scanned-facsimile-lines" aria-hidden="true">
              <div className="scanned-line-bar" style={{ width: '94%' }} />
              <div className="scanned-line-bar" style={{ width: '88%' }} />
              <div className="scanned-line-bar" style={{ width: '96%' }} />
              <div className="scanned-line-bar" style={{ width: '72%' }} />
              <div className="scanned-line-bar" style={{ width: '91%', marginTop: 8 }} />
              <div className="scanned-line-bar" style={{ width: '84%' }} />
              <div className="scanned-line-bar" style={{ width: '63%' }} />
            </div>
            <p className="scanned-note-caption">
              Native Chrome PDF Viewer active. Text selection unavailable because no embedded UTF-8
              text layer exists (4 chars/page detected).
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
