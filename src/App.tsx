import { useState } from 'react';
import { AppShell, type NavViewId } from './components/AppShell';
import { SYNTHETIC_DOCUMENTS } from './data/syntheticDocuments';
import { useReadingProfile } from './hooks/useReadingProfile';
import type { DocumentLanguage, SampleDocumentId } from './types/documents';
import { ReaderStudioView } from './views/ReaderStudioView';

export function App() {
  const [activeView, setActiveView] = useState<NavViewId>('studio');
  const [selectedDocId, setSelectedDocId] = useState<SampleDocumentId>('bpjs-web');
  const [docLang, setDocLang] = useState<DocumentLanguage>('id');
  const {
    profile,
    activePresetId,
    activePresetLabel,
    wcag,
    storageAvailable,
    updateField,
    applyPreset,
    resetProfile,
  } = useReadingProfile();

  const handleSelectSample = (id: SampleDocumentId) => {
    setSelectedDocId(id);
    if (activeView !== 'studio') {
      setActiveView('studio');
    }
  };

  return (
    <AppShell
      activeView={activeView}
      onSelectView={setActiveView}
      activeProfileLabel={activePresetLabel}
      utilityRight={
        <div className="segmented-control" role="group" aria-label="Synthetic sample documents">
          {SYNTHETIC_DOCUMENTS.map((doc) => (
            <button
              key={doc.id}
              type="button"
              className={`segmented-btn ${selectedDocId === doc.id ? 'is-active' : ''}`}
              aria-pressed={selectedDocId === doc.id}
              onClick={() => handleSelectSample(doc.id)}
            >
              {doc.shortLabel}
            </button>
          ))}
        </div>
      }
    >
      {activeView === 'studio' ? (
        <ReaderStudioView
          selectedDocId={selectedDocId}
          docLang={docLang}
          onToggleLanguage={setDocLang}
          profile={profile}
          activePresetId={activePresetId}
          wcag={wcag}
          storageAvailable={storageAvailable}
          onUpdateField={updateField}
          onApplyPreset={applyPreset}
          onResetProfile={resetProfile}
          onOpenPdfFallbackDemo={() => setActiveView('pdf-fallback')}
        />
      ) : (
        <section className="bento-card" style={{ marginTop: 8 }}>
          <h1 className="page-title" style={{ marginBottom: 8 }}>
            {activeView === 'lab'
              ? 'Focus & Typography Lab'
              : activeView === 'pdf-fallback'
                ? 'PDF Fallback Demo'
                : 'Architecture & Build Status'}
          </h1>
          <p className="page-subtitle" style={{ marginBottom: 14 }}>
            Dedicated view arriving in Action 7. Return to Reader Studio to test Before/Split/After
            comparison and Module 5 fallback right now.
          </p>
          <button type="button" className="primary-dark-btn" onClick={() => setActiveView('studio')}>
            Open Reader Studio
          </button>
        </section>
      )}
    </AppShell>
  );
}
