import { useRef, useState } from 'react';
import { UploadCloud, AlertCircle } from 'lucide-react';

export default function FileUploader({ onFilesSelected, isLoading, errors = [] }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length > 0) {
      onFilesSelected(e.dataTransfer.files);
    }
  };

  const handleChange = (e) => {
    if (e.target.files?.length > 0) {
      onFilesSelected(e.target.files);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-3">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition ${
          isDragging
            ? 'border-blue-500 bg-blue-50'
            : 'border-slate-300 bg-white hover:border-blue-400 hover:bg-slate-50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".xlsx,.xls"
          onChange={handleChange}
          className="hidden"
        />
        <UploadCloud className="mx-auto mb-2 h-10 w-10 text-blue-600" />
        <p className="text-sm font-semibold text-slate-800">
          {isLoading
            ? 'Sedang membaca file Excel...'
            : 'Klik atau tarik banyak file Laporan P2TL (.xlsx) ke sini'}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Bisa pilih banyak file sekaligus (Januari, Februari, Maret, dst.) — otomatis validasi 25 kolom
        </p>
      </div>

      {errors.length > 0 && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
          <div className="mb-1 flex items-center gap-1.5 font-semibold">
            <AlertCircle className="h-4 w-4" />
            <span>Beberapa file gagal dimuat:</span>
          </div>
          <ul className="list-disc space-y-0.5 pl-5">
            {errors.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
