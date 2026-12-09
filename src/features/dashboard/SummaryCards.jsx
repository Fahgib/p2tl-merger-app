import { FileText, Wallet, Banknote, Clock, Zap } from 'lucide-react';
import { formatNumber, formatRupiah } from '../../utils/formatters';

export default function SummaryCards({ summary }) {
  const persenTunai =
    summary.totalP2tl > 0
      ? ((summary.totalTunai / summary.totalP2tl) * 100).toFixed(1)
      : '0.0';

  const cards = [
    {
      label: 'Total Kasus / Baris',
      value: formatNumber(summary.totalRows),
      sub: 'Sesuai filter aktif',
      icon: FileText,
      color: 'text-blue-600 bg-blue-50',
    },
    {
      label: 'Total Tagihan P2TL',
      value: formatRupiah(summary.totalP2tl),
      sub: 'Akumulasi TOTAL P2TL',
      icon: Wallet,
      color: 'text-indigo-600 bg-indigo-50',
    },
    {
      label: 'Realisasi Tunai',
      value: formatRupiah(summary.totalTunai),
      sub: `${persenTunai}% dari Total P2TL`,
      icon: Banknote,
      color: 'text-emerald-600 bg-emerald-50',
    },
    {
      label: 'Total Angsuran',
      value: formatRupiah(summary.totalAngsur),
      sub: 'Akumulasi RP TOTAL ANGSUR',
      icon: Clock,
      color: 'text-amber-600 bg-amber-50',
    },
    {
      label: 'Total Energi (kWh)',
      value: `${formatNumber(summary.totalKwh)} kWh`,
      sub: 'Akumulasi kolom KWH',
      icon: Zap,
      color: 'text-purple-600 bg-purple-50',
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">{card.label}</span>
              <span className={`rounded-lg p-1.5 ${card.color}`}>
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2 truncate text-base font-bold text-slate-900" title={card.value}>
              {card.value}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">{card.sub}</p>
          </div>
        );
      })}
    </div>
  );
}
