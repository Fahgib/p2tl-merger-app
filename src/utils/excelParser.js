import * as XLSX from 'xlsx';
import { DEFAULT_SHEET_NAME, EXPECTED_COLUMNS, NUMERIC_COLUMNS } from '../config/p2tlSchema';
import { buildDuplicateKey, toSafeNumber } from './formatters';

export async function parseP2tlExcelFile(file) {
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: 'array' });

  const sheetName = workbook.SheetNames.includes(DEFAULT_SHEET_NAME)
    ? DEFAULT_SHEET_NAME
    : workbook.SheetNames[0];

  const worksheet = workbook.Sheets[sheetName];
  if (!worksheet) {
    throw new Error(`Sheet tidak ditemukan pada file "${file.name}".`);
  }

  const rawMatrix = XLSX.utils.sheet_to_json(worksheet, {
    header: 1,
    defval: '',
    raw: false,
  });

  if (rawMatrix.length < 2) {
    throw new Error(`File "${file.name}" kosong atau tidak memiliki baris data.`);
  }

  const headerRow = rawMatrix[0].map((col) => String(col).trim().toUpperCase());
  const missingColumns = EXPECTED_COLUMNS.filter((col) => !headerRow.includes(col));

  if (missingColumns.length > 0) {
    throw new Error(
      `Format kolom "${file.name}" tidak sesuai. Kolom hilang: ${missingColumns.join(', ')}`
    );
  }

  const colIndexMap = {};
  EXPECTED_COLUMNS.forEach((col) => {
    colIndexMap[col] = headerRow.indexOf(col);
  });

  const fileId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const rows = [];

  for (let i = 1; i < rawMatrix.length; i++) {
    const rawRow = rawMatrix[i];
    const hasContent = rawRow.some((cell) => String(cell ?? '').trim() !== '');
    if (!hasContent) continue;

    const record = {};
    EXPECTED_COLUMNS.forEach((col) => {
      const val = rawRow[colIndexMap[col]];
      if (NUMERIC_COLUMNS.has(col)) {
        record[col] = toSafeNumber(val);
      } else {
        record[col] = val === undefined || val === null ? '' : String(val).trim();
      }
    });

    record._uid = `${fileId}-${i}`;
    record._fileId = fileId;
    record._sourceFile = file.name;
    record._duplicateKey = buildDuplicateKey(record);

    rows.push(record);
  }

  return {
    id: fileId,
    name: file.name,
    sheetName,
    rowCount: rows.length,
    active: true,
    uploadedAt: new Date().toLocaleTimeString('id-ID'),
    rows,
  };
}
