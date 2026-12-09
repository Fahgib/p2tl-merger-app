import { useRef } from 'react';
import { Layers, Upload, Download, HelpCircle } from 'lucide-react';

export default function Navbar({
  onFilesSelected,
  onQuickExport,
  onOpenGuide,
  canExport,
  totalRows,
}) {
  const inputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files?.length > 0) {
      onFilesSelected(e.target.files);
      e.target.value = '';
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-sky-900/40 bg-[#0B3B66] text-white shadow-md">
      <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-3 px-6 py-3.5">
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 shadow-inner">
            <Layers className="h-5 w-5 text-sky-200" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-white">
                Penggabungan Laporan P2TL
              </h1>
              <span className="rounded bg-sky-400/20 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-sky-200 uppercase">
                Tagihan Susulan
              </span>
            </div>
            <p className="text-xs text-sky-200/80">
              Sistem Penggabungan, Kontrol & Rekap Realisasi Pendapatan P2TL (25 Kolom)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".xlsx,.xls"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
          >
            <Upload className="h-4 w-4 text-sky-200" />
            <span>Tambah Excel</span>
          </button>

          <button
            onClick={onQuickExport}
            disabled={!canExport}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Download className="h-4 w-4" />
            <span>Download (.xlsx){canExport ? ` (${totalRows})` : ''}</span>
          </button>

          <button
            onClick={onOpenGuide}
            className="inline-flex items-center gap-2 rounded-lg border border-sky-300/40 bg-[#154c7e] px-3.5 py-2 text-xs font-semibold text-sky-50 shadow-sm transition hover:border-sky-200/70 hover:bg-[#1a5b96]"
          >
            <HelpCircle className="h-4 w-4 text-sky-200" />
            <span>Panduan</span>
          </button>
        </div>
      </div>
    </header>
  );
}
