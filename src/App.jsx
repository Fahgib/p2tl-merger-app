import { useState } from 'react';
import { Table2, BarChart3 } from 'lucide-react';
import { useP2tlData } from './hooks/useP2tlData';
import { exportMergedP2tlExcel } from './utils/excelExporter';
import Navbar from './features/layout/Navbar';
import WorkflowBar from './features/layout/WorkflowBar';
import GuideModal from './features/guide/GuideModal';
import FileUploader from './features/file-manager/FileUploader';
import FileListControl from './features/file-manager/FileListControl';
import SummaryCards from './features/dashboard/SummaryCards';
import FilterBar from './features/filters/FilterBar';
import DataTable from './features/data-table/DataTable';
import RecapPanel from './features/recap/RecapPanel';
import ExportPanel from './features/export/ExportPanel';

export default function App() {
  const [activeTab, setActiveTab] = useState('table');
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const p2tl = useP2tlData();

  const activeFileCount = p2tl.files.filter((f) => f.active).length;

  const handleQuickExport = () => {
    if (p2tl.filteredRows.length === 0) return;
    exportMergedP2tlExcel({
      rows: p2tl.filteredRows,
      recapByGolongan: p2tl.recapByGolongan,
      recapByFile: p2tl.recapByFile,
      includeRecapSheets: true,
      fileName: 'Gabungan_Laporan_P2TL_2026',
    });
  };

  return (
    <div className="min-h-screen pb-14">
      <Navbar
        onFilesSelected={p2tl.addFiles}
        onQuickExport={handleQuickExport}
        onOpenGuide={() => setIsGuideOpen(true)}
        canExport={p2tl.filteredRows.length > 0}
        totalRows={p2tl.filteredRows.length}
      />

      <WorkflowBar
        fileCount={p2tl.files.length}
        activeFileCount={activeFileCount}
        totalRows={p2tl.filteredRows.length}
        duplicateCount={p2tl.duplicateCount}
      />

      <main className="mx-auto max-w-[1480px] space-y-5 px-6 pt-6">
        <FileUploader
          onFilesSelected={p2tl.addFiles}
          isLoading={p2tl.isLoading}
          errors={p2tl.uploadErrors}
          compact={p2tl.files.length > 0}
        />

        <FileListControl
          files={p2tl.files}
          onToggleFile={p2tl.toggleFile}
          onRemoveFile={p2tl.removeFile}
          onClearAll={p2tl.clearAllFiles}
        />

        {p2tl.files.length > 0 && (
          <>
            <SummaryCards summary={p2tl.summary} />

            <FilterBar
              filters={p2tl.filters}
              files={p2tl.files}
              filterOptions={p2tl.filterOptions}
              duplicateCount={p2tl.duplicateCount}
              onFilterChange={p2tl.updateFilter}
              onReset={p2tl.resetFilters}
            />

            <ExportPanel
              rows={p2tl.filteredRows}
              recapByGolongan={p2tl.recapByGolongan}
              recapByFile={p2tl.recapByFile}
            />

            <div className="flex gap-2 border-b border-slate-200">
              <button
                onClick={() => setActiveTab('table')}
                className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-bold transition ${
                  activeTab === 'table'
                    ? 'border-[#0B3B66] text-[#0B3B66]'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Table2 className="h-4 w-4" />
                Data Gabungan ({p2tl.filteredRows.length})
              </button>
              <button
                onClick={() => setActiveTab('recap')}
                className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-bold transition ${
                  activeTab === 'recap'
                    ? 'border-[#0B3B66] text-[#0B3B66]'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <BarChart3 className="h-4 w-4" />
                Rekap Golongan & Per File
              </button>
            </div>

            {activeTab === 'table' ? (
              <DataTable
                rows={p2tl.filteredRows}
                onUpdateRow={p2tl.updateRow}
                onDeleteRow={p2tl.deleteRow}
              />
            ) : (
              <RecapPanel
                recapByGolongan={p2tl.recapByGolongan}
                recapByFile={p2tl.recapByFile}
              />
            )}
          </>
        )}
      </main>

      <GuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </div>
  );
}
