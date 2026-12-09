import { FileSpreadsheet, Trash2, Eye, EyeOff } from 'lucide-react';
import { formatNumber } from '../../utils/formatters';

export default function FileListControl({
  files,
  onToggleFile,
  onRemoveFile,
  onClearAll,
}) {
  if (files.length === 0) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-slate-800">
            Daftar File Masuk ({files.length} file)
          </h2>
          <p className="text-xs text-slate-500">
            Nonaktifkan sementara file tertentu jika tidak ingin diikutkan dalam gabungan
          </p>
        </div>
        <button
          onClick={onClearAll}
          className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
        >
          Hapus Semua File
        </button>
      </div>

      <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
        {files.map((file) => (
          <div
            key={file.id}
            className={`flex items-center justify-between rounded-lg border p-3 transition ${
              file.active
                ? 'border-emerald-200 bg-emerald-50/40'
                : 'border-slate-200 bg-slate-100 opacity-60'
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <FileSpreadsheet
                className={`h-5 w-5 shrink-0 ${
                  file.active ? 'text-emerald-600' : 'text-slate-400'
                }`}
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-slate-800" title={file.name}>
                  {file.name}
                </p>
                <p className="text-[11px] text-slate-500">
                  {formatNumber(file.rowCount)} baris • {file.uploadedAt}
                </p>
              </div>
            </div>

            <div className="ml-2 flex shrink-0 items-center gap-1">
              <button
                onClick={() => onToggleFile(file.id)}
                title={file.active ? 'Nonaktifkan dari gabungan' : 'Aktifkan ke gabungan'}
                className="rounded p-1.5 text-slate-600 hover:bg-white"
              >
                {file.active ? <Eye className="h-4 w-4 text-emerald-600" /> : <EyeOff className="h-4 w-4" />}
              </button>
              <button
                onClick={() => onRemoveFile(file.id)}
                title="Hapus file"
                className="rounded p-1.5 text-red-500 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
