import { Search, RotateCcw, ShieldAlert } from 'lucide-react';

export default function FilterBar({
  filters,
  files,
  filterOptions,
  duplicateCount,
  onFilterChange,
  onReset,
}) {
  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">
        <div className="relative md:col-span-2">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            placeholder="Cari Nama, IDPEL, No Agenda, Alamat, No SIP..."
            className="w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-xs focus:border-blue-500 focus:outline-none"
          />
        </div>

        <select
          value={filters.fileId}
          onChange={(e) => onFilterChange('fileId', e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
        >
          <option value="ALL">Semua File Sumber</option>
          {files
            .filter((f) => f.active)
            .map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
        </select>

        <select
          value={filters.golongan}
          onChange={(e) => onFilterChange('golongan', e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
        >
          <option value="ALL">Semua Golongan</option>
          {filterOptions.golonganList.map((gol) => (
            <option key={gol} value={gol}>
              Golongan {gol}
            </option>
          ))}
        </select>

        <select
          value={filters.tarip}
          onChange={(e) => onFilterChange('tarip', e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
        >
          <option value="ALL">Semua Tarip</option>
          {filterOptions.taripList.map((tarip) => (
            <option key={tarip} value={tarip}>
              Tarip {tarip}
            </option>
          ))}
        </select>

        <select
          value={filters.paymentStatus}
          onChange={(e) => onFilterChange('paymentStatus', e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
        >
          <option value="ALL">Semua Status Bayar</option>
          <option value="Lunas Tunai">Lunas Tunai</option>
          <option value="Tunai + Angsur">Tunai + Angsur</option>
          <option value="Full Angsuran">Full Angsuran</option>
        </select>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-slate-600">Tipe IDPEL:</span>
            {['ALL', 'PELANGGAN', 'NONPELANGGAN'].map((type) => (
              <button
                key={type}
                onClick={() => onFilterChange('customerType', type)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  filters.customerType === type
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {type === 'ALL' ? 'Semua' : type}
              </button>
            ))}
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-700">
            <input
              type="checkbox"
              checked={filters.hideDuplicates}
              onChange={(e) => onFilterChange('hideDuplicates', e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600"
            />
            <span>Sembunyikan duplikat identik</span>
            {duplicateCount > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                <ShieldAlert className="h-3 w-3" />
                {duplicateCount} duplikat terdeteksi
              </span>
            )}
          </label>
        </div>

        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Filter
        </button>
      </div>
    </div>
  );
}
