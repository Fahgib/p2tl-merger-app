import { formatNumber, formatRupiah } from '../../utils/formatters';

function RecapTable({ title, keyHeader, data }) {
  const grandTotal = data.reduce(
    (acc, item) => ({
      count: acc.count + item.count,
      totalKwh: acc.totalKwh + item.totalKwh,
      totalP2tl: acc.totalP2tl + item.totalP2tl,
      totalTunai: acc.totalTunai + item.totalTunai,
      totalAngsur: acc.totalAngsur + item.totalAngsur,
    }),
    { count: 0, totalKwh: 0, totalP2tl: 0, totalTunai: 0, totalAngsur: 0 }
  );

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 bg-slate-50 px-4 py-3">
        <h3 className="text-sm font-bold text-slate-800">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-2.5">{keyHeader}</th>
              <th className="px-4 py-2.5 text-right">Jumlah Kasus</th>
              <th className="px-4 py-2.5 text-right">Total kWh</th>
              <th className="px-4 py-2.5 text-right">Total P2TL</th>
              <th className="px-4 py-2.5 text-right">Tunai</th>
              <th className="px-4 py-2.5 text-right">Total Angsuran</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((item) => (
              <tr key={item.key} className="hover:bg-slate-50">
                <td className="px-4 py-2.5 font-semibold text-slate-800">{item.key}</td>
                <td className="px-4 py-2.5 text-right">{formatNumber(item.count)}</td>
                <td className="px-4 py-2.5 text-right">{formatNumber(item.totalKwh)}</td>
                <td className="px-4 py-2.5 text-right font-medium text-slate-900">
                  {formatRupiah(item.totalP2tl)}
                </td>
                <td className="px-4 py-2.5 text-right text-emerald-700">
                  {formatRupiah(item.totalTunai)}
                </td>
                <td className="px-4 py-2.5 text-right text-amber-700">
                  {formatRupiah(item.totalAngsur)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t-2 border-slate-200 bg-slate-100 font-bold text-slate-900">
            <tr>
              <td className="px-4 py-2.5">GRAND TOTAL</td>
              <td className="px-4 py-2.5 text-right">{formatNumber(grandTotal.count)}</td>
              <td className="px-4 py-2.5 text-right">{formatNumber(grandTotal.totalKwh)}</td>
              <td className="px-4 py-2.5 text-right">{formatRupiah(grandTotal.totalP2tl)}</td>
              <td className="px-4 py-2.5 text-right text-emerald-700">
                {formatRupiah(grandTotal.totalTunai)}
              </td>
              <td className="px-4 py-2.5 text-right text-amber-700">
                {formatRupiah(grandTotal.totalAngsur)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

export default function RecapPanel({ recapByGolongan, recapByFile }) {
  return (
    <div className="space-y-5">
      <RecapTable
        title="Rekapitulasi per Golongan Pelanggaran (K2, P1-P4, DKRP)"
        keyHeader="Golongan"
        data={recapByGolongan}
      />
      <RecapTable
        title="Rekapitulasi per File Laporan Bulanan"
        keyHeader="Nama File Sumber"
        data={recapByFile}
      />
    </div>
  );
}
