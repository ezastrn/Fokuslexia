import { useState } from 'react';
import { ArchitectureIcon, ShieldLocalIcon } from '../components/Icons';

type MilestoneFilter = 'all' | 'completed' | 'mv3' | 'final-day';

interface MilestoneGroup {
  id: Exclude<MilestoneFilter, 'all'>;
  title: string;
  timeframe: string;
  badgeText: string;
  badgeClass: string;
  items: { heading: string; detail: string }[];
}

const MILESTONE_GROUPS: MilestoneGroup[] = [
  {
    id: 'completed',
    title: 'Completed Semifinal Artifacts',
    timeframe: 'Live in this v0.1 Interactive Web Prototype',
    badgeText: 'Built & Verifiable',
    badgeClass: 'micro-badge-lime',
    items: [
      {
        heading: 'Dual-Layer Calm Bento UI & WCAG 2.2 SC 1.4.12 Engine',
        detail: 'Scoped --fx-* custom properties, 4 AAA reading themes, bundled SIL OFL Lexend & OpenDyslexic fonts.',
      },
      {
        heading: 'ReadingProfile Persistence & 3 Evidence-Based Presets',
        detail: 'Exact Proposal Section 4.3 schema saved in localStorage (1:1 parity with chrome.storage.local).',
      },
      {
        heading: 'Interactive Focus Mode (Paragraph & Range.getClientRects Line Mode)',
        detail: 'Dynamic ResizeObserver recalculation with ArrowUp/Down, J/K, pointer, and Escape support.',
      },
      {
        heading: 'Before/Split/After Reader Studio & Module 5 Fallback Demo',
        detail: '3 synthetic Indonesian everyday-service fixtures (BPJS Web, DJP Text PDF, Scanned PDF) plus local RAM paste lab.',
      },
    ],
  },
  {
    id: 'mv3',
    title: 'Planned Chrome MV3 Extension Build',
    timeframe: 'Target Build Window: Dec 1-16, 2026',
    badgeText: 'Planned Build',
    badgeClass: 'micro-badge-lavender',
    items: [
      {
        heading: 'Manifest V3 Extension Package & Popup Shell',
        detail: 'manifest.json v3 with activeTab + storage permissions only and zero host-wide data collection.',
      },
      {
        heading: 'Pipeline A: Isolated Shadow DOM Content Script',
        detail: 'Injects Fokuslexia Reader View onto live third-party web articles without leaking host CSS.',
      },
      {
        heading: 'Pipeline B: Bundled Local pdf.js in pdf-reader.html',
        detail: 'Intercepts text-based PDFs locally via bundled PDF.js text layer extraction and applies the same ReadingProfile.',
      },
      {
        heading: '1:1 Migration from localStorage to chrome.storage.local',
        detail: 'Persists ReadingProfile across tabs offline with instant keyboard shortcut commands.',
      },
    ],
  },
  {
    id: 'final-day',
    title: '3 Planned Final Day Tasks',
    timeframe: 'Target Date: Dec 19, 2026',
    badgeText: 'Final Polish',
    badgeClass: 'micro-badge-neutral',
    items: [
      {
        heading: '1. Cross-Site MV3 Regression & Accessibility Verification',
        detail: 'Validate Shadow DOM isolation, WCAG contrast, and keyboard navigation on Indonesian public portals.',
      },
      {
        heading: '2. Module 5 Scanned PDF Real-World Stress Test',
        detail: 'Confirm clean non-blocking fallback across scanned government circulars and complex multi-column forms.',
      },
      {
        heading: '3. Final 1080p Live Extension Demo & Release Tag',
        detail: 'Package reproducible unpacked extension build and publish signed v1.0 release notes for STACK 2026 judging.',
      },
    ],
  },
];

