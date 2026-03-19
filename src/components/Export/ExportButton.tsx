import { useState, useRef, useEffect } from 'react';
import { Download, Upload, Image, FileJson, ChevronDown, Loader2 } from 'lucide-react';
import { useFlow } from '../../context/FlowContext';
import { useToast } from '../../context/ToastContext';
import html2canvas from 'html2canvas';
import ConfirmDialog from '../common/ConfirmDialog';
import type { Message, BusinessProfile } from '../../types';

export default function ExportButton() {
  const { state, dispatch } = useFlow();
  const { addToast } = useToast();
  const [open, setOpen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [pendingImport, setPendingImport] = useState<{ messages: Message[]; businessProfile: BusinessProfile } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const exportPNG = async () => {
    const el = document.getElementById('phone-preview');
    if (!el) return;
    setExporting(true);
    setOpen(false);
    try {
      const canvas = await html2canvas(el, {
        backgroundColor: null,
        scale: 2,
        useCORS: true,
        logging: false,
      });
      const link = document.createElement('a');
      link.download = `whatsapp-flow-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      addToast('PNG exported successfully', 'success');
    } catch (err) {
      console.error('Export failed:', err);
      addToast('Failed to export PNG', 'error');
    } finally {
      setExporting(false);
    }
  };

  const exportJSON = () => {
    setOpen(false);
    const data = {
      messages: state.messages,
      businessProfile: state.businessProfile,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.download = `whatsapp-flow-${Date.now()}.json`;
    link.href = URL.createObjectURL(blob);
    link.click();
    URL.revokeObjectURL(link.href);
    addToast('JSON exported successfully', 'success');
  };

  const handleImportClick = () => {
    setOpen(false);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string);
        if (!Array.isArray(data.messages)) {
          addToast('Invalid flow file: missing messages array.', 'error');
          return;
        }
        if (state.messages.length > 0) {
          setPendingImport(data);
        } else {
          applyImport(data);
        }
      } catch {
        addToast('Failed to parse JSON file.', 'error');
      }
    };
    reader.readAsText(file);
    // Reset so the same file can be re-imported
    e.target.value = '';
  };

  const applyImport = (data: { messages: Message[]; businessProfile?: BusinessProfile }) => {
    dispatch({ type: 'SET_MESSAGES', messages: data.messages });
    if (data.businessProfile) {
      dispatch({ type: 'SET_BUSINESS_PROFILE', profile: data.businessProfile });
    }
    setPendingImport(null);
    addToast('Flow imported successfully', 'success');
  };

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setOpen(!open)}
        disabled={exporting}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-500 text-white text-sm rounded-lg hover:bg-primary-600 disabled:opacity-50 transition-colors"
      >
        {exporting ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
        Export
        <ChevronDown size={12} />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50">
          <button
            onClick={exportPNG}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Image size={14} className="text-gray-400" />
            Export as PNG
          </button>
          <button
            onClick={exportJSON}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <FileJson size={14} className="text-gray-400" />
            Export as JSON
          </button>
          <div className="border-t border-gray-100 my-1" />
          <button
            onClick={handleImportClick}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Upload size={14} className="text-gray-400" />
            Import JSON
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        className="hidden"
        onChange={handleFileChange}
      />

      <ConfirmDialog
        open={!!pendingImport}
        title="Replace Current Flow?"
        message="Importing this file will replace your current flow. Your existing messages will be lost."
        confirmLabel="Replace"
        onConfirm={() => pendingImport && applyImport(pendingImport)}
        onCancel={() => setPendingImport(null)}
      />
    </div>
  );
}
