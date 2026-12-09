import { useState } from 'react';
import { X, Save } from 'lucide-react';
import { toSafeNumber } from '../../utils/formatters';

const EDITABLE_FIELDS = [
  { key: 'NO AGENDA', label: 'No Agenda', type: 'text' },
  { key: 'IDPEL', label: 'IDPEL', type: 'text' },
  { key: 'NAMA', label: 'Nama', type: 'text' },
  { key: 'GOLONGAN', label: 'Golongan', type: 'text' },
  { key: 'ALAMAT', label: 'Alamat', type: 'text' },
  { key: 'TARIP', label: 'Tarip', type: 'text' },
  { key: 'DAYA', label: 'Daya', type: 'number' },
  { key: 'KWH', label: 'kWh', type: 'number' },
  { key: 'RP TS', label: 'Rp TS', type: 'number' },
  { key: 'TOTAL P2TL', label: 'Total P2TL', type: 'number' },
  { key: 'TUNAI', label: 'Tunai', type: 'number' },
  { key: 'RP TOTAL ANGSUR', label: 'Rp Total Angsur', type: 'number' },
  { key: 'TGL REGISTER', label: 'Tgl Register', type: 'text' },
  { key: 'NO SIP', label: 'No SIP', type: 'text' },
];

export default function EditRowModal({ row, onClose, onSave }) {
  const [formData, setFormData] = useState(() => {
    const initial = {};
    EDITABLE_FIELDS.forEach((f) => {
      initial[f.key] = row[f.key] ?? '';
    });
    return initial;
  });

  const handleChange = (key, type, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: type === 'number' ? toSafeNumber(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(row._uid, formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Edit Data Baris P2TL</h3>
            <p className="text-[11px] text-slate-500">Sumber: {row._sourceFile}</p>
          </div>
          <button onClick={onClose} className="rounded p-1 text-slate-400 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            {EDITABLE_FIELDS.map((field) => (
              <div key={field.key} className={field.key === 'ALAMAT' ? 'sm:col-span-2' : ''}>
                <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  value={formData[field.key]}
                  onChange={(e) => handleChange(field.key, field.type, e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:border-blue-500 focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
            >
              <Save className="h-4 w-4" />
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
