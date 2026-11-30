import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArchitectureIcon,
  BrandLogo,
  CloseIcon,
  KeyboardIcon,
  MenuIcon,
  PdfFallbackIcon,
  ReaderIcon,
  ShieldLocalIcon,
  SlidersIcon,
} from './Icons';
import { ModalDialog } from './ModalDialog';

export type NavViewId = 'studio' | 'lab' | 'pdf-fallback' | 'architecture';

interface NavItem {
  id: NavViewId;
  label: string;
  badge?: string;
  icon: ReactNode;
}

interface AppShellProps {
  activeView: NavViewId;
  onSelectView: (view: NavViewId) => void;
  activeProfileLabel: string;
  utilityRight?: ReactNode;
  children: ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'studio', label: 'Reader Studio', badge: '3', icon: <ReaderIcon /> },
  { id: 'lab', label: 'Focus & Typography Lab', icon: <SlidersIcon /> },
  { id: 'pdf-fallback', label: 'PDF Fallback Demo', icon: <PdfFallbackIcon /> },
  { id: 'architecture', label: 'Architecture & Status', icon: <ArchitectureIcon /> },
];

export function AppShell({
  activeView,
  onSelectView,
  activeProfileLabel,
  utilityRight,
  children,
}: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);

  // Close mobile drawer on Escape and restore focus to the menu button.
  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        menuTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const handleSelectNav = (view: NavViewId) => {
    onSelectView(view);
    if (drawerOpen) {
      setDrawerOpen(false);
      menuTriggerRef.current?.focus();
    }
  };

  return (
    <div className="app-frame">
      <a href="#main-workspace" className="skip-link">
        Skip to main workspace
      </a>

      <div
        className={`drawer-backdrop ${drawerOpen ? 'is-open' : ''}`}
        aria-hidden="true"
        onClick={() => {
          setDrawerOpen(false);
          menuTriggerRef.current?.focus();
        }}
      />

      <aside
        className={`sidebar fx-scroll ${drawerOpen ? 'is-open' : ''}`}
        data-dark-surface=""
        aria-label="Primary workspace navigation"
      >
        <div className="sidebar-top">
          <div className="brand-header">
            <div className="brand-mark-group">
              <BrandLogo />
              <div className="brand-wordmark-wrap">
                <span className="brand-wordmark">Fokuslexia</span>
                <span className="brand-version">v0.1 Prototype</span>
              </div>
            </div>
            <button
              type="button"
              className="sidebar-close-btn"
              aria-label="Close navigation menu"
              onClick={() => {
                setDrawerOpen(false);
                menuTriggerRef.current?.focus();
              }}
            >
              <CloseIcon />
            </button>
          </div>

          <nav aria-label="Workspace views">
            <div className="sidebar-nav">
              {NAV_ITEMS.map((item) => {
                const isActive = item.id === activeView;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`nav-item ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSelectNav(item.id)}
                  >
                    <span className="nav-item-leading">
                      {item.icon}
                      <span className="nav-item-label">{item.label}</span>
                    </span>
                    {item.badge ? (
                      <span className="nav-count-badge tabular-nums" aria-label={`${item.badge} synthetic samples`}>
                        {item.badge}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </nav>
        </div>

        <section className="privacy-card" aria-labelledby="privacy-card-heading">
          <div className="privacy-card-header">
            <ShieldLocalIcon />
            <h2 id="privacy-card-heading" className="privacy-card-title">
              100% Free &amp; Local
            </h2>
          </div>
          <p className="privacy-card-body">
            Zero server upload. All reading profiles stay on your device.
          </p>
          <div className="privacy-card-motif tabular-nums">
            <span>0 API calls</span>
            <span aria-hidden="true">·</span>
            <span>On-device only</span>
          </div>
          <button
            type="button"
            className="privacy-card-btn"
            onClick={() => setPrivacyOpen(true)}
          >
            Inspect Privacy
          </button>
        </section>
      </aside>

      <div className="workspace-canvas">
        <header className="utility-bar">
          <div className="utility-left">
            <button
              ref={menuTriggerRef}
              type="button"
              className="mobile-menu-btn"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </button>

            <div className="utility-identity" aria-label="Prototype transparency status">
              <span className="utility-avatar" aria-hidden="true">
                <ShieldLocalIcon width={19} height={19} />
              </span>
              <div className="utility-identity-copy">
                <div className="utility-identity-top">
                  <span className="utility-identity-name">Interactive UI Prototype</span>
                  <span className="status-pill-tag">{activeProfileLabel}</span>
                </div>
                <span className="utility-identity-sub">
                  Semifinal Preview · Chrome MV3 Build Planned Dec 1-16
                </span>
              </div>
            </div>
          </div>

          <div className="utility-right">
            {utilityRight}
            <button
              type="button"
              className="icon-circle-btn"
              aria-label="Keyboard shortcuts guide"
              title="Keyboard shortcuts"
              onClick={() => setShortcutsOpen(true)}
            >
              <KeyboardIcon />
            </button>
          </div>
        </header>

        <main id="main-workspace" className="workspace-main" tabIndex={-1}>
          {children}
        </main>

        <footer className="workspace-footer">
          <span>
            Fokuslexia Semifinal Interactive Prototype (STACK 2026, Case 2) · Team NICHE PEOPLE
          </span>
          <span className="tabular-nums">
            Local execution only · 0 external API or CDN font requests
          </span>
        </footer>
      </div>

      <ModalDialog
        open={privacyOpen}
        title="Zero-Server Privacy Verification"
        onClose={() => setPrivacyOpen(false)}
      >
        <p className="modal-intro">
          Fokuslexia is permanently free (Rp 0) with no accounts, no paywalls, and no remote servers.
        </p>
        <ul className="modal-list">
          <li className="modal-list-item">
            <strong>External API calls</strong>
            <span className="micro-badge micro-badge-lime tabular-nums">0 Requests</span>
          </li>
          <li className="modal-list-item">
            <strong>Bundled reader fonts</strong>
            <span className="micro-badge micro-badge-neutral">Local SIL OFL 1.1 (/public/fonts)</span>
          </li>
          <li className="modal-list-item">
            <strong>Profile persistence</strong>
            <span className="micro-badge micro-badge-lavender">localStorage (maps 1:1 to chrome.storage.local)</span>
          </li>
          <li className="modal-list-item">
            <strong>Document &amp; pasted text</strong>
            <span>Processed strictly in browser RAM; never transmitted or persisted remotely.</span>
          </li>
        </ul>
      </ModalDialog>

      <ModalDialog
        open={shortcutsOpen}
        title="Keyboard Navigation & Focus Shortcuts"
        onClose={() => setShortcutsOpen(false)}
      >
        <p className="modal-intro">
          All Focus Mode reading controls and workspace controls support full keyboard operation.
        </p>
        <ul className="modal-list">
          <li className="modal-list-item">
            <span>Move focus to next line or paragraph</span>
            <span className="kbd-chip">ArrowDown / J</span>
          </li>
          <li className="modal-list-item">
            <span>Move focus to previous line or paragraph</span>
            <span className="kbd-chip">ArrowUp / K</span>
          </li>
          <li className="modal-list-item">
            <span>Exit active Focus Mode or close open dialog</span>
            <span className="kbd-chip">Esc</span>
          </li>
          <li className="modal-list-item">
            <span>Navigate all controls in visual order</span>
            <span className="kbd-chip">Tab / Shift+Tab</span>
          </li>
        </ul>
      </ModalDialog>
    </div>
  );
}