export function ArchitectureStatusView() {
  const [filter, setFilter] = useState<MilestoneFilter>('all');

  const visibleGroups =
    filter === 'all' ? MILESTONE_GROUPS : MILESTONE_GROUPS.filter((group) => group.id === filter);

  return (
    <>
      <section className="page-header">
        <div className="page-title-block">
          <h1 className="page-title">Architecture &amp; Build Status</h1>
          <p className="page-subtitle">
            Transparent separation between this interactive browser prototype and the planned Chrome Manifest V3 extension build.
          </p>
        </div>

        <div className="segmented-control" role="group" aria-label="Filter milestone categories">
          {(
            [
              { id: 'all', label: 'All Stages' },
              { id: 'completed', label: 'Completed Now' },
              { id: 'mv3', label: 'MV3 (Dec 1-16)' },
              { id: 'final-day', label: 'Final Day (Dec 19)' },
            ] as { id: MilestoneFilter; label: string }[]
          ).map((option) => (
            <button
              key={option.id}
              type="button"
              className={`segmented-btn ${filter === option.id ? 'is-active' : ''}`}
              aria-pressed={filter === option.id}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </section>

      <div className="bento-grid">
        <section className="bento-col-12" aria-label="Milestone roadmap">
          <div className={`milestone-grid ${visibleGroups.length === 1 ? 'is-filtered-single' : ''}`}>
            {visibleGroups.map((group) => (
              <article key={group.id} className="bento-card milestone-card">
                <div className="milestone-card-top">
                  <span className={`micro-badge ${group.badgeClass}`}>{group.badgeText}</span>
                  <div>
                    <h2 className="card-title">{group.title}</h2>
                    <p className="card-subtitle">{group.timeframe}</p>
                  </div>
                </div>

                <ul className="milestone-list">
                  {group.items.map((item) => (
                    <li key={item.heading} className="milestone-item">
                      <strong>{item.heading}</strong>
                      <span>{item.detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="bento-card-dark bento-col-7" data-dark-surface="" aria-labelledby="dual-pipeline-heading">
          <div className="card-header">
            <div className="card-title-group">
              <span className="card-icon-badge" aria-hidden="true">
                <ArchitectureIcon />
              </span>
              <div>
                <h2 id="dual-pipeline-heading" className="card-title">
                  Dual-Pipeline Shared Profile Architecture
                </h2>
                <p className="card-subtitle">
                  One ReadingProfile schema powers both HTML articles and text-based PDFs without server processing.
                </p>
              </div>
            </div>
            <span className="micro-badge micro-badge-lime">1:1 Schema Parity</span>
          </div>

          <div className="pipeline-table-wrap fx-scroll">
            <table className="pipeline-table">
              <thead>
                <tr>
                  <th scope="col">Pipeline</th>
                  <th scope="col">Target Format</th>
                  <th scope="col">Prototype Simulation</th>
                  <th scope="col">Chrome MV3 Target</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Pipeline A</strong>
                  </td>
                  <td>HTML Web Articles</td>
                  <td>Scoped [data-fx-surface] container</td>
                  <td>Closed Shadow DOM reader injection</td>
                </tr>
                <tr>
                  <td>
                    <strong>Pipeline B</strong>
                  </td>
                  <td>Text-Based PDFs</td>
                  <td>Simulated pdf-reader.html reflow</td>
                  <td>Local bundled PDF.js text extractor</td>
                </tr>
                <tr>
                  <td>
                    <strong>Module 5 Gate</strong>
                  </td>
                  <td>Scanned / Complex PDFs</td>
                  <td>&lt; 20 chars/pg or &gt; 35% variance</td>
                  <td>Non-blocking return to Native Viewer</td>
                </tr>
                <tr>
                  <td>
                    <strong>Profile Store</strong>
                  </td>
                  <td>ReadingProfile JSON</td>
                  <td>window.localStorage</td>
                  <td>chrome.storage.local (on-device)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="bento-card bento-col-5" aria-labelledby="privacy-guarantee-heading">
          <div className="card-header">
            <div className="card-title-group">
              <span className="card-icon-badge" aria-hidden="true">
                <ShieldLocalIcon />
              </span>
              <h2 id="privacy-guarantee-heading" className="card-title">
                100% On-Device Privacy Audit
              </h2>
            </div>
            <span className="micro-badge micro-badge-lime">Rp 0 Forever</span>
          </div>

          <p className="prose-card-copy">
            Fokuslexia runs entirely inside the user&apos;s browser. Open Chrome DevTools Network tab
            after initial page load to confirm zero third-party API, analytics, or font CDN calls.
          </p>

          <div className="privacy-audit-grid">
            <div className="privacy-audit-tile">
              <div className="privacy-audit-label-row">
                <span className="privacy-audit-label">External APIs</span>
                <span className="privacy-audit-dot is-lime" aria-hidden="true" />
              </div>
              <span className="privacy-audit-value tabular-nums">0</span>
            </div>
            <div className="privacy-audit-tile">
              <div className="privacy-audit-label-row">
                <span className="privacy-audit-label">Font CDNs</span>
                <span className="privacy-audit-dot is-lime" aria-hidden="true" />
              </div>
              <span className="privacy-audit-value tabular-nums">0</span>
            </div>
            <div className="privacy-audit-tile">
              <div className="privacy-audit-label-row">
                <span className="privacy-audit-label">User Accounts</span>
                <span className="privacy-audit-dot is-lavender" aria-hidden="true" />
              </div>
              <span className="privacy-audit-value">None</span>
            </div>
            <div className="privacy-audit-tile">
              <div className="privacy-audit-label-row">
                <span className="privacy-audit-label">Pricing Tier</span>
                <span className="privacy-audit-dot is-ink" aria-hidden="true" />
              </div>
              <span className="privacy-audit-value">Free (Rp 0)</span>
            </div>
          </div>

          <p className="privacy-audit-footnote">
            Explicitly out of scope for v0.1: OCR for image-only scanned PDFs, external LLM text
            summarization, cloud sync accounts, and live third-party tab injection prior to the Dec
            1-16 MV3 build.
          </p>
        </section>
      </div>
    </>
  );
}
