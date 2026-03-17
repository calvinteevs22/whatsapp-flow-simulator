import { useState, useMemo, useCallback } from 'react';
import PageTransition from '../components/Layout/PageTransition';
import SiteNav from '../components/Layout/SiteNav';
import UtilityCalculator from '../components/ROICalculator/UtilityCalculator';
import {
  countries, industries, scenarios, regionBenchmarks,
  getCountry, getIndustry, getChannelsForCountry, getRegions, getCountriesByRegion,
  deriveBasic, deriveAdv,
  fmt, fmtMoney, fmtLocal, pct, dm, fmtCpm,
  type CountryPricing, type IndustryBenchmark, type ChannelBenchmark,
  type BasicResult, type AdvancedResult, type Scenario,
} from '../data/roiData';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { Switch } from '../components/ui/switch';
import { Slider } from '../components/ui/slider';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from '../components/ui/tooltip';

// ─── Sub-components ────────────────────────────────────

function MetricCard({ label, value, sub, color, icon }: { label: string; value: string; sub?: string; color: string; icon?: string }) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs text-[#94a3b8] mb-1">{label}</div>
            <div className="text-xl font-bold" style={{ color }}>{value}</div>
            {sub && <div className="text-xs text-[#94a3b8] mt-0.5">{sub}</div>}
          </div>
          {icon && <span className="text-xl opacity-60">{icon}</span>}
        </div>
      </CardContent>
    </Card>
  );
}

function InsightBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg bg-[#0a1628] border border-[#1e3a5f] p-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-sm">💡</span>
        <span className="text-xs font-semibold text-[#25D366] uppercase tracking-wider">{title}</span>
      </div>
      <div className="text-sm text-[#94a3b8]">{children}</div>
    </div>
  );
}

