import { useState } from 'react';
import { Download } from 'lucide-react';
import { exportMergedP2tlExcel } from '../../utils/excelExporter';

export default function ExportPanel({ rows, recapByGolongan, recapByFile }) {
  const [fileName, setFileName] = useState('Gabungan_Laporan_P2TL_2026');
  const [includeRecap, setIncludeRecap] = useState(true);

  const handleExport = () => {
    if (rows.length === 0) return;
    exportMergedP2tlExcel({
      rows,
      recapByGolongan,
      recapByFile,
      includeRecapSheets: includeRecap,
      fileName: fileName.trim() || 'Gabungan_Laporan_P2TL',
    });
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-blue-200 bg-blue-50/60 p-4">
      <div className="flex flex-wrap items-center gap-4">
        <div>
          <label className="mb-1 block text-[11px] font-semibold text-slate-700">
            Nama File Hasil Gabungan (.xlsx)
          </label>
          <input
            type="text"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            className="w-64 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
          />
        </div>

        <label className="mt-4 flex cursor-pointer items-center gap-2 text-xs text-slate-700">
          <input
            type="checkbox"
            checked={includeRecap}
            onChange={(e) => setIncludeRecap(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-blue-600"
          />
          <span>Sertakan sheet Rekap Golongan & Rekap Per File</span>
        </label>
      </div>

      <button
        onClick={handleExport}
        disabled={rows.length === 0}
        className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Download className="h-4 w-4" />
        Export {rows.length} Baris ke Excel (.xlsx)
      </button>
    </div>
  );
}
