import { useState } from 'react';
import { Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { CURRENCY_COLUMNS, EXPECTED_COLUMNS, NUMERIC_COLUMNS } from '../../config/p2tlSchema';
import { formatNumber, formatRupiah } from '../../utils/formatters';
import EditRowModal from './EditRowModal';

const PAGE_SIZE = 25;

export default function DataTable({ rows, onUpdateRow, onDeleteRow }) {
  const [page, setPage] = useState(1);
  const [editingRow, setEditingRow] = useState(null);

  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const visibleRows = rows.slice(startIndex, startIndex + PAGE_SIZE);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <p className="text-xs text-slate-600">
          Menampilkan <span className="font-bold text-slate-900">{formatNumber(rows.length)}</span>{' '}
          baris data (nomor urut otomatis disesuaikan)
        </p>
        <div className="flex items-center gap-2 text-xs">
          <button
            disabled={safePage <= 1}
            onClick={() => setPage(safePage - 1)}
            className="rounded border border-slate-300 p-1 hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-medium text-slate-700">
            Hal {safePage} / {totalPages}
          </span>
          <button
            disabled={safePage >= totalPages}
            onClick={() => setPage(safePage + 1)}
            className="rounded border border-slate-300 p-1 hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead className="sticky top-0 bg-slate-100 text-[11px] font-bold text-slate-700">
            <tr>
              <th className="sticky left-0 z-10 border-b border-slate-200 bg-slate-100 px-3 py-2.5">
                AKSI
              </th>
              <th className="border-b border-slate-200 px-3 py-2.5 whitespace-nowrap">
                SUMBER FILE
              </th>
              {EXPECTED_COLUMNS.map((col) => (
                <th
                  key={col}
                  className={`border-b border-slate-200 px-3 py-2.5 whitespace-nowrap ${
                    NUMERIC_COLUMNS.has(col) ? 'text-right' : ''
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visibleRows.length === 0 ? (
              <tr>
                <td
                  colSpan={EXPECTED_COLUMNS.length + 2}
                  className="py-10 text-center text-slate-400"
                >
                  Tidak ada data yang cocok dengan filter saat ini.
                </td>
              </tr>
            ) : (
              visibleRows.map((row, idx) => (
                <tr
                  key={row._uid}
                  className={`hover:bg-blue-50/50 ${row._isDuplicate ? 'bg-amber-50/60' : ''}`}
                >
                  <td className="sticky left-0 bg-white px-3 py-2 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setEditingRow(row)}
                        title="Edit baris"
                        className="rounded p-1 text-blue-600 hover:bg-blue-50"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Hapus baris atas nama "${row['NAMA']}"?`)) {
                            onDeleteRow(row._uid);
                          }
                        }}
                        title="Hapus baris"
                        className="rounded p-1 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                  <td className="max-w-[180px] truncate px-3 py-2 text-[11px] text-slate-500" title={row._sourceFile}>
                    {row._sourceFile}
                  </td>
                  {EXPECTED_COLUMNS.map((col) => {
                    if (col === 'NO') {
                      return (
                        <td key={col} className="px-3 py-2 font-semibold text-slate-600">
                          {startIndex + idx + 1}
                        </td>
                      );
                    }
                    if (CURRENCY_COLUMNS.has(col)) {
                      return (
                        <td key={col} className="px-3 py-2 text-right whitespace-nowrap font-mono">
                          {formatRupiah(row[col])}
                        </td>
                      );
                    }
                    if (NUMERIC_COLUMNS.has(col)) {
                      return (
                        <td key={col} className="px-3 py-2 text-right whitespace-nowrap">
                          {formatNumber(row[col])}
                        </td>
                      );
                    }
                    return (
                      <td
                        key={col}
                        className="max-w-[240px] truncate px-3 py-2 whitespace-nowrap text-slate-800"
                        title={String(row[col] ?? '')}
                      >
                        {row[col]}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editingRow && (
        <EditRowModal
          row={editingRow}
          onClose={() => setEditingRow(null)}
          onSave={onUpdateRow}
        />
      )}
    </div>
  );
}
