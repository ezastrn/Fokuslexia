import type { SampleDocumentId, SyntheticDocument } from '../types/documents';

export const SYNTHETIC_DOCUMENTS: SyntheticDocument[] = [
  {
    id: 'bpjs-web',
    shortLabel: 'BPJS Web',
    pillLabel: 'Web: BPJS Guide',
    kind: 'web-article',
    pipeline: 'pipeline-a-html',
    simulatedUrl: 'https://layanan-publik.example.id/panduan/verifikasi-klaim-3x24-jam',
    syntheticBadge: 'Synthetic Everyday-Service HTML Example',
    content: {
      id: {
        title: 'Prosedur Verifikasi Klaim Rawat Inap dan Batas Waktu 3x24 Jam Hari Kerja',
        sourceLabel: 'Portal Informasi Layanan Kesehatan (Contoh Sintetis)',
        documentCode: 'SYN-HTML-01',
        summaryNote:
          'Synthetic Indonesian public-service web article demonstrating cluttered portal layout versus calm Pipeline A Shadow DOM reflow.',
        clutterWidgets: {
          tickerText:
            'INFO LAYANAN: Pembaruan jadwal loket administrasi hari kerja 08.00-15.00 WIB | Siapkan dokumen identitas asli sebelum antrean | Cek status kepesertaan aktif secara berkala',
          sidebarTitle: 'Tautan Portal & Berita Terkait',
          sidebarLinks: [
            'Formulir Perubahan Fasilitas Kesehatan Tingkat Pertama',
            'Daftar Prosedur Rujukan Berjenjang Rawat Jalan',
            'Pengumuman Jadwal Pemeliharaan Sistem Antrean Daring',
            'Panduan Aktivasi Ulang Kepesertaan Non-Aktif',
            'Rekap Pertanyaan Administrasi Loket Rumah Sakit',
          ],
          promoBannerTitle: 'PENGUMUMAN ADMINISTRASI BERKALA',
          promoBannerBody:
            'Pastikan nomor identitas kependudukan dan kartu kepesertaan telah padan sebelum mendatangi meja pendaftaran instalasi gawat darurat maupun loket rawat inap.',
        },
        blocks: [
          {
            id: 'bpjs-1',
            tag: 'p',
            text: 'Peserta jaminan kesehatan yang menjalani rawat inap melalui instalasi gawat darurat maupun rujukan resmi wajib menyelesaikan kelengkapan berkas administrasi di meja pendaftaran rumah sakit paling lambat 3x24 jam hari kerja sejak pasien masuk ruang perawatan, atau sebelum pasien dipulangkan apabila masa perawatan berlangsung lebih singkat.',
          },
          {
            id: 'bpjs-2',
            tag: 'h2',
            text: '1. Dokumen Wajib untuk Penerbitan Surat Eligibilitas Peserta (SEP)',
          },
          {
            id: 'bpjs-3',
            tag: 'li',
            text: 'Kartu identitas kependudukan asli (KTP elektronik atau Kartu Keluarga bagi peserta yang belum memiliki KTP) untuk mencocokkan nomor induk kependudukan dengan basis data aktif.',
          },
          {
            id: 'bpjs-4',
            tag: 'li',
            text: 'Bukti kepesertaan jaminan kesehatan aktif dalam bentuk kartu fisik maupun tampilan identitas digital resmi yang menunjukkan status iuran tidak tertunggak.',
          },
          {
            id: 'bpjs-5',
            tag: 'li',
            text: 'Surat pengantar rujukan dari fasilitas kesehatan tingkat pertama, kecuali bagi pasien yang masuk melalui kriteria kegawatdaruratan medis yang ditetapkan dokter jaga.',
          },
          {
            id: 'bpjs-6',
            tag: 'h2',
            text: '2. Pengecualian Rujukan pada Kondisi Gawat Darurat',
          },
          {
            id: 'bpjs-7',
            tag: 'p',
            text: 'Pada situasi gawat darurat yang mengancam nyawa atau berisiko menimbulkan kecacatan permanen, pasien dapat langsung ditangani di rumah sakit terdekat tanpa surat rujukan terlebih dahulu. Keluarga pasien tetap perlu melapor ke loket verifikasi untuk penerbitan SEP dalam rentang 3x24 jam hari kerja.',
          },
          {
            id: 'bpjs-8',
            tag: 'h2',
            text: '3. Konsekuensi Keterlambatan dan Tindak Lanjut Administrasi',
          },
          {
            id: 'bpjs-9',
            tag: 'p',
            text: 'Apabila berkas verifikasi tidak dilengkapi melewati batas waktu 3x24 jam hari kerja atau hingga pasien dinyatakan pulang oleh dokter penanggung jawab, rumah sakit berhak mencatat pasien sebagai pasien umum sesuai ketentuan layanan. Jika terdapat kendala aktivasi status kepesertaan, keluarga segera menghubungi petugas informasi rumah sakit sebelum menandatangani rincian biaya akhir.',
          },
        ],
      },
      en: {
        title: 'Inpatient Claim Verification Procedure and the 3x24 Working-Hour Deadline',
        sourceLabel: 'Public Health Service Information Portal (Synthetic Example)',
        documentCode: 'SYN-HTML-01 (EN)',
        summaryNote:
          'English translation of the synthetic Indonesian public-service article for STACK 2026 review.',
        clutterWidgets: {
          tickerText:
            'SERVICE NOTICE: Weekday administrative desk hours 08:00-15:00 | Bring original ID before queuing | Verify active membership status regularly',
          sidebarTitle: 'Portal Links & Related Notices',
          sidebarLinks: [
            'Primary Clinic Transfer Request Form',
            'Tiered Outpatient Referral Procedure List',
            'Online Queue System Maintenance Schedule',
            'Inactive Membership Reactivation Guide',
            'Hospital Registration Desk FAQ Archive',
          ],
          promoBannerTitle: 'PERIODIC ADMINISTRATIVE NOTICE',
          promoBannerBody:
            'Confirm that your national ID number matches your health membership record before visiting the emergency registration or inpatient counter.',
        },
        blocks: [
          {
            id: 'bpjs-1',
            tag: 'p',
            text: 'Health insurance members admitted for inpatient care through an emergency room or formal referral must complete administrative verification at the hospital registration desk within 3x24 working hours of admission, or before discharge if the hospital stay is shorter.',
          },
          {
            id: 'bpjs-2',
            tag: 'h2',
            text: '1. Required Documents for Participant Eligibility Letter (SEP)',
          },
          {
            id: 'bpjs-3',
            tag: 'li',
            text: 'Original national identity document (electronic ID card or Family Card for dependents without an ID) to confirm national ID synchronization.',
          },
          {
            id: 'bpjs-4',
            tag: 'li',
            text: 'Proof of active health coverage via physical card or official digital membership display showing no overdue contributions.',
          },
          {
            id: 'bpjs-5',
            tag: 'li',
            text: 'Referral letter from a primary care clinic, unless the attending physician classifies the admission under medical emergency criteria.',
          },
          {
            id: 'bpjs-6',
            tag: 'h2',
            text: '2. Referral Exception for Medical Emergencies',
          },
          {
            id: 'bpjs-7',
            tag: 'p',
            text: 'In life-threatening emergencies or conditions risking permanent disability, patients receive immediate care at the nearest hospital without a prior referral letter. Family members must still report to the hospital verification counter within 3x24 working hours to issue the SEP.',
          },
          {
            id: 'bpjs-8',
            tag: 'h2',
            text: '3. Late Verification Consequences and Follow-Up',
          },
          {
            id: 'bpjs-9',
            tag: 'p',
            text: 'If verification files remain incomplete past 3x24 working hours or past formal discharge approval, the hospital may classify the episode as self-pay under standard billing policy. When membership reactivation issues occur, contact the hospital information officer before signing final discharge billing sheets.',
          },
        ],
      },
    },
  },
  {
    id: 'djp-pdf',
    shortLabel: 'DJP PDF',
    pillLabel: 'PDF: DJP Circular',
    kind: 'text-pdf',
    pipeline: 'pipeline-b-pdf',
    simulatedUrl: 'chrome-extension://fokuslexia/pdf-reader.html?src=panduan-spt-1770s-sintetis.pdf',
    syntheticBadge: 'Synthetic Text-Based PDF Example',
    pdfMetrics: {
      charsPerPage: 1640,
      columnVariancePercent: 14,
      pageCount: 2,
      hasTextLayer: true,
    },
    content: {
      id: {
        title: 'Panduan Ringkas Pelaporan SPT Tahunan Orang Pribadi (Formulir 1770 S & 1770 SS)',
        sourceLabel: 'Surat Edaran Edukasi Pajak (PDF Teks Sintetis)',
        documentCode: 'SYN-PDF-02',
        summaryNote:
          'Synthetic fixed-layout Indonesian tax PDF demonstrating Pipeline B linear reflow inside simulated pdf-reader.html.',
        clutterWidgets: {
          tickerText: 'panduan-spt-1770s-sintetis.pdf (2 pages) · 100% Fixed A4 Layout',
          sidebarTitle: 'PDF Metadata',
          sidebarLinks: [
            'Text Layer: Embedded UTF-8 (1,640 chars/page)',
            'Column Variance: 14% (Safe <= 35%)',
          ],
          promoBannerTitle: 'SURAT EDARAN EDUKASI PAJAK (CONTOH SINTETIS)',
          promoBannerBody: 'Nomor: SE-SYN/2026/02 · Tata Letak A4 Dua Kolom Padat',
        },
        blocks: [
          {
            id: 'djp-1',
            tag: 'p',
            text: 'Wajib Pajak Orang Pribadi yang telah memiliki Nomor Pokok Wajib Pajak (NPWP) berstatus aktif berkewajiban menyampaikan Surat Pemberitahuan (SPT) Tahunan Pajak Penghasilan paling lambat 3 bulan setelah akhir tahun pajak, yaitu tanggal 31 Maret setiap tahun berjalan.',
          },
          {
            id: 'djp-2',
            tag: 'h2',
            text: '1. Pemilihan Jenis Formulir Pelaporan',
          },
          {
            id: 'djp-3',
            tag: 'li',
            text: 'Formulir 1770 SS digunakan oleh karyawan dengan penghasilan bruto tidak melebihi Rp60.000.000 per tahun dari satu atau lebih pemberi kerja tanpa penghasilan usaha bebas.',
          },
          {
            id: 'djp-4',
            tag: 'li',
            text: 'Formulir 1770 S digunakan oleh karyawan dengan penghasilan bruto di atas Rp60.000.000 per tahun, atau yang memiliki penghasilan tambahan dalam negeri bukan dari kegiatan usaha.',
          },
          {
            id: 'djp-5',
            tag: 'h2',
            text: '2. Dokumen Persiapan Sebelum Mengisi e-Filing',
          },
          {
            id: 'djp-6',
            tag: 'li',
            text: 'Bukti Pemotongan Pajak Formulir 1721-A1 (pegawai swasta) atau 1721-A2 (aparatur sipil negara) yang diterbitkan oleh pemberi kerja.',
          },
          {
            id: 'djp-7',
            tag: 'li',
            text: 'Nomor EFIN aktif dan alamat surat elektronik yang terdaftar untuk menerima kode verifikasi pengiriman bukti penerimaan elektronik (BPE).',
          },
          {
            id: 'djp-8',
            tag: 'li',
            text: 'Daftar ringkas harta pada akhir tahun pajak serta sisa kewajiban atau utang berjalan sesuai catatan pribadi wajib pajak.',
          },
          {
            id: 'djp-9',
            tag: 'h2',
            text: '3. Ketentuan Sanksi Administrasi Keterlambatan',
          },
          {
            id: 'djp-10',
            tag: 'p',
            text: 'Penyampaian SPT Tahunan Orang Pribadi yang melewati batas tanggal 31 Maret dikenakan sanksi administrasi berupa denda sesuai ketentuan perpajakan yang berlaku. Wajib pajak disarankan menyimpan salinan Bukti Penerimaan Elektronik (BPE) secara lokal setelah proses pengiriman selesai.',
          },
        ],
      },
      en: {
        title: 'Annual Individual Tax Return Filing Guide (Forms 1770 S & 1770 SS)',
        sourceLabel: 'Tax Education Circular (Synthetic Text PDF)',
        documentCode: 'SYN-PDF-02 (EN)',
        summaryNote:
          'English translation of the synthetic Indonesian text-based PDF circular.',
        clutterWidgets: {
          tickerText: 'panduan-spt-1770s-sintetis.pdf (2 pages) · 100% Fixed A4 Layout',
          sidebarTitle: 'PDF Metadata',
          sidebarLinks: [
            'Text Layer: Embedded UTF-8 (1,640 chars/page)',
            'Column Variance: 14% (Safe <= 35%)',
          ],
          promoBannerTitle: 'TAX EDUCATION CIRCULAR (SYNTHETIC EXAMPLE)',
          promoBannerBody: 'Ref: SE-SYN/2026/02 · Dense Fixed A4 Two-Column Layout',
        },
        blocks: [
          {
            id: 'djp-1',
            tag: 'p',
            text: 'Individual taxpayers holding an active Tax Identification Number (NPWP) must submit their Annual Income Tax Return (SPT Tahunan) no later than 3 months after the end of the tax year, corresponding to March 31 each calendar year.',
          },
          {
            id: 'djp-2',
            tag: 'h2',
            text: '1. Selecting the Appropriate Filing Form',
          },
          {
            id: 'djp-3',
            tag: 'li',
            text: 'Form 1770 SS applies to salaried employees whose annual gross income does not exceed IDR 60,000,000 from one or more employers without independent business income.',
          },
          {
            id: 'djp-4',
            tag: 'li',
            text: 'Form 1770 S applies to salaried employees whose annual gross income exceeds IDR 60,000,000, or who earn additional domestic non-business income.',
          },
          {
            id: 'djp-5',
            tag: 'h2',
            text: '2. Required Preparation Before Starting e-Filing',
          },
          {
            id: 'djp-6',
            tag: 'li',
            text: 'Withholding Tax Slip Form 1721-A1 (private-sector employees) or Form 1721-A2 (civil servants) issued by the employer.',
          },
          {
            id: 'djp-7',
            tag: 'li',
            text: 'Active EFIN number and registered email address to receive the verification token for Electronic Filing Receipt (BPE) confirmation.',
          },
          {
            id: 'djp-8',
            tag: 'li',
            text: 'Year-end summary list of personal assets and remaining liabilities based on personal financial records.',
          },
          {
            id: 'djp-9',
            tag: 'h2',
            text: '3. Administrative Late-Filing Notice',
          },
          {
            id: 'djp-10',
            tag: 'p',
            text: 'Individual annual tax returns filed after March 31 are subject to statutory administrative late-filing penalties. Taxpayers should save a local copy of their Electronic Filing Receipt (BPE) immediately after confirmation.',
          },
        ],
      },
    },
  },
  {
    id: 'scanned-pdf',
    shortLabel: 'Scanned PDF',
    pillLabel: 'Scanned PDF',
    kind: 'scanned-pdf',
    pipeline: 'module-5-fallback',
    simulatedUrl: 'file:///local/surat-edaran-pindaian-raster-sintetis.pdf',
    syntheticBadge: 'Synthetic Image-Only Scanned PDF Example',
    pdfMetrics: {
      charsPerPage: 4,
      columnVariancePercent: 62,
      pageCount: 1,
      hasTextLayer: false,
    },
    content: {
      id: {
        title: 'Surat Edaran Layanan Administrasi Kependudukan (Salinan Pindaian Raster)',
        sourceLabel: 'Dokumen Pindaian Gambar Saja (Contoh Sintetis Module 5)',
        documentCode: 'SYN-SCAN-03',
        summaryNote:
          'Synthetic image-only scanned PDF with 4 extracted chars/page that triggers Module 5 non-blocking fallback without garbled text.',
        clutterWidgets: {
          tickerText: 'surat-edaran-pindaian-raster-sintetis.pdf (1 page · Raster Image Only)',
          sidebarTitle: 'Module 5 Heuristic Gate',
          sidebarLinks: [
            'Extracted Text Density: 4 chars/page (< 20 threshold)',
            'Column X-Variance: 62% (> 35% threshold)',
          ],
          promoBannerTitle: 'PEMERINTAH KOTA CONTOH SINTETIS - SALINAN PINDAIAN',
          promoBannerBody: 'Lampiran raster 150 DPI tanpa lapisan teks digital (No OCR in v0.1).',
        },
        blocks: [
          {
            id: 'scan-1',
            tag: 'p',
            text: 'Dokumen ini adalah contoh simulasi PDF hasil pindaian gambar saja (image-only raster scan) yang tidak memiliki lapisan teks digital untuk diekstrak secara aman.',
          },
        ],
      },
      en: {
        title: 'Municipal Civil Administration Circular (Raster Scanned Copy)',
        sourceLabel: 'Image-Only Scanned Document (Synthetic Module 5 Example)',
        documentCode: 'SYN-SCAN-03 (EN)',
        summaryNote:
          'English overview of the synthetic image-only scanned PDF triggering Module 5 safe fallback.',
        clutterWidgets: {
          tickerText: 'surat-edaran-pindaian-raster-sintetis.pdf (1 page · Raster Image Only)',
          sidebarTitle: 'Module 5 Heuristic Gate',
          sidebarLinks: [
            'Extracted Text Density: 4 chars/page (< 20 threshold)',
            'Column X-Variance: 62% (> 35% threshold)',
          ],
          promoBannerTitle: 'SYNTHETIC MUNICIPAL OFFICE - SCANNED COPY',
          promoBannerBody: '150 DPI raster attachment with no digital text layer (OCR out of scope).',
        },
        blocks: [
          {
            id: 'scan-1',
            tag: 'p',
            text: 'This fixture simulates an image-only scanned PDF without an embedded digital text layer, preventing safe linear reflow.',
          },
        ],
      },
    },
  },
];

export function getSyntheticDocument(id: SampleDocumentId): SyntheticDocument {
  return SYNTHETIC_DOCUMENTS.find((doc) => doc.id === id) ?? SYNTHETIC_DOCUMENTS[0];
}
