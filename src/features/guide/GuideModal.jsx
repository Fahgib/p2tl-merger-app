import { X, FileSpreadsheet, Filter, ShieldCheck, Download } from 'lucide-react';

const GUIDE_STEPS = [
  {
    icon: FileSpreadsheet,
    badgeColor: 'bg-blue-600',
    title: '1. Upload Banyak File Excel P2TL (.xlsx)',
    desc: 'Klik kotak upload atau tombol Tambah Excel di pojok kanan atas, lalu blok banyak file laporan bulanan sekaligus (Ctrl+A / Cmd+A). Aplikasi otomatis memvalidasi sheet Realisasi Pendapatan TS dan 25 kolom standar.',
  },
  {
    icon: Filter,
    badgeColor: 'bg-teal-600',
    title: '2. Kontrol File Aktif & Filter Data',
    desc: 'Nonaktifkan sementara file tertentu lewat ikon mata pada daftar file tanpa menghapusnya. Gunakan bilah filter untuk menyaring berdasarkan Golongan (K2, P1-P4, DKRP), Tarip, Tipe IDPEL, maupun Status Bayar.',
  },
  {
    icon: ShieldCheck,
    badgeColor: 'bg-emerald-600',
    title: '3. Verifikasi Duplikat & Perbaiki Baris',
    desc: 'Centang Sembunyikan duplikat identik agar data ganda antar file otomatis tersaring (baris P4 pasangan pelanggan & NONPELANGGAN tetap aman). Klik ikon pensil pada tabel untuk mengedit baris secara langsung.',
  },
  {
    icon: Download,
    badgeColor: 'bg-[#0B3B66]',
    title: '4. Cek Rekap & Unduh Hasil Gabungan',
    desc: 'Buka tab Rekap Golongan & Per File untuk memeriksa total tagihan, tunai, angsuran, dan kWh. Klik tombol hijau Download (.xlsx) untuk mengunduh hasil gabungan beserta sheet rekap.',
  },
];

export default function GuideModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Panduan Cepat Penggunaan (Karyawan)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Alur kerja standar penggabungan & kontrol Laporan P2TL Tagihan Susulan
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[70vh] space-y-3 overflow-y-auto px-6 py-5">
          {GUIDE_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="flex items-start gap-3.5 rounded-xl border border-slate-200/90 bg-slate-50/70 p-4"
              >
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white shadow-sm ${step.badgeColor}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/80 px-6 py-3.5">
          <p className="text-[11px] text-slate-500">
            Seluruh data diproses <span className="font-semibold text-slate-700">100% lokal di laptop</span>.
          </p>
          <button
            onClick={onClose}
            className="rounded-lg bg-[#0284c7] px-5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#0369a1]"
          >
            Mengerti, Mulai Kerja
          </button>
        </div>
      </div>
    </div>
  );
}
