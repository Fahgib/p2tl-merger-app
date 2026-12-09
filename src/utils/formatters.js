export function toSafeNumber(value) {
  if (typeof value === 'number' && !Number.isNaN(value)) return value;
  if (value === null || value === undefined || value === '') return 0;
  const cleaned = String(value).replace(/[^\d.-]/g, '');
  const parsed = Number(cleaned);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(toSafeNumber(value));
}

export function formatNumber(value) {
  return new Intl.NumberFormat('id-ID').format(toSafeNumber(value));
}

export function getPaymentStatus(row) {
  const tunai = toSafeNumber(row['TUNAI']);
  const angsur = toSafeNumber(row['RP TOTAL ANGSUR']);

  if (tunai > 0 && angsur === 0) return 'Lunas Tunai';
  if (tunai > 0 && angsur > 0) return 'Tunai + Angsur';
  if (tunai === 0 && angsur > 0) return 'Full Angsuran';
  return 'Nol / Lainnya';
}

export function buildDuplicateKey(row) {
  return [
    String(row['NO AGENDA'] ?? '').trim().toUpperCase(),
    String(row['IDPEL'] ?? '').trim().toUpperCase(),
    String(row['NAMA'] ?? '').trim().toUpperCase(),
    String(toSafeNumber(row['TOTAL P2TL'])),
    String(row['TGL REGISTER'] ?? '').trim(),
  ].join('|');
}
