import { useMemo, useState } from 'react';
import { parseP2tlExcelFile } from '../utils/excelParser';
import { buildDuplicateKey, getPaymentStatus, toSafeNumber } from '../utils/formatters';

const INITIAL_FILTERS = {
  search: '',
  golongan: 'ALL',
  tarip: 'ALL',
  fileId: 'ALL',
  customerType: 'ALL',
  paymentStatus: 'ALL',
  hideDuplicates: true,
};

function buildRecap(rows, keySelector) {
  const map = new Map();

  rows.forEach((row) => {
    const key = keySelector(row) || 'TIDAK DIKETAHUI';
    if (!map.has(key)) {
      map.set(key, {
        key,
        count: 0,
        totalKwh: 0,
        totalP2tl: 0,
        totalTunai: 0,
        totalAngsur: 0,
      });
    }
    const item = map.get(key);
    item.count += 1;
    item.totalKwh += toSafeNumber(row['KWH']);
    item.totalP2tl += toSafeNumber(row['TOTAL P2TL']);
    item.totalTunai += toSafeNumber(row['TUNAI']);
    item.totalAngsur += toSafeNumber(row['RP TOTAL ANGSUR']);
  });

  return Array.from(map.values()).sort((a, b) => b.totalP2tl - a.totalP2tl);
}

export function useP2tlData() {
  const [files, setFiles] = useState([]);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [uploadErrors, setUploadErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const addFiles = async (fileList) => {
    setIsLoading(true);
    setUploadErrors([]);
    const parsedFiles = [];
    const errors = [];

    for (const file of Array.from(fileList)) {
      try {
        const parsed = await parseP2tlExcelFile(file);
        parsedFiles.push(parsed);
      } catch (err) {
        errors.push(err.message || `Gagal membaca ${file.name}`);
      }
    }

    if (parsedFiles.length > 0) {
      setFiles((prev) => [...prev, ...parsedFiles]);
    }
    if (errors.length > 0) {
      setUploadErrors(errors);
    }
    setIsLoading(false);
  };

  const toggleFile = (fileId) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === fileId ? { ...f, active: !f.active } : f))
    );
  };

  const removeFile = (fileId) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId));
    setFilters((prev) => (prev.fileId === fileId ? { ...prev, fileId: 'ALL' } : prev));
  };

  const clearAllFiles = () => {
    setFiles([]);
    setFilters(INITIAL_FILTERS);
    setUploadErrors([]);
  };

  const updateRow = (uid, updatedValues) => {
    setFiles((prev) =>
      prev.map((file) => ({
        ...file,
        rows: file.rows.map((row) => {
          if (row._uid !== uid) return row;
          const nextRow = { ...row, ...updatedValues };
          nextRow._duplicateKey = buildDuplicateKey(nextRow);
          return nextRow;
        }),
      }))
    );
  };

  const deleteRow = (uid) => {
    setFiles((prev) =>
      prev.map((file) => {
        const nextRows = file.rows.filter((row) => row._uid !== uid);
        return { ...file, rows: nextRows, rowCount: nextRows.length };
      })
    );
  };

  const updateFilter = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const resetFilters = () => setFilters(INITIAL_FILTERS);

  const { mergedRows, duplicateCount } = useMemo(() => {
    const seen = new Set();
    let dupCount = 0;
    const all = [];

    files.forEach((file) => {
      if (!file.active) return;
      file.rows.forEach((row) => {
        const isDuplicate = seen.has(row._duplicateKey);
        if (isDuplicate) dupCount += 1;
        seen.add(row._duplicateKey);
        all.push({ ...row, _isDuplicate: isDuplicate });
      });
    });

    return { mergedRows: all, duplicateCount: dupCount };
  }, [files]);

  const filterOptions = useMemo(() => {
    const golSet = new Set();
    const taripSet = new Set();
    mergedRows.forEach((r) => {
      if (r['GOLONGAN']) golSet.add(r['GOLONGAN']);
      if (r['TARIP']) taripSet.add(r['TARIP']);
    });
    return {
      golonganList: Array.from(golSet).sort(),
      taripList: Array.from(taripSet).sort(),
    };
  }, [mergedRows]);

  const filteredRows = useMemo(() => {
    const q = filters.search.trim().toLowerCase();

    return mergedRows.filter((row) => {
      if (filters.hideDuplicates && row._isDuplicate) return false;
      if (filters.fileId !== 'ALL' && row._fileId !== filters.fileId) return false;
      if (filters.golongan !== 'ALL' && row['GOLONGAN'] !== filters.golongan) return false;
      if (filters.tarip !== 'ALL' && row['TARIP'] !== filters.tarip) return false;

      if (filters.customerType === 'NONPELANGGAN' && row['IDPEL'] !== 'NONPELANGGAN') {
        return false;
      }
      if (filters.customerType === 'PELANGGAN' && row['IDPEL'] === 'NONPELANGGAN') {
        return false;
      }

      if (
        filters.paymentStatus !== 'ALL' &&
        getPaymentStatus(row) !== filters.paymentStatus
      ) {
        return false;
      }

      if (q) {
        const haystack = [
          row['NO AGENDA'],
          row['IDPEL'],
          row['NAMA'],
          row['ALAMAT'],
          row['NO SIP'],
          row['NO SPH'],
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [mergedRows, filters]);

  const summary = useMemo(() => {
    return filteredRows.reduce(
      (acc, row) => {
        acc.totalRows += 1;
        acc.totalKwh += toSafeNumber(row['KWH']);
        acc.totalP2tl += toSafeNumber(row['TOTAL P2TL']);
        acc.totalTunai += toSafeNumber(row['TUNAI']);
        acc.totalAngsur += toSafeNumber(row['RP TOTAL ANGSUR']);
        return acc;
      },
      { totalRows: 0, totalKwh: 0, totalP2tl: 0, totalTunai: 0, totalAngsur: 0 }
    );
  }, [filteredRows]);

  const recapByGolongan = useMemo(
    () => buildRecap(filteredRows, (r) => r['GOLONGAN']),
    [filteredRows]
  );

  const recapByFile = useMemo(
    () => buildRecap(filteredRows, (r) => r._sourceFile),
    [filteredRows]
  );

  return {
    files,
    filters,
    uploadErrors,
    isLoading,
    mergedRows,
    filteredRows,
    duplicateCount,
    filterOptions,
    summary,
    recapByGolongan,
    recapByFile,
    addFiles,
    toggleFile,
    removeFile,
    clearAllFiles,
    updateRow,
    deleteRow,
    updateFilter,
    resetFilters,
  };
}
