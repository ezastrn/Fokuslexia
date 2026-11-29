import { useState } from 'react';
import { AppShell, type NavViewId } from './components/AppShell';
import { SYNTHETIC_DOCUMENTS } from './data/syntheticDocuments';
import { useReadingProfile } from './hooks/useReadingProfile';
import type { DocumentLanguage, SampleDocumentId } from './types/documents';
import { ArchitectureStatusView } from './views/ArchitectureStatusView';
import { PdfFallbackDemoView } from './views/PdfFallbackDemoView';
import { ReaderStudioView } from './views/ReaderStudioView';
import { TypographyLabView } from './views/TypographyLabView';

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
      ) : null}

      {activeView === 'lab' ? (
        <TypographyLabView
          profile={profile}
          activePresetId={activePresetId}
          wcag={wcag}
          storageAvailable={storageAvailable}
          onUpdateField={updateField}
          onApplyPreset={applyPreset}
          onResetProfile={resetProfile}
        />
      ) : null}

      {activeView === 'pdf-fallback' ? (
        <PdfFallbackDemoView
          profile={profile}
          docLang={docLang}
          onExitFocus={() => updateField('focusMode', 'off')}
        />
      ) : null}

      {activeView === 'architecture' ? <ArchitectureStatusView /> : null}
    </AppShell>
  );
}