function FunnelBar({ label, value, total, color }: { label: string; value: number; total: number; color: string }) {
  const width = total > 0 ? Math.max((value / total) * 100, 2) : 0;
  return (
    <div className="mb-2">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-[#94a3b8]">{label}</span>
        <span className="text-white font-medium">{fmt(value)}</span>
      </div>
      <div className="h-3 rounded-full bg-[#1e3a5f] overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${width}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

function BreakEvenCard({ messages, days }: { messages: number; days: number }) {
  return (
    <Card className="bg-gradient-to-br from-[#0f172a] to-[#162033] border-[#1e3a5f]">
      <CardContent className="p-5">
        <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-3">Break-Even Analysis</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#25D366]">{fmt(messages)}</div>
            <div className="text-xs text-[#94a3b8]">messages to break even</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#3b82f6]">~{days}</div>
            <div className="text-xs text-[#94a3b8]">days to break even</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ExecutiveSummary({ result, money }: { result: BasicResult; money: (n: number) => string }) {
  return (
    <Card className="bg-gradient-to-br from-[#0f172a] to-[#162033] border-[#25D366]/20">
      <CardContent className="p-5">
        <h4 className="text-sm font-semibold text-[#25D366] uppercase tracking-wider mb-3">📊 Executive Summary</h4>
        <div className="space-y-2 text-sm text-[#94a3b8]">
          <p>
            Sending <span className="text-white font-semibold">{fmt(result.monthlyMessages)}</span> WhatsApp marketing messages
            in <span className="text-white font-semibold">{result.country.name}</span> to
            the <span className="text-white font-semibold">{result.industry.name}</span> vertical:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Monthly investment: <span className="text-white font-medium">{money(result.totalCost)}</span></li>
            <li>Projected revenue: <span className="text-[#25D366] font-medium">{money(result.revenue)}</span></li>
            <li>Net profit: <span className={result.profit >= 0 ? 'text-[#22c55e] font-medium' : 'text-red-400 font-medium'}>{money(result.profit)}</span></li>
            <li>ROI: <span className="text-[#25D366] font-bold">{pct(result.roi)}</span></li>
            <li>Cost per conversion: <span className="text-white font-medium">{money(result.costPerConversion)}</span></li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Channel Scorecard (Advanced Mode) ─────────────────

function ChannelScorecard({ result, money }: { result: AdvancedResult; money: (n: number) => string }) {
  const sorted = [...result.channels].sort((a, b) => b.roi - a.roi);
  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider">Channel Scorecard</h4>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-[#94a3b8] border-b border-[#1e3a5f]">
              <th className="text-left py-2 pr-4">Channel</th>
              <th className="text-right py-2 px-2">Cost</th>
              <th className="text-right py-2 px-2">Revenue</th>
              <th className="text-right py-2 px-2">ROI</th>
              <th className="text-right py-2 px-2">Conversions</th>
              <th className="text-right py-2 pl-2">CPA</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((ch, i) => (
              <tr key={ch.channel.channel} className="border-b border-[#1e3a5f]/50 hover:bg-white/5">
                <td className="py-2.5 pr-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ch.channel.color }} />
                    <span className="text-white font-medium">{ch.channel.label}</span>
                    {i === 0 && <Badge className="ml-1">Best</Badge>}
                  </div>
                </td>
                <td className="text-right py-2.5 px-2 text-white">{money(ch.totalCost)}</td>
                <td className="text-right py-2.5 px-2 text-[#25D366]">{money(ch.revenue)}</td>
                <td className="text-right py-2.5 px-2">
                  <span className={ch.roi >= 0 ? 'text-[#22c55e] font-bold' : 'text-red-400 font-bold'}>{pct(ch.roi)}</span>
                </td>
                <td className="text-right py-2.5 px-2 text-white">{fmt(ch.converted)}</td>
                <td className="text-right py-2.5 pl-2 text-white">{money(ch.costPerConversion)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Shift Simulator ───────────────────────────────────

function ShiftSimulator({ result, money }: { result: AdvancedResult; money: (n: number) => string }) {
  const [shift, setShift] = useState(20);
  const wa = result.channels.find((c) => c.channel.channel === 'whatsapp');
  const others = result.channels.filter((c) => c.channel.channel !== 'whatsapp');
  if (!wa || others.length === 0) return null;

  const avgOtherRev = others.reduce((s, c) => s + c.revenue, 0) / others.length;
  const avgOtherCost = others.reduce((s, c) => s + c.totalCost, 0) / others.length;
  const shiftedMessages = Math.round(wa.monthlyMessages * (shift / 100));
  const additionalRevenue = shiftedMessages * (wa.revenuePerMessage - (avgOtherRev / wa.monthlyMessages));
  const costDelta = shiftedMessages * (wa.totalCost / wa.monthlyMessages - avgOtherCost / wa.monthlyMessages);

  return (
    <Card>
      <CardContent className="p-5">
        <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-3">📈 Budget Shift Simulator</h4>
        <p className="text-xs text-[#94a3b8] mb-4">What if you shifted budget from other channels to WhatsApp?</p>
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-[#94a3b8]">Shift to WhatsApp</span>
            <span className="text-white font-bold">{shift}%</span>
          </div>
          <Slider value={[shift]} onValueChange={([v]) => setShift(v)} min={0} max={50} step={5} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="text-center p-3 rounded-lg bg-[#162a46]">
            <div className="text-xs text-[#94a3b8]">Additional Messages</div>
            <div className="text-lg font-bold text-white">{fmt(shiftedMessages)}</div>
          </div>
          <div className="text-center p-3 rounded-lg bg-[#162a46]">
            <div className="text-xs text-[#94a3b8]">Projected Revenue Gain</div>
            <div className="text-lg font-bold text-[#25D366]">{money(Math.max(additionalRevenue, 0))}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── 12-Month Projection ──────────────────────────────

function ProjectionTable({ result, money }: { result: BasicResult; money: (n: number) => string }) {
  const months = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    const growth = 1 + (i * 0.02); // 2% growth per month
    const messages = Math.round(result.monthlyMessages * growth);
    const cost = messages * result.messageCost;
    const revenue = messages * result.revenuePerMessage * growth;
    const profit = revenue - cost;
    return { month, messages, cost, revenue, profit };
  });

  const totalRevenue = months.reduce((s, m) => s + m.revenue, 0);
  const totalCost = months.reduce((s, m) => s + m.cost, 0);

  return (
    <Card>
      <CardContent className="p-5">
        <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-3">📅 12-Month Projection</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-[#94a3b8] border-b border-[#1e3a5f]">
                <th className="text-left py-1.5">Month</th>
                <th className="text-right py-1.5">Messages</th>
                <th className="text-right py-1.5">Cost</th>
                <th className="text-right py-1.5">Revenue</th>
                <th className="text-right py-1.5">Profit</th>
              </tr>
            </thead>
            <tbody>
              {months.map((m) => (
                <tr key={m.month} className="border-b border-[#1e3a5f]/30 hover:bg-white/5">
                  <td className="py-1.5 text-white">Month {m.month}</td>
                  <td className="py-1.5 text-right text-white">{fmt(m.messages)}</td>
                  <td className="py-1.5 text-right text-red-400">{money(m.cost)}</td>
                  <td className="py-1.5 text-right text-[#25D366]">{money(m.revenue)}</td>
                  <td className={`py-1.5 text-right font-medium ${m.profit >= 0 ? 'text-[#22c55e]' : 'text-red-400'}`}>{money(m.profit)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-[#1e3a5f] font-semibold">
                <td className="py-2 text-white">Total</td>
                <td className="py-2 text-right text-white">{fmt(months.reduce((s, m) => s + m.messages, 0))}</td>
                <td className="py-2 text-right text-red-400">{money(totalCost)}</td>
                <td className="py-2 text-right text-[#25D366]">{money(totalRevenue)}</td>
                <td className={`py-2 text-right ${totalRevenue - totalCost >= 0 ? 'text-[#22c55e]' : 'text-red-400'}`}>{money(totalRevenue - totalCost)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Export Modal ──────────────────────────────────────

function ExportModal({ open, onClose, result, advResult, money }: {
  open: boolean;
  onClose: () => void;
  result: BasicResult | null;
  advResult: AdvancedResult | null;
  money: (n: number) => string;
}) {
  const exportCSV = () => {
    if (!result) return;
    const rows = [
      ['Metric', 'Value'],
      ['Country', result.country.name],
      ['Industry', result.industry.name],
      ['Monthly Messages', String(result.monthlyMessages)],
      ['Message Cost', `$${result.messageCost}`],
      ['Total Cost', `$${result.totalCost.toFixed(2)}`],
      ['Delivered', String(Math.round(result.delivered))],
      ['Opened', String(Math.round(result.opened))],
      ['Clicked', String(Math.round(result.clicked))],
      ['Converted', String(Math.round(result.converted))],
      ['Revenue', `$${result.revenue.toFixed(2)}`],
      ['Profit', `$${result.profit.toFixed(2)}`],
      ['ROI', pct(result.roi)],
    ];
    if (advResult) {
      rows.push(['', '']);
      rows.push(['Channel Comparison', '']);
      advResult.channels.forEach((ch) => {
        rows.push([`${ch.channel.label} ROI`, pct(ch.roi)]);
        rows.push([`${ch.channel.label} Revenue`, `$${ch.revenue.toFixed(2)}`]);
      });
    }
    const csv = rows.map((r) => r.join(',')).join('\n');
    download(csv, 'roi-report.csv', 'text/csv');
  };

  const exportText = () => {
    if (!result) return;
    let text = `WhatsApp ROI Report\n${'='.repeat(40)}\n\n`;
    text += `Country: ${result.country.name}\nIndustry: ${result.industry.name}\n`;
    text += `Monthly Messages: ${fmt(result.monthlyMessages)}\nAvg Order Value: $${result.avgOrderValue}\n\n`;
    text += `Results\n${'-'.repeat(20)}\n`;
    text += `Total Cost: ${money(result.totalCost)}\nRevenue: ${money(result.revenue)}\n`;
    text += `Profit: ${money(result.profit)}\nROI: ${pct(result.roi)}\n`;
    text += `Conversions: ${fmt(result.converted)}\nCost per Conversion: ${money(result.costPerConversion)}\n`;
    if (advResult) {
      text += `\nChannel Comparison\n${'-'.repeat(20)}\n`;
      advResult.channels.forEach((ch) => {
        text += `${ch.channel.label}: ROI ${pct(ch.roi)}, Revenue ${money(ch.revenue)}\n`;
      });
    }
    download(text, 'roi-report.txt', 'text/plain');
  };

  const exportHTML = () => {
    if (!result) return;
    const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>WhatsApp ROI Report</title>
<style>
body{font-family:system-ui,sans-serif;background:#0a1628;color:#e2e8f0;padding:40px;max-width:800px;margin:0 auto}
h1{color:#25D366;border-bottom:2px solid #1e3a5f;padding-bottom:12px}
h2{color:#94a3b8;font-size:14px;text-transform:uppercase;letter-spacing:1px;margin-top:32px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px;margin:16px 0}
.card{background:#0f1f35;border:1px solid #1e3a5f;border-radius:12px;padding:16px;text-align:center}
.card .label{font-size:12px;color:#94a3b8;margin-bottom:4px}
.card .value{font-size:24px;font-weight:700}
.green{color:#25D366}.red{color:#ef4444}.blue{color:#3b82f6}.white{color:#fff}
table{width:100%;border-collapse:collapse;margin:16px 0}
th,td{padding:8px 12px;text-align:left;border-bottom:1px solid #1e3a5f;font-size:14px}
th{color:#94a3b8;font-size:12px;text-transform:uppercase}
.footer{margin-top:40px;padding-top:16px;border-top:1px solid #1e3a5f;font-size:12px;color:#64748b}
</style></head><body>
<h1>📊 WhatsApp ROI Report</h1>
<p>${result.country.name} · ${result.industry.name} · ${fmt(result.monthlyMessages)} messages/month</p>
<h2>Key Metrics</h2>
<div class="grid">
<div class="card"><div class="label">Investment</div><div class="value white">${money(result.totalCost)}</div></div>
<div class="card"><div class="label">Revenue</div><div class="value green">${money(result.revenue)}</div></div>
<div class="card"><div class="label">Profit</div><div class="value ${result.profit >= 0 ? 'green' : 'red'}">${money(result.profit)}</div></div>
<div class="card"><div class="label">ROI</div><div class="value green">${pct(result.roi)}</div></div>
</div>
<h2>Conversion Funnel</h2>
<table>
<tr><th>Stage</th><th>Count</th><th>Rate</th></tr>
<tr><td>Messages Sent</td><td>${fmt(result.monthlyMessages)}</td><td>100%</td></tr>
<tr><td>Delivered</td><td>${fmt(result.delivered)}</td><td>98%</td></tr>
<tr><td>Opened</td><td>${fmt(result.opened)}</td><td>${pct(result.industry.openRate)}</td></tr>
<tr><td>Clicked</td><td>${fmt(result.clicked)}</td><td>${pct(result.industry.clickRate)}</td></tr>
<tr><td>Converted</td><td>${fmt(result.converted)}</td><td>${pct(result.industry.conversionRate)}</td></tr>
</table>
${advResult ? `
<h2>Channel Comparison</h2>
<table>
<tr><th>Channel</th><th>ROI</th><th>Revenue</th><th>CPA</th></tr>
${advResult.channels.map((ch) => `<tr><td>${ch.channel.label}</td><td>${pct(ch.roi)}</td><td>${money(ch.revenue)}</td><td>${money(ch.costPerConversion)}</td></tr>`).join('')}
</table>` : ''}
<div class="footer">Generated by WhatsApp Flow Simulator ROI Calculator · ${new Date().toLocaleDateString()}</div>
</body></html>`;
    download(html, 'roi-report.html', 'text/html');
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md" onClose={onClose}>
        <DialogHeader>
          <DialogTitle>Export ROI Report</DialogTitle>
          <DialogDescription>Choose your preferred export format.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 mt-4">
          <Button className="w-full justify-start gap-3" onClick={exportCSV}>
            <span className="text-lg">📄</span>
            <div className="text-left">
              <div className="font-medium">CSV Spreadsheet</div>
              <div className="text-xs text-[#94a3b8]">Import into Excel or Google Sheets</div>
            </div>
          </Button>
          <Button className="w-full justify-start gap-3" variant="outline" onClick={exportHTML}>
            <span className="text-lg">🌐</span>
            <div className="text-left">
              <div className="font-medium">HTML Report</div>
              <div className="text-xs text-[#94a3b8]">Styled, self-contained report</div>
            </div>
          </Button>
          <Button className="w-full justify-start gap-3" variant="outline" onClick={exportText}>
            <span className="text-lg">📝</span>
            <div className="text-left">
              <div className="font-medium">Text Summary</div>
              <div className="text-xs text-[#94a3b8]">Plain text for emails or docs</div>
            </div>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function download(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// ─── Quick Scenarios Modal ────────────────────────────

function ScenariosModal({ open, onClose, onSelect }: {
  open: boolean;
  onClose: () => void;
  onSelect: (s: Scenario) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl" onClose={onClose}>
        <DialogHeader>
          <DialogTitle>Quick Scenarios</DialogTitle>
          <DialogDescription>Pre-configured scenarios to explore ROI across different markets and industries.</DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 max-h-[60vh] overflow-auto">
          {scenarios.map((s) => {
            const country = getCountry(s.country);
            const industry = getIndustry(s.industry);
            return (
              <button
                key={s.id}
                onClick={() => { onSelect(s); onClose(); }}
                className="p-4 rounded-lg border border-[#1e3a5f] bg-[#162a46] hover:border-[#25D366]/30 text-left transition-all"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">{industry?.icon}</span>
                  <span className="text-sm font-medium text-white">{s.name}</span>
                </div>
                <p className="text-xs text-[#94a3b8] mb-2">{s.description}</p>
                <div className="flex gap-2 flex-wrap">
                  <Badge variant="secondary">{country?.name}</Badge>
                  <Badge variant="secondary">{fmt(s.monthlyMessages)} msgs</Badge>
                  <Badge variant="outline">{s.mode === 'advanced' ? 'Multi-Channel' : 'Basic'}</Badge>
                </div>
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ═══════════════════════════════════════════════════════
//  Main Page Component
// ═══════════════════════════════════════════════════════

export default function ROICalculatorPage() {
  // ─── Mode & View State ───
  const [mode, setMode] = useState<'marketing' | 'utility'>('marketing');
  const [calcMode, setCalcMode] = useState<'basic' | 'advanced'>('basic');
  const [step, setStep] = useState(1);

  // ─── Configuration State ───
  const [countryCode, setCountryCode] = useState('');
  const [industryId, setIndustryId] = useState('');
  const [monthlyMessages, setMonthlyMessages] = useState(50000);
  const [avgOrderValue, setAvgOrderValue] = useState(65);
  const [selectedChannels, setSelectedChannels] = useState<string[]>(['whatsapp']);

  // ─── UI State ───
  const [showLocalCurrency, setShowLocalCurrency] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [showScenarios, setShowScenarios] = useState(false);

  const country = getCountry(countryCode);
  const industry = getIndustry(industryId);

  // ─── Calculations ───
  const basicResult: BasicResult | null = useMemo(() => {
    if (!country || !industry) return null;
    return deriveBasic(country, industry, monthlyMessages, avgOrderValue);
  }, [country, industry, monthlyMessages, avgOrderValue]);

  const advResult: AdvancedResult | null = useMemo(() => {
    if (!country || !industry || calcMode !== 'advanced') return null;
    const channels = getChannelsForCountry(country).filter((ch) => selectedChannels.includes(ch.channel));
    if (channels.length === 0) return null;
    return deriveAdv(country, industry, channels, monthlyMessages, avgOrderValue);
  }, [country, industry, calcMode, selectedChannels, monthlyMessages, avgOrderValue]);

  const money = useCallback((n: number) => {
    return showLocalCurrency && country ? fmtLocal(n, country) : fmtMoney(n);
  }, [showLocalCurrency, country]);

  // ─── Scenario Load ───
  const loadScenario = (s: Scenario) => {
    setCountryCode(s.country);
    setIndustryId(s.industry);
    setMonthlyMessages(s.monthlyMessages);
    setAvgOrderValue(s.avgOrderValue);
    setCalcMode(s.mode);
    if (s.mode === 'advanced') {
      const c = getCountry(s.country);
      if (c) {
        const channels = getChannelsForCountry(c);
        setSelectedChannels(channels.map((ch) => ch.channel));
      }
    }
    setStep(5); // Jump to results
  };

  const toggleChannel = (ch: string) => {
    if (ch === 'whatsapp') return; // WhatsApp always included
    setSelectedChannels((prev) =>
      prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch]
    );
  };

  const regions = getRegions();

  // ─── Step Navigation ───
  const marketingSteps = calcMode === 'basic'
    ? ['Country', 'Industry', 'Configure', 'Results']
    : ['Country', 'Industry', 'Channels', 'Configure', 'Results'];

  const maxStep = marketingSteps.length;

  const canAdvance = (): boolean => {
    if (step === 1) return !!countryCode;
    if (step === 2) return !!industryId;
    if (step === 3 && calcMode === 'advanced') return selectedChannels.length >= 2;
    return true;
  };

  const stepIndicator = (
    <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
      {marketingSteps.map((label, i) => {
        const stepNum = i + 1;
        const active = step === stepNum;
        const completed = step > stepNum;
        return (
          <button
            key={label}
            onClick={() => stepNum <= step && setStep(stepNum)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              active ? 'bg-[#25D366] text-white' : completed ? 'bg-[#25D366]/20 text-[#25D366]' : 'bg-[#162a46] text-[#94a3b8]'
            }`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
              active ? 'bg-white/20' : completed ? 'bg-[#25D366]/30' : 'bg-white/5'
            }`}>
              {completed ? '✓' : stepNum}
            </span>
            {label}
          </button>
        );
      })}
    </div>
  );

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#0a1628]">
        <SiteNav />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          {/* ─── Header ─── */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                WhatsApp ROI Calculator
              </h1>
              <p className="text-sm text-[#94a3b8] mt-1">
                Estimate the return on investment for WhatsApp Business messaging
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={() => setShowScenarios(true)}>
                ⚡ Quick Scenarios
              </Button>
              {(basicResult || advResult) && (
                <Button variant="outline" size="sm" onClick={() => setShowExport(true)}>
                  📥 Export
                </Button>
              )}
            </div>
          </div>

          {/* ─── Mode Tabs ─── */}
          <Tabs value={mode} onValueChange={(v) => setMode(v as 'marketing' | 'utility')}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
              <TabsList>
                <TabsTrigger value="marketing">📣 Marketing ROI</TabsTrigger>
                <TabsTrigger value="utility">⚙️ Utility ROI</TabsTrigger>
              </TabsList>

              {mode === 'marketing' && (
                <div className="flex items-center gap-4">
                  <Tabs value={calcMode} onValueChange={(v) => { setCalcMode(v as 'basic' | 'advanced'); setStep(1); }}>
                    <TabsList>
                      <TabsTrigger value="basic">Basic</TabsTrigger>
                      <TabsTrigger value="advanced">Multi-Channel</TabsTrigger>
                    </TabsList>
                  </Tabs>
                  {country && (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#94a3b8]">USD</span>
                      <Switch checked={showLocalCurrency} onCheckedChange={setShowLocalCurrency} />
                      <span className="text-xs text-[#94a3b8]">{country.currency}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* ═══ Marketing Mode ═══ */}
            <TabsContent value="marketing">
              {stepIndicator}

              {/* Step 1: Country */}
              {step === 1 && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Select Your Country</h3>
                  <p className="text-sm text-[#94a3b8] mb-4">Choose your target market to get accurate WhatsApp pricing.</p>

                  {regions.map((region) => {
                    const regionCountries = getCountriesByRegion(region);
                    return (
                      <div key={region} className="mb-6">
                        <h4 className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider mb-2">{region}</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                          {regionCountries.map((c) => (
                            <button
                              key={c.code}
                              onClick={() => { setCountryCode(c.code); setStep(2); }}
                              className={`p-3 rounded-lg border text-left transition-all ${
                                countryCode === c.code
                                  ? 'border-[#25D366] bg-[#25D366]/10'
                                  : 'border-[#1e3a5f] bg-[#0f1f35] hover:border-[#25D366]/30'
                              }`}
                            >
                              <div className="text-sm font-medium text-white">{c.name}</div>
                              <div className="text-xs text-[#94a3b8] mt-0.5">
                                {c.currencySymbol} · {fmtCpm(c.marketing)}/msg
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Step 2: Industry */}
              {step === 2 && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Select Your Industry</h3>
                  <p className="text-sm text-[#94a3b8] mb-4">Industry benchmarks for open rates, click rates, and conversion rates.</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {industries.map((ind) => (
                      <button
                        key={ind.id}
                        onClick={() => { setIndustryId(ind.id); setStep(calcMode === 'advanced' ? 3 : 3); }}
                        className={`p-4 rounded-lg border text-left transition-all ${
                          industryId === ind.id
                            ? 'border-[#25D366] bg-[#25D366]/10'
                            : 'border-[#1e3a5f] bg-[#0f1f35] hover:border-[#25D366]/30'
                        }`}
                      >
                        <span className="text-xl mb-1 block">{ind.icon}</span>
                        <div className="text-sm font-medium text-white">{ind.name}</div>
                        <div className="flex gap-2 mt-2 flex-wrap">
                          <Badge variant="secondary">Open: {pct(ind.openRate)}</Badge>
                          <Badge variant="secondary">Conv: {pct(ind.conversionRate)}</Badge>
                        </div>
                      </button>
                    ))}
                  </div>
                  <Button variant="ghost" className="mt-4" onClick={() => setStep(1)}>← Back</Button>
                </div>
              )}

              {/* Step 3 (Advanced): Channel Selection */}
              {step === 3 && calcMode === 'advanced' && country && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Select Channels to Compare</h3>
                  <p className="text-sm text-[#94a3b8] mb-4">WhatsApp is always included. Select additional channels for comparison.</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {getChannelsForCountry(country).map((ch) => {
                      const selected = selectedChannels.includes(ch.channel);
                      const isWA = ch.channel === 'whatsapp';
                      return (
                        <button
                          key={ch.channel}
                          onClick={() => toggleChannel(ch.channel)}
                          className={`p-4 rounded-lg border text-center transition-all ${
                            selected
                              ? 'border-[#25D366] bg-[#25D366]/10'
                              : 'border-[#1e3a5f] bg-[#0f1f35] hover:border-[#25D366]/30'
                          } ${isWA ? 'ring-1 ring-[#25D366]/30' : ''}`}
                        >
                          <div className="w-4 h-4 rounded-full mx-auto mb-2" style={{ backgroundColor: ch.color }} />
                          <div className="text-sm font-medium text-white">{ch.label}</div>
                          <div className="text-xs text-[#94a3b8] mt-1">
                            {isWA ? fmtCpm(country.marketing) : fmtCpm(ch.costPerMessage)}/msg
                          </div>
                          {isWA && <Badge className="mt-1">Always On</Badge>}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="ghost" onClick={() => setStep(2)}>← Back</Button>
                    {selectedChannels.length >= 2 && (
                      <Button onClick={() => setStep(4)}>Configure →</Button>
                    )}
                  </div>
                </div>
              )}

              {/* Step 3 (Basic) / Step 4 (Advanced): Configure */}
              {((step === 3 && calcMode === 'basic') || (step === 4 && calcMode === 'advanced')) && country && industry && (
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Configure Your Campaign</h3>
                  <p className="text-sm text-[#94a3b8] mb-4">Adjust the parameters for your ROI calculation.</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardContent className="p-5">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-sm font-semibold text-white">Campaign Settings</h4>
                          <Badge variant="secondary">{country.name}</Badge>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <Label>Monthly Messages</Label>
                            <Input
                              type="number"
                              value={monthlyMessages}
                              onChange={(e) => setMonthlyMessages(Number(e.target.value) || 0)}
                              className="mt-1"
                            />
                            <Slider
                              value={[monthlyMessages]}
                              onValueChange={([v]) => setMonthlyMessages(v)}
                              min={1000}
                              max={500000}
                              step={1000}
                              className="mt-2"
                            />
                            <div className="flex justify-between text-xs text-[#94a3b8] mt-1">
                              <span>1K</span>
                              <span>500K</span>
                            </div>
                          </div>

                          <div>
                            <Label>Average Order Value (USD)</Label>
                            <Input
                              type="number"
                              value={avgOrderValue}
                              onChange={(e) => setAvgOrderValue(Number(e.target.value) || 0)}
                              className="mt-1"
                            />
                            <Slider
                              value={[avgOrderValue]}
                              onValueChange={([v]) => setAvgOrderValue(v)}
                              min={5}
                              max={5000}
                              step={5}
                              className="mt-2"
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-5">
                        <h4 className="text-sm font-semibold text-white mb-4">Industry Benchmarks</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-[#94a3b8]">Open Rate</span>
                            <span className="text-white font-medium">{pct(industry.openRate)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-[#94a3b8]">Click Rate</span>
                            <span className="text-white font-medium">{pct(industry.clickRate)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-[#94a3b8]">Conversion Rate</span>
                            <span className="text-white font-medium">{pct(industry.conversionRate)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-[#94a3b8]">Reply Rate</span>
                            <span className="text-white font-medium">{pct(industry.replyRate)}</span>
                          </div>
                          <hr className="border-[#1e3a5f]" />
                          <div className="flex justify-between text-sm">
                            <span className="text-[#94a3b8]">Cost per Message</span>
                            <span className="text-white font-medium">{fmtCpm(country.marketing)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-[#94a3b8]">Estimated Monthly Cost</span>
                            <span className="text-[#25D366] font-medium">{money(monthlyMessages * country.marketing)}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <Button variant="ghost" onClick={() => setStep(calcMode === 'advanced' ? 3 : 2)}>← Back</Button>
                    <Button onClick={() => setStep(calcMode === 'advanced' ? 5 : 4)}>Calculate ROI →</Button>
                  </div>
                </div>
              )}

              {/* Results Step */}
              {((step === 4 && calcMode === 'basic') || (step === 5 && calcMode === 'advanced')) && basicResult && (
                <div className="space-y-6">
                  {/* Top Metrics */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <MetricCard label="Total Investment" value={money(basicResult.totalCost)} color="#ffffff" icon="💰" />
                    <MetricCard label="Projected Revenue" value={money(basicResult.revenue)} color="#25D366" icon="📈" />
                    <MetricCard label="Net Profit" value={money(basicResult.profit)} color={basicResult.profit >= 0 ? '#22c55e' : '#ef4444'} icon="💵" />
                    <MetricCard label="ROI" value={pct(basicResult.roi)} sub={`${money(basicResult.revenuePerMessage)} per message`} color="#25D366" icon="🎯" />
                  </div>

                  {/* Funnel + Break-even */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardContent className="p-5">
                        <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-4">Conversion Funnel</h4>
                        <FunnelBar label="Messages Sent" value={basicResult.monthlyMessages} total={basicResult.monthlyMessages} color="#94a3b8" />
                        <FunnelBar label="Delivered (98%)" value={basicResult.delivered} total={basicResult.monthlyMessages} color="#3b82f6" />
                        <FunnelBar label={`Opened (${pct(basicResult.industry.openRate)})`} value={basicResult.opened} total={basicResult.monthlyMessages} color="#8b5cf6" />
                        <FunnelBar label={`Clicked (${pct(basicResult.industry.clickRate)})`} value={basicResult.clicked} total={basicResult.monthlyMessages} color="#f59e0b" />
                        <FunnelBar label={`Converted (${pct(basicResult.industry.conversionRate)})`} value={basicResult.converted} total={basicResult.monthlyMessages} color="#25D366" />
                      </CardContent>
                    </Card>

                    <div className="space-y-4">
                      <BreakEvenCard messages={basicResult.breakEvenMessages} days={basicResult.breakEvenDays} />
                      <InsightBox title="Key Insight">
                        {basicResult.roi > 2 ? (
                          <>With a <strong className="text-white">{pct(basicResult.roi)}</strong> ROI, WhatsApp marketing in {basicResult.country.name} for {basicResult.industry.name} shows strong potential. Your cost per conversion of <strong className="text-white">{money(basicResult.costPerConversion)}</strong> is efficient for this vertical.</>
                        ) : basicResult.roi > 0 ? (
                          <>Your projected ROI of <strong className="text-white">{pct(basicResult.roi)}</strong> is positive. Consider increasing volume or optimizing your message content to improve click-through rates.</>
                        ) : (
                          <>Current projections show a negative ROI. Consider targeting a segment with higher conversion rates, increasing your average order value, or reducing message volume to focus on high-intent audiences.</>
                        )}
                      </InsightBox>
                    </div>
                  </div>

                  {/* Executive Summary */}
                  <ExecutiveSummary result={basicResult} money={money} />

                  {/* Advanced: Channel Scorecard */}
                  {calcMode === 'advanced' && advResult && (
                    <>
                      <ChannelScorecard result={advResult} money={money} />

                      {/* Channel ROI Comparison Bars */}
                      <Card>
                        <CardContent className="p-5">
                          <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-4">ROI Comparison</h4>
                          <div className="space-y-3">
                            {[...advResult.channels].sort((a, b) => b.roi - a.roi).map((ch) => {
                              const maxRoi = Math.max(...advResult.channels.map((c) => Math.abs(c.roi)));
                              const barWidth = maxRoi > 0 ? Math.abs(ch.roi / maxRoi) * 100 : 0;
                              return (
                                <div key={ch.channel.channel} className="flex items-center gap-3">
                                  <div className="w-20 text-xs text-[#94a3b8] text-right">{ch.channel.label}</div>
                                  <div className="flex-1 h-6 rounded bg-[#162a46] overflow-hidden relative">
                                    <div
                                      className="h-full rounded transition-all"
                                      style={{ width: `${barWidth}%`, backgroundColor: ch.channel.color, opacity: 0.8 }}
                                    />
                                    <span className="absolute inset-y-0 right-2 flex items-center text-xs font-bold text-white">{pct(ch.roi)}</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                          {advResult.roiDelta > 0 && (
                            <InsightBox title="WhatsApp Advantage">
                              WhatsApp delivers <strong className="text-white">{dm(advResult.roiDelta)}</strong> more ROI than the next best channel in {country?.region}.
                            </InsightBox>
                          )}
                        </CardContent>
                      </Card>

                      <ShiftSimulator result={advResult} money={money} />
                    </>
                  )}

                  {/* 12-Month Projection */}
                  <ProjectionTable result={basicResult} money={money} />

                  {/* Action Bar */}
                  <div className="flex flex-wrap gap-2">
                    <Button variant="ghost" onClick={() => setStep(calcMode === 'advanced' ? 4 : 3)}>← Back to Configure</Button>
                    <Button variant="outline" onClick={() => setShowExport(true)}>📥 Export Report</Button>
                    <Button variant="outline" onClick={() => { setStep(1); setCountryCode(''); setIndustryId(''); }}>🔄 Start Over</Button>
                  </div>
                </div>
              )}
            </TabsContent>

            {/* ═══ Utility Mode ═══ */}
            <TabsContent value="utility">
              <UtilityCalculator showLocalCurrency={showLocalCurrency} />
            </TabsContent>
          </Tabs>
        </div>

        {/* Modals */}
        <ExportModal
          open={showExport}
          onClose={() => setShowExport(false)}
          result={basicResult}
          advResult={advResult}
          money={money}
        />
        <ScenariosModal
          open={showScenarios}
          onClose={() => setShowScenarios(false)}
          onSelect={loadScenario}
        />
      </div>
    </PageTransition>
  );
}
