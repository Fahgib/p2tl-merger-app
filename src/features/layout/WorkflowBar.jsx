import { Check, ChevronRight } from 'lucide-react';
import { formatNumber } from '../../utils/formatters';

export default function WorkflowBar({
  fileCount,
  activeFileCount,
  totalRows,
  duplicateCount,
}) {
  const hasFiles = fileCount > 0;
  const hasRows = totalRows > 0;

  const steps = [
    {
      num: 1,
      title: 'Upload File Excel P2TL',
      desc: hasFiles ? `${activeFileCount}/${fileCount} file aktif` : 'Pilih 1 atau banyak file .xlsx',
      done: hasFiles,
      active: !hasFiles,
    },
    {
      num: 2,
      title: 'Filter & Kontrol Data',
      desc: hasFiles ? 'Cek golongan, tarip & duplikat' : 'Menunggu file masuk',
      done: false,
      active: hasFiles,
    },
    {
      num: 3,
      title: 'Rekap & Unduh Hasil',
      desc: hasRows ? 'Siap ekspor ke 25 kolom + rekap' : 'Belum ada data siap ekspor',
      done: false,
      active: hasRows,
    },
  ];

  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-4 px-6 py-3">
        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          {steps.map((step, idx) => (
            <div key={step.num} className="flex items-center gap-2 sm:gap-4">
              <div className="flex items-center gap-2.5">
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition ${
                    step.done
                      ? 'bg-emerald-600 text-white'
                      : step.active
                        ? 'bg-[#0B3B66] text-white'
                        : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {step.done ? <Check className="h-4 w-4" /> : step.num}
                </div>
                <div>
                  <p
                    className={`text-xs font-bold ${
                      step.done || step.active ? 'text-slate-800' : 'text-slate-400'
                    }`}
                  >
                    {step.title}
                  </p>
                  <p className="text-[11px] text-slate-500">{step.desc}</p>
                </div>
              </div>
              {idx < steps.length - 1 && (
                <ChevronRight className="hidden h-4 w-4 text-slate-300 sm:block" />
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-5 border-l border-slate-200 pl-5">
          <div>
            <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              File Aktif
            </p>
            <p className="text-base font-extrabold text-slate-800">
              {activeFileCount}
              <span className="text-xs font-normal text-slate-400">/{fileCount}</span>
            </p>
          </div>
          <div>
            <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              Baris Gabungan
            </p>
            <p className="text-base font-extrabold text-[#0B3B66]">{formatNumber(totalRows)}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              Duplikat
            </p>
            <p
              className={`text-base font-extrabold ${
                duplicateCount > 0 ? 'text-amber-600' : 'text-emerald-600'
              }`}
            >
              {formatNumber(duplicateCount)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
