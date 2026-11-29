import type { ActivePipelineId } from './profile';

export type SampleDocumentId = 'bpjs-web' | 'djp-pdf' | 'scanned-pdf';
export type DocumentLanguage = 'id' | 'en';
export type DocumentKind = 'web-article' | 'text-pdf' | 'scanned-pdf';

export interface SemanticBlock {
  id: string;
  tag: 'h2' | 'p' | 'li';
  text: string;
}

export interface LocalizedDocumentContent {
  title: string;
  sourceLabel: string;
  documentCode: string;
  summaryNote: string;
  clutterWidgets: {
    tickerText: string;
    sidebarTitle: string;
    sidebarLinks: string[];
    promoBannerTitle: string;
    promoBannerBody: string;
  };
  blocks: SemanticBlock[];
}

export interface PdfHeuristicMetrics {
  charsPerPage: number;
  columnVariancePercent: number;
  pageCount: number;
  hasTextLayer: boolean;
}

export interface PdfHeuristicEvaluation {
  canReflowSafely: boolean;
  densityPass: boolean;
  columnVariancePass: boolean;
  failedReasons: string[];
  bannerMessage: string;
}

export interface SyntheticDocument {
  id: SampleDocumentId;
  shortLabel: string;
  pillLabel: string;
  kind: DocumentKind;
  pipeline: ActivePipelineId;
  simulatedUrl: string;
  syntheticBadge: string;
  pdfMetrics?: PdfHeuristicMetrics;
  content: Record<DocumentLanguage, LocalizedDocumentContent>;
}
