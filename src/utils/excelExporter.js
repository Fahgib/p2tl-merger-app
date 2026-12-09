import * as XLSX from 'xlsx';
import { DEFAULT_SHEET_NAME, EXPECTED_COLUMNS } from '../config/p2tlSchema';

export function exportMergedP2tlExcel({
  rows,
  recapByGolongan = [],
  recapByFile = [],
  includeRecapSheets = true,
  fileName = 'Gabungan_Laporan_P2TL.xlsx',
}) {
  const workbook = XLSX.utils.book_new();

  const cleanData = rows.map((row, index) => {
    const output = {};
    EXPECTED_COLUMNS.forEach((col) => {
      if (col === 'NO') {
        output[col] = index + 1;
      } else {
        output[col] = row[col] ?? '';
      }
    });
    return output;
  });

  const mainSheet = XLSX.utils.json_to_sheet(cleanData, {
    header: EXPECTED_COLUMNS,
  });

  mainSheet['!cols'] = EXPECTED_COLUMNS.map((col) => {
    if (col === 'NO') return { wch: 6 };
    if (col === 'ALAMAT') return { wch: 42 };
    if (col === 'NAMA' || col === 'NO AGENDA' || col === 'NO SPH') return { wch: 28 };
    return { wch: 16 };
  });

  XLSX.utils.book_append_sheet(workbook, mainSheet, DEFAULT_SHEET_NAME);

  if (includeRecapSheets) {
    const golRows = recapByGolongan.map((item) => ({
      GOLONGAN: item.key,
      'JUMLAH KASUS': item.count,
      'TOTAL KWH': item.totalKwh,
      'TOTAL P2TL': item.totalP2tl,
      'TOTAL TUNAI': item.totalTunai,
      'TOTAL ANGSURAN': item.totalAngsur,
    }));
    const golSheet = XLSX.utils.json_to_sheet(golRows);
    golSheet['!cols'] = [
      { wch: 14 },
      { wch: 15 },
      { wch: 15 },
      { wch: 20 },
      { wch: 20 },
      { wch: 20 },
    ];
    XLSX.utils.book_append_sheet(workbook, golSheet, 'Rekap Golongan');

    const fileRows = recapByFile.map((item) => ({
      'NAMA FILE SUMBER': item.key,
      'JUMLAH KASUS': item.count,
      'TOTAL KWH': item.totalKwh,
      'TOTAL P2TL': item.totalP2tl,
      'TOTAL TUNAI': item.totalTunai,
      'TOTAL ANGSURAN': item.totalAngsur,
    }));
    const fileSheet = XLSX.utils.json_to_sheet(fileRows);
    fileSheet['!cols'] = [
      { wch: 40 },
      { wch: 15 },
      { wch: 15 },
      { wch: 20 },
      { wch: 20 },
      { wch: 20 },
    ];
    XLSX.utils.book_append_sheet(workbook, fileSheet, 'Rekap Per File');
  }

  const finalName = fileName.endsWith('.xlsx') ? fileName : `${fileName}.xlsx`;
  XLSX.writeFile(workbook, finalName);
}
