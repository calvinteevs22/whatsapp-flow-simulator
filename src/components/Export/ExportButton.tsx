import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';

export default function ExportButton() {
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    const el = document.getElementById('phone-preview');
    if (!el) return;

    setExporting(true);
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
    } catch (err) {
      console.error('Export failed:', err);
    } finally {
      setExporting(false);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={exporting}
      className="flex items-center gap-1.5 px-3 py-1.5 bg-wa-header text-white text-sm rounded-lg hover:bg-wa-teal disabled:opacity-50 transition-colors"
    >
      {exporting ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
      Export PNG
    </button>
  );
}
