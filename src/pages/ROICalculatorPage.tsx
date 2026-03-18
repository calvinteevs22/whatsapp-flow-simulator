import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/Layout/PageTransition';
import SiteNav from '../components/Layout/SiteNav';
import UtilityCalculator from '../components/ROICalculator/UtilityCalculator';
import {
  countries, industries, scenarios, regionBenchmarks,
  getCountry, getIndustry, getChannelsForCountry, getRegions, getCountriesByRegion,
  deriveBasic, deriveAdv, calcPayback, fmtPayback,
  fmt, fmtMoney, fmtLocal, pct, dm, fmtCpm, fmtRoi,
  generateTakeaways, calcBreakevenThresholds, calcSensitivity, deriveFromGoal,
  benchmarkRange, fmtRange, industryCaseStudies,
  defaultImplementationCosts, applyImplementationCosts,
  calcDelta, getChannelDefaults,
  calcMonthlyProjection, calcCombinedROI,
  type CountryPricing, type IndustryBenchmark, type ChannelBenchmark,
  type BasicResult, type AdvancedResult, type Scenario, type PaybackAnalysis,
  type GoalBasedResult, type BenchmarkRange, type CaseStudy,
  type ImplementationCosts, type CurrentStateInput, type DeltaResult,
  type ProjectionSummary, type CombinedROIResult,
  type UtilityAggregateResult,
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

function MetricCard({ label, value, sub, color, icon, delay = 0, animate = false }: { label: string; value: string; sub?: string; color: string; icon?: string; delay?: number; animate?: boolean }) {
  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 20 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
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
    </motion.div>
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

function FunnelBar({ label, value, total, color, delay = 0, animate = false }: { label: string; value: number; total: number; color: string; delay?: number; animate?: boolean }) {
  const width = total > 0 ? Math.max((value / total) * 100, 2) : 0;
  return (
    <div className="mb-2">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-[#94a3b8]">{label}</span>
        <span className="text-white font-medium">{fmt(value)}</span>
      </div>
      <div className="h-3 rounded-full bg-[#1e3a5f] overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={animate ? { width: '0%' } : false}
          animate={{ width: `${width}%` }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

function PaybackCard({ payback, money, animate = false }: { payback: PaybackAnalysis; money: (n: number) => string; animate?: boolean }) {
  const paybackLabel = fmtPayback(payback.paybackHours, payback.profitable);
  const breakevenPct = Math.round(payback.breakevenMessagesPct * 100);
  const barPosition = payback.profitable
    ? Math.min((payback.paybackHours / payback.conversionWindowHours) * 100, 100)
    : 100;

  return (
    <Card className="bg-gradient-to-br from-[#0f172a] to-[#162033] border-[#1e3a5f]">
      <CardContent className="p-5">
        <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-4">💰 Payback Analysis</h4>

        {/* Top metrics */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#25D366]">{paybackLabel}</div>
            <div className="text-xs text-[#94a3b8]">payback per broadcast</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#3b82f6]">{payback.profitable ? `${breakevenPct}%` : '—'}</div>
            <div className="text-xs text-[#94a3b8]">of messages to break even</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#22c55e]">{money(payback.profitPerBroadcast)}</div>
            <div className="text-xs text-[#94a3b8]">profit per broadcast</div>
          </div>
        </div>

        {/* Timeline bar */}
        <div className="mb-4">
          <div className="flex justify-between text-[10px] text-[#94a3b8] mb-1">
            <span>Broadcast sent</span>
            <span>24h</span>
            <span>48h</span>
            <span>{payback.conversionWindowHours}h</span>
          </div>
          <div className="relative h-3 rounded-full bg-[#1e3a5f] overflow-hidden">
            {payback.profitable ? (
              <>
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-l-full bg-gradient-to-r from-red-500/60 to-amber-500/60"
                  initial={animate ? { width: '0%' } : false}
                  animate={{ width: `${barPosition}%` }}
                  transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
                />
                <motion.div
                  className="absolute inset-y-0 right-0 rounded-r-full bg-gradient-to-r from-[#25D366]/60 to-[#22c55e]/60"
                  initial={animate ? { width: '0%' } : false}
                  animate={{ width: `${100 - barPosition}%` }}
                  transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
                />
              </>
            ) : (
              <div className="absolute inset-0 rounded-full bg-red-500/40" />
            )}
          </div>
          <div className="flex justify-between text-[10px] mt-1">
            <span className="text-red-400">← Cost recovery</span>
            {payback.profitable && <span className="text-[#25D366]">Profit →</span>}
          </div>
        </div>

        {/* Bottom callouts */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-white/5 text-center">
            <div className="text-xs text-[#94a3b8]">For every $1 invested</div>
            <div className="text-lg font-bold text-[#25D366]">${payback.revenuePerDollar.toFixed(2)}</div>
            <div className="text-[10px] text-[#94a3b8]">in revenue</div>
          </div>
          <div className="p-3 rounded-lg bg-white/5 text-center">
            <div className="text-xs text-[#94a3b8]">Annual projected</div>
            <div className="text-lg font-bold text-[#22c55e]">{money(payback.annualProfit)}</div>
            <div className="text-[10px] text-[#94a3b8]">{payback.profitable ? 'profit' : 'loss'}</div>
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
            <li>ROAS: <span className="text-[#25D366] font-bold">{fmtRoi(result.roi)}</span></li>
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
              <th className="text-right py-2 px-2">ROAS</th>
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
                  <span className={ch.roi >= 0 ? 'text-[#22c55e] font-bold' : 'text-red-400 font-bold'}>{fmtRoi(ch.roi)}</span>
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
  if (!wa || others.length === 0 || wa.monthlyMessages <= 0) return null;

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

// ─── Payback Comparison (Advanced Mode) ─────────────────

function PaybackComparison({ result, broadcastsPerMonth, conversionWindow, money }: { result: AdvancedResult; broadcastsPerMonth: number; conversionWindow: 'immediate' | 'fast' | 'considered'; money: (n: number) => string }) {
  const channelPaybacks = [...result.channels]
    .sort((a, b) => b.roi - a.roi)
    .map((ch) => {
      const costPB = ch.totalCost / broadcastsPerMonth;
      const revPB = ch.revenue / broadcastsPerMonth;
      const profPB = ch.profit / broadcastsPerMonth;
      return { ch, pb: calcPayback(costPB, revPB, profPB, broadcastsPerMonth, conversionWindow) };
    });

  return (
    <Card>
      <CardContent className="p-5">
        <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-3">⏱️ Payback Comparison</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-[#94a3b8] border-b border-[#1e3a5f]">
                <th className="text-left py-2 pr-4">Channel</th>
                <th className="text-right py-2 px-2">Payback</th>
                <th className="text-right py-2 px-2">Profit Window</th>
                <th className="text-right py-2 px-2">Per $1 Invested</th>
                <th className="text-right py-2 pl-2">Annual Profit</th>
              </tr>
            </thead>
            <tbody>
              {channelPaybacks.map(({ ch, pb }, i) => (
                <tr key={ch.channel.channel} className="border-b border-[#1e3a5f]/50 hover:bg-white/5">
                  <td className="py-2.5 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ch.channel.color }} />
                      <span className="text-white font-medium">{ch.channel.label}</span>
                      {i === 0 && <Badge className="ml-1">Best ROI</Badge>}
                    </div>
                  </td>
                  <td className="text-right py-2.5 px-2 text-[#25D366] font-medium">{fmtPayback(pb.paybackHours, pb.profitable)}</td>
                  <td className="text-right py-2.5 px-2 text-white">{pb.profitable ? `${Math.round(pb.profitWindowHours)}h profit window` : '—'}</td>
                  <td className="text-right py-2.5 px-2 text-white">${pb.revenuePerDollar.toFixed(2)}</td>
                  <td className="text-right py-2.5 pl-2">
                    <span className={pb.profitable ? 'text-[#22c55e]' : 'text-red-400'}>{money(pb.annualProfit)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Editable Rate Row ────────────────────────────────

function RateRow({ label, value, editable, onChange, range }: {
  label: string; value: number; editable: boolean; onChange: (v: number) => void; range?: BenchmarkRange;
}) {
  if (editable) {
    return (
      <div className="flex justify-between items-center text-sm">
        <span className="text-[#94a3b8]">{label}</span>
        <div className="flex items-center gap-1">
          <Input
            type="number"
            value={parseFloat((value * 100).toFixed(1))}
            onChange={(e) => onChange(Number(e.target.value) / 100)}
            className="w-20 text-right py-1 px-2 text-xs h-7"
            step={0.1}
            min={0}
            max={100}
          />
          <span className="text-[#94a3b8] text-xs w-3">%</span>
        </div>
      </div>
    );
  }
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className="text-[#94a3b8]">{label}</span>
        <span className="text-white font-medium">{pct(value)}</span>
      </div>
      {range && (
        <div className="text-[10px] text-[#64748b] text-right mt-0.5">
          Range: {pct(range.low)} – {pct(range.high)}
        </div>
      )}
    </div>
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
    const pb = calcPayback(result.costPerBroadcast, result.revenuePerBroadcast, result.profitPerBroadcast, result.broadcastsPerMonth, result.industry.conversionWindow);
    const rows = [
      ['Metric', 'Value'],
      ['Country', result.country.name],
      ['Industry', result.industry.name],
      ['Messages per Broadcast', String(result.messagesPerBroadcast)],
      ['Broadcasts per Month', String(result.broadcastsPerMonth)],
      ['Total Monthly Messages', String(result.monthlyMessages)],
      ['Message Cost', `$${result.messageCost}`],
      ['Total Cost', `$${result.totalCost.toFixed(2)}`],
      ['Delivered', String(Math.round(result.delivered))],
      ['Opened', String(Math.round(result.opened))],
      ['Clicked', String(Math.round(result.clicked))],
      ['Converted', String(Math.round(result.converted))],
      ['Revenue', `$${result.revenue.toFixed(2)}`],
      ['Profit', `$${result.profit.toFixed(2)}`],
      ['ROAS', fmtRoi(result.roi)],
      ['Payback Period', fmtPayback(pb.paybackHours, pb.profitable)],
      ['Breakeven Messages %', `${Math.round(pb.breakevenMessagesPct * 100)}%`],
      ['Profit per Broadcast', `$${pb.profitPerBroadcast.toFixed(2)}`],
      ['Annual Projected Profit', `$${pb.annualProfit.toFixed(2)}`],
    ];
    if (advResult) {
      rows.push(['', '']);
      rows.push(['Channel Comparison', '']);
      advResult.channels.forEach((ch) => {
        rows.push([`${ch.channel.label} ROAS`, fmtRoi(ch.roi)]);
        rows.push([`${ch.channel.label} Revenue`, `$${ch.revenue.toFixed(2)}`]);
      });
    }
    const csv = rows.map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(',')).join('\n');
    download(csv, 'roi-report.csv', 'text/csv');
  };

  const exportText = () => {
    if (!result) return;
    const pb = calcPayback(result.costPerBroadcast, result.revenuePerBroadcast, result.profitPerBroadcast, result.broadcastsPerMonth, result.industry.conversionWindow);
    let text = `WhatsApp ROI Report\n${'='.repeat(40)}\n\n`;
    text += `Country: ${result.country.name}\nIndustry: ${result.industry.name}\n`;
    text += `Messages per Broadcast: ${fmt(result.messagesPerBroadcast)}\nBroadcasts per Month: ${result.broadcastsPerMonth}\nTotal Monthly Messages: ${fmt(result.monthlyMessages)}\nAvg Order Value: $${result.avgOrderValue}\n\n`;
    text += `Results\n${'-'.repeat(20)}\n`;
    text += `Total Cost: ${money(result.totalCost)}\nRevenue: ${money(result.revenue)}\n`;
    text += `Profit: ${money(result.profit)}\nROAS: ${fmtRoi(result.roi)}\n`;
    text += `Conversions: ${fmt(result.converted)}\nCost per Conversion: ${money(result.costPerConversion)}\n`;
    text += `\nPayback Analysis\n${'-'.repeat(20)}\n`;
    text += `Payback Period: ${fmtPayback(pb.paybackHours, pb.profitable)}\n`;
    text += `Breakeven Messages: ${Math.round(pb.breakevenMessagesPct * 100)}% of broadcast\n`;
    text += `Profit per Broadcast: ${money(pb.profitPerBroadcast)}\n`;
    text += `Revenue per $1 Invested: $${pb.revenuePerDollar.toFixed(2)}\n`;
    text += `Annual Projected Profit: ${money(pb.annualProfit)}\n`;
    if (advResult) {
      text += `\nChannel Comparison\n${'-'.repeat(20)}\n`;
      advResult.channels.forEach((ch) => {
        text += `${ch.channel.label}: ROAS ${fmtRoi(ch.roi)}, Revenue ${money(ch.revenue)}\n`;
      });
    }
    download(text, 'roi-report.txt', 'text/plain');
  };

  const exportHTML = () => {
    if (!result) return;
    const pb = calcPayback(result.costPerBroadcast, result.revenuePerBroadcast, result.profitPerBroadcast, result.broadcastsPerMonth, result.industry.conversionWindow);
    const barPos = pb.profitable ? Math.min((pb.paybackHours / pb.conversionWindowHours) * 100, 100) : 100;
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
.bar-track{background:#1e3a5f;border-radius:6px;height:12px;overflow:hidden;margin:12px 0}
.bar-payback{height:100%;border-radius:6px 0 0 6px;background:linear-gradient(to right,#ef4444aa,#f59e0baa)}
.bar-profit{height:100%;border-radius:0 6px 6px 0;background:linear-gradient(to right,#25D366aa,#22c55eaa);float:right}
.footer{margin-top:40px;padding-top:16px;border-top:1px solid #1e3a5f;font-size:12px;color:#64748b}
</style></head><body>
<h1>WhatsApp ROI Report</h1>
<p>${result.country.name} · ${result.industry.name} · ${fmt(result.messagesPerBroadcast)} msgs/broadcast × ${result.broadcastsPerMonth}/month</p>
<h2>Key Metrics</h2>
<div class="grid">
<div class="card"><div class="label">Investment</div><div class="value white">${money(result.totalCost)}</div></div>
<div class="card"><div class="label">Revenue</div><div class="value green">${money(result.revenue)}</div></div>
<div class="card"><div class="label">Profit</div><div class="value ${result.profit >= 0 ? 'green' : 'red'}">${money(result.profit)}</div></div>
<div class="card"><div class="label">ROAS</div><div class="value green">${fmtRoi(result.roi)}</div></div>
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
<h2>Payback Analysis</h2>
<div class="grid">
<div class="card"><div class="label">Payback Period</div><div class="value green">${fmtPayback(pb.paybackHours, pb.profitable)}</div></div>
<div class="card"><div class="label">Breakeven</div><div class="value blue">${pb.profitable ? `${Math.round(pb.breakevenMessagesPct * 100)}%` : '—'}</div></div>
<div class="card"><div class="label">Per $1 Invested</div><div class="value green">$${pb.revenuePerDollar.toFixed(2)}</div></div>
<div class="card"><div class="label">Annual Profit</div><div class="value ${pb.profitable ? 'green' : 'red'}">${money(pb.annualProfit)}</div></div>
</div>
<div class="bar-track"><div class="bar-payback" style="width:${barPos}%;float:left"></div><div class="bar-profit" style="width:${100 - barPos}%"></div></div>
<p style="font-size:12px;color:#94a3b8">← Cost recovery | Profit →</p>
${advResult ? `
<h2>Channel Comparison</h2>
<table>
<tr><th>Channel</th><th>ROAS</th><th>Revenue</th><th>CPA</th></tr>
${advResult.channels.map((ch) => `<tr><td>${ch.channel.label}</td><td>${fmtRoi(ch.roi)}</td><td>${money(ch.revenue)}</td><td>${money(ch.costPerConversion)}</td></tr>`).join('')}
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

// ─── Key Takeaways (Feature 3) ─────────────────────────

function KeyTakeaways({ result, payback, advResult, money }: {
  result: BasicResult;
  payback: PaybackAnalysis;
  advResult: AdvancedResult | null;
  money: (n: number) => string;
}) {
  const takeaways = useMemo(
    () => generateTakeaways(result, payback, advResult),
    [result, payback, advResult],
  );

  if (takeaways.length === 0) return null;

  const copyText = async (text: string) => {
    try { await navigator.clipboard.writeText(text); } catch {}
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {takeaways.map((t, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="relative group rounded-xl border-l-4 border-[#25D366] bg-gradient-to-r from-[#25D366]/5 to-transparent p-4"
        >
          <div className="text-lg font-bold text-white mb-1">{t.emphasis}</div>
          <div className="text-sm text-[#94a3b8]">{t.text}</div>
          <button
            onClick={() => copyText(t.text)}
            className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#94a3b8] hover:text-white"
            title="Copy"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
          </button>
        </motion.div>
      ))}
    </div>
  );
}

// ─── Breakeven Panel (Feature 4) ───────────────────────

function BreakevenPanel({ result, money }: { result: BasicResult; money: (n: number) => string }) {
  const thresholds = useMemo(
    () => calcBreakevenThresholds(result.country, result.industry, result.avgOrderValue),
    [result],
  );

  if (!thresholds.perUnitProfitable && thresholds.minConversionRate >= 1) return null;

  const rows = [
    {
      label: 'Minimum Conversion Rate to Break Even',
      breakeven: pct(thresholds.minConversionRate),
      actual: pct(thresholds.actualConversionRate),
      safetyMargin: thresholds.conversionSafetyMargin,
      barPct: thresholds.conversionSafetyMargin > 0
        ? Math.min((1 / thresholds.conversionSafetyMargin) * 100, 100)
        : 100,
    },
    {
      label: 'Minimum Avg Order Value to Break Even',
      breakeven: money(thresholds.minAOV),
      actual: money(thresholds.actualAOV),
      safetyMargin: thresholds.aovSafetyMargin,
      barPct: thresholds.aovSafetyMargin > 0
        ? Math.min((1 / thresholds.aovSafetyMargin) * 100, 100)
        : 100,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <Card className="bg-gradient-to-br from-[#0f172a] to-[#162033] border-[#1e3a5f]">
        <CardContent className="p-5">
          <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-4">🛡️ Breakeven Safety Margins</h4>
          <div className="space-y-5">
            {rows.map((row, i) => (
              <div key={i}>
                <div className="text-xs text-[#94a3b8] mb-2">{row.label}</div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-amber-400">Breakeven: {row.breakeven}</span>
                  <span className="text-[#25D366]">Actual: {row.actual}</span>
                </div>
                <div className="relative h-3 rounded-full bg-[#1e3a5f] overflow-hidden">
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-l-full bg-amber-500/40"
                    initial={{ width: '0%' }}
                    animate={{ width: `${row.barPct}%` }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.2 }}
                  />
                  <motion.div
                    className="absolute inset-y-0 rounded-r-full bg-[#25D366]/50"
                    style={{ left: `${row.barPct}%` }}
                    initial={{ width: '0%' }}
                    animate={{ width: `${100 - row.barPct}%` }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.2 }}
                  />
                </div>
                {row.safetyMargin > 1 && (
                  <Badge className="mt-2 bg-[#25D366]/10 text-[#25D366] border-[#25D366]/30">
                    {row.safetyMargin.toFixed(1)}x safety margin
                  </Badge>
                )}
              </div>
            ))}
          </div>
          {thresholds.conversionSafetyMargin > 3 && (
            <div className="mt-4">
              <InsightBox title="Low Risk">
                Your actual conversion rate is {thresholds.conversionSafetyMargin.toFixed(1)}x above breakeven — the investment remains profitable even with significantly below-average performance.
              </InsightBox>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── Sensitivity Panel (Feature 5) ─────────────────────

function SensitivityPanel({ result, money }: { result: BasicResult; money: (n: number) => string }) {
  const scenarios = useMemo(
    () => calcSensitivity(result.country, result.industry, result.messagesPerBroadcast, result.broadcastsPerMonth, result.avgOrderValue),
    [result],
  );

  const colors = ['#f59e0b', '#ffffff', '#22c55e'];
  const bgColors = ['bg-amber-500/5', 'bg-white/5', 'bg-green-500/5'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
    >
      <Card className="bg-gradient-to-br from-[#0f172a] to-[#162033] border-[#1e3a5f]">
        <CardContent className="p-5">
          <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-4">📊 Sensitivity Analysis</h4>
          <p className="text-xs text-[#94a3b8] mb-4">What if performance differs from benchmarks?</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {scenarios.map((s, i) => (
              <div key={s.label} className={`rounded-xl p-4 ${bgColors[i]} border border-[#1e3a5f]`}>
                <div className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: colors[i] }}>
                  {s.label}
                  <span className="ml-1 text-[#94a3b8] normal-case font-normal">
                    ({s.multiplier === 1 ? 'baseline' : `${Math.round(s.multiplier * 100)}% of expected revenue`})
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#94a3b8]">Revenue</span>
                    <span className="text-white font-medium">{money(s.revenue)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#94a3b8]">Profit</span>
                    <span className={s.profitable ? 'text-[#22c55e] font-medium' : 'text-red-400 font-medium'}>{money(s.profit)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#94a3b8]">ROAS</span>
                    <span className="text-white font-medium">{fmtRoi(s.roi)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#94a3b8]">Payback</span>
                    <span className="text-white font-medium">{fmtPayback(s.paybackHours, s.profitable)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {scenarios[0].profitable && (
            <div className="mt-4">
              <InsightBox title="Even in the worst case">
                Even at 70% of expected revenue, the campaign projects <strong className="text-white">{money(scenarios[0].profit)}</strong> in monthly profit with a <strong className="text-white">{fmtRoi(scenarios[0].roi)}</strong> ROAS.
              </InsightBox>
            </div>
          )}
          {!scenarios[0].profitable && scenarios[1].profitable && (
            <div className="mt-4">
              <InsightBox title="Moderate Risk">
                The investment carries moderate risk — at expected benchmarks it&apos;s profitable, but significantly below-average performance could result in a loss. Consider starting with lower volume to validate performance.
              </InsightBox>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── Methodology Section (Feature 7) ───────────────────

function MethodologySection() {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
    >
      <Card className="border-[#1e3a5f]">
        <button
          onClick={() => setOpen(!open)}
          className="w-full p-5 flex items-center justify-between text-left"
        >
          <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider">📚 Methodology & Sources</h4>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-transform ${open ? 'rotate-180' : ''}`}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        {open && (
          <CardContent className="px-5 pb-5 pt-0 space-y-4 text-sm text-[#94a3b8]">
            <div>
              <h5 className="text-xs font-semibold text-white uppercase tracking-wider mb-1">Pricing Source</h5>
              <p>Per-message rates sourced from Meta&apos;s official WhatsApp Business Platform pricing (business.whatsapp.com/products/platform-pricing). Last verified: March 2026.</p>
            </div>
            <div>
              <h5 className="text-xs font-semibold text-white uppercase tracking-wider mb-1">Industry Benchmarks</h5>
              <p>Open rates, click rates, and conversion rates are aggregated from WhatsApp Business API partner data across 15 industry verticals. Benchmarks represent median performance for businesses with active WhatsApp marketing programs.</p>
            </div>
            <div>
              <h5 className="text-xs font-semibold text-white uppercase tracking-wider mb-1">Calculation Model</h5>
              <p>Revenue funnel: Messages Sent &times; 98% Deliverability &times; Open Rate &times; Click Rate &times; Conversion Rate &times; Average Order Value. ROAS = Total Revenue &divide; Total Investment. Revenue from each broadcast accrues over a conversion window (up to 72 hours) following an industry-specific decay curve. Payback is calculated per broadcast.</p>
            </div>
            <div>
              <h5 className="text-xs font-semibold text-white uppercase tracking-wider mb-1">Key Assumptions</h5>
              <ul className="list-disc list-inside space-y-1 ml-1">
                <li>98% deliverability rate</li>
                <li>Revenue accrues per broadcast over industry-specific conversion window (24-72h)</li>
                <li>No fixed costs (BSP fees, setup) included</li>
                <li>No message volume discounts applied</li>
                <li>Single-touch attribution model</li>
                <li>Benchmark ranges shown as ±30% of median industry values</li>
                <li>Optional: BSP fees and setup costs can be included</li>
              </ul>
            </div>
            <div className="pt-2 border-t border-[#1e3a5f]">
              <p className="text-xs italic text-[#64748b]">
                Disclaimer: Projections are estimates based on industry benchmarks. Actual results vary based on message content quality, audience targeting, send timing, and other factors.
              </p>
            </div>
          </CardContent>
        )}
      </Card>
    </motion.div>
  );
}

// ─── Case Study Callouts (Feature 2) ──────────────────

function CaseStudyCallouts({ industryId }: { industryId: string }) {
  const studies = industryCaseStudies[industryId];
  if (!studies || studies.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.85 }}
    >
      <Card className="bg-gradient-to-br from-[#0f172a] to-[#162033] border-[#1e3a5f]">
        <CardContent className="p-5">
          <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-4">📋 Industry Case Studies</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {studies.map((study, i) => (
              <div key={i} className="rounded-xl border border-[#1e3a5f] bg-[#0a1628] p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-medium text-white">{study.company}</span>
                  {study.verified && (
                    <Badge className="bg-[#25D366]/10 text-[#25D366] border-[#25D366]/30 text-[10px] px-1.5 py-0">
                      Verified
                    </Badge>
                  )}
                </div>
                <div className="text-xs text-[#94a3b8] mb-1">{study.metric}</div>
                <div className="text-sm text-white font-medium mb-2">{study.result}</div>
                {study.verified && study.source !== 'Industry estimate' ? (
                  <a
                    href={study.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-[#25D366] hover:underline"
                  >
                    View source →
                  </a>
                ) : (
                  <span className="text-[10px] text-[#64748b] italic">Based on industry benchmarks</span>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── Delta Comparison Panel (Feature 4) ───────────────

function DeltaComparisonPanel({ delta, money }: { delta: DeltaResult; money: (n: number) => string }) {
  const deltaColor = (v: number, inverse = false) => {
    const positive = inverse ? v < 0 : v > 0;
    return positive ? 'text-[#22c55e]' : v === 0 ? 'text-white' : 'text-red-400';
  };
  const fmtDelta = (v: number) => (v >= 0 ? '+' : '') + money(v);
  const fmtPctDelta = (v: number) => (v >= 0 ? '+' : '') + pct(v);

  const rows = [
    { label: 'Monthly Spend', current: money(delta.currentSpend), wa: money(delta.whatsappSpend), delta: fmtDelta(delta.spendDelta), color: deltaColor(delta.spendDelta, true) },
    { label: 'Monthly Revenue', current: money(delta.currentRevenue), wa: money(delta.whatsappRevenue), delta: `${fmtDelta(delta.revenueDelta)} (${fmtPctDelta(delta.revenueDeltaPercent)})`, color: deltaColor(delta.revenueDelta) },
    { label: 'Conversions', current: fmt(delta.currentConversions), wa: fmt(delta.whatsappConversions), delta: `${(delta.conversionsDelta >= 0 ? '+' : '')}${fmt(delta.conversionsDelta)} (${fmtPctDelta(delta.conversionsDeltaPercent)})`, color: deltaColor(delta.conversionsDelta) },
    { label: 'ROI', current: fmtRoi(delta.currentRoi), wa: fmtRoi(delta.whatsappRoi), delta: dm(delta.roiDelta), color: deltaColor(delta.roiDelta) },
    { label: 'Net Profit Delta', current: '', wa: '', delta: fmtDelta(delta.profitDelta), color: deltaColor(delta.profitDelta) },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.65 }}
    >
      <Card className="bg-gradient-to-br from-[#0f172a] to-[#162033] border-[#1e3a5f]">
        <CardContent className="p-5">
          <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-4">🔄 {delta.currentChannel} vs WhatsApp Comparison</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-[#94a3b8] border-b border-[#1e3a5f]">
                  <th className="text-left py-2 pr-4">Metric</th>
                  <th className="text-right py-2 px-2">{delta.currentChannel}</th>
                  <th className="text-right py-2 px-2">WhatsApp</th>
                  <th className="text-right py-2 pl-2">Delta</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-b border-[#1e3a5f]/50">
                    <td className="py-2.5 pr-4 text-[#94a3b8]">{row.label}</td>
                    <td className="text-right py-2.5 px-2 text-white">{row.current}</td>
                    <td className="text-right py-2.5 px-2 text-white">{row.wa}</td>
                    <td className={`text-right py-2.5 pl-2 font-medium ${row.color}`}>{row.delta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── Projection Table (Feature 5) ─────────────────────

function ProjectionTable({ projection, money }: { projection: ProjectionSummary; money: (n: number) => string }) {
  const maxCumValue = Math.max(...projection.months.map((m) => Math.max(m.cumulativeCost, m.cumulativeRevenue)));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.9 }}
    >
      <Card className="bg-gradient-to-br from-[#0f172a] to-[#162033] border-[#1e3a5f]">
        <CardContent className="p-5">
          <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-4">📅 12-Month Projection</h4>

          {/* Summary row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
            <div className="text-center p-3 rounded-lg bg-white/5">
              <div className="text-xs text-[#94a3b8]">12-Month Cost</div>
              <div className="text-lg font-bold text-white">{money(projection.totalCost12)}</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-white/5">
              <div className="text-xs text-[#94a3b8]">12-Month Revenue</div>
              <div className="text-lg font-bold text-[#25D366]">{money(projection.totalRevenue12)}</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-white/5">
              <div className="text-xs text-[#94a3b8]">12-Month Profit</div>
              <div className={`text-lg font-bold ${projection.totalProfit12 >= 0 ? 'text-[#22c55e]' : 'text-red-400'}`}>{money(projection.totalProfit12)}</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-white/5">
              <div className="text-xs text-[#94a3b8]">Break-even Month</div>
              <div className="text-lg font-bold text-[#25D366]">{projection.breakevenMonth > 0 ? `Month ${projection.breakevenMonth}` : 'N/A'}</div>
            </div>
          </div>

          {/* Monthly table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-[#94a3b8] border-b border-[#1e3a5f]">
                  <th className="text-left py-2 pr-2 w-12">Month</th>
                  <th className="text-right py-2 px-2">Cost</th>
                  <th className="text-right py-2 px-2">Revenue</th>
                  <th className="py-2 px-2 w-48 hidden sm:table-cell">Cumulative</th>
                  <th className="text-right py-2 pl-2">Cum. Profit</th>
                </tr>
              </thead>
              <tbody>
                {projection.months.map((m) => {
                  const costBarW = maxCumValue > 0 ? (m.cumulativeCost / maxCumValue) * 100 : 0;
                  const revBarW = maxCumValue > 0 ? (m.cumulativeRevenue / maxCumValue) * 100 : 0;
                  return (
                    <tr
                      key={m.month}
                      className={`border-b border-[#1e3a5f]/30 ${m.breakeven && m.month === projection.breakevenMonth ? 'bg-[#25D366]/5' : ''}`}
                    >
                      <td className="py-2 pr-2 text-white font-medium">{m.label}</td>
                      <td className="text-right py-2 px-2 text-red-400">{money(m.monthlyCost)}</td>
                      <td className="text-right py-2 px-2 text-[#25D366]">{money(m.monthlyRevenue)}</td>
                      <td className="py-2 px-2 hidden sm:table-cell">
                        <div className="space-y-0.5">
                          <div className="h-2 rounded-full bg-[#1e3a5f] overflow-hidden">
                            <div className="h-full rounded-full bg-red-500/50" style={{ width: `${costBarW}%` }} />
                          </div>
                          <div className="h-2 rounded-full bg-[#1e3a5f] overflow-hidden">
                            <div className="h-full rounded-full bg-[#25D366]/50" style={{ width: `${revBarW}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className={`text-right py-2 pl-2 font-medium ${m.cumulativeProfit >= 0 ? 'text-[#22c55e]' : 'text-red-400'}`}>
                        {money(m.cumulativeProfit)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Legend */}
          <div className="flex gap-4 mt-3 text-[10px] text-[#94a3b8]">
            <div className="flex items-center gap-1">
              <div className="w-3 h-2 rounded bg-red-500/50" />
              <span>Cumulative Cost</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-2 rounded bg-[#25D366]/50" />
              <span>Cumulative Revenue</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── Combined ROI Panel (Feature 6) ───────────────────

function CombinedROIPanel({ combined, money }: { combined: CombinedROIResult; money: (n: number) => string }) {
  const totalValue = combined.marketingRevenue + combined.utilitySavings;
  const marketingPct = totalValue > 0 ? (combined.marketingRevenue / totalValue) * 100 : 0;
  const utilityPct = totalValue > 0 ? (combined.utilitySavings / totalValue) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Top metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Total Investment" value={money(combined.totalInvestment)} color="#ffffff" icon="💰" />
        <MetricCard label="Total Value" value={money(combined.totalValue)} sub="Revenue + Savings" color="#25D366" icon="📈" />
        <MetricCard label="Combined ROI" value={fmtRoi(combined.totalRoi)} color="#22c55e" icon="🎯" />
        <MetricCard label="Annual Profit" value={money(combined.annualProjectedProfit)} color={combined.annualProjectedProfit >= 0 ? '#22c55e' : '#ef4444'} icon="💵" />
      </div>

      {/* Value breakdown table */}
      <Card className="bg-gradient-to-br from-[#0f172a] to-[#162033] border-[#1e3a5f]">
        <CardContent className="p-5">
          <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-4">Value Breakdown</h4>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-[#94a3b8] border-b border-[#1e3a5f]">
                <th className="text-left py-2 pr-4">Source</th>
                <th className="text-right py-2 px-2">Investment</th>
                <th className="text-right py-2 px-2">Value</th>
                <th className="text-right py-2 pl-2">Share</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#1e3a5f]/50">
                <td className="py-2.5 pr-4 text-white">📣 Marketing Revenue</td>
                <td className="text-right py-2.5 px-2 text-white">{money(combined.marketingInvestment)}</td>
                <td className="text-right py-2.5 px-2 text-[#25D366]">{money(combined.marketingRevenue)}</td>
                <td className="text-right py-2.5 pl-2 text-[#94a3b8]">{pct(marketingPct / 100)}</td>
              </tr>
              <tr className="border-b border-[#1e3a5f]/50">
                <td className="py-2.5 pr-4 text-white">⚙️ Utility Savings</td>
                <td className="text-right py-2.5 px-2 text-white">{money(combined.utilityInvestment)}</td>
                <td className="text-right py-2.5 px-2 text-[#3b82f6]">{money(combined.utilitySavings)}</td>
                <td className="text-right py-2.5 pl-2 text-[#94a3b8]">{pct(utilityPct / 100)}</td>
              </tr>
              <tr className="font-semibold">
                <td className="py-2.5 pr-4 text-white">Combined Total</td>
                <td className="text-right py-2.5 px-2 text-white">{money(combined.totalInvestment)}</td>
                <td className="text-right py-2.5 px-2 text-[#25D366]">{money(combined.totalValue)}</td>
                <td className="text-right py-2.5 pl-2 text-white">100%</td>
              </tr>
            </tbody>
          </table>

          {/* Stacked bar */}
          <div className="mt-4">
            <div className="text-xs text-[#94a3b8] mb-1">Value Distribution</div>
            <div className="h-4 rounded-full bg-[#1e3a5f] overflow-hidden flex">
              {marketingPct > 0 && (
                <div
                  className="h-full bg-[#25D366]/70"
                  style={{ width: `${marketingPct}%` }}
                  title={`Marketing: ${pct(marketingPct / 100)}`}
                />
              )}
              {utilityPct > 0 && (
                <div
                  className="h-full bg-[#3b82f6]/70"
                  style={{ width: `${utilityPct}%` }}
                  title={`Utility: ${pct(utilityPct / 100)}`}
                />
              )}
            </div>
            <div className="flex justify-between mt-1 text-[10px] text-[#94a3b8]">
              <div className="flex items-center gap-1"><div className="w-3 h-2 rounded bg-[#25D366]/70" /> Marketing</div>
              <div className="flex items-center gap-1"><div className="w-3 h-2 rounded bg-[#3b82f6]/70" /> Utility</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary insight */}
      <InsightBox title="Total Business Case">
        Your total WhatsApp investment of <strong className="text-white">{money(combined.totalInvestment)}</strong>/month
        generates <strong className="text-white">{money(combined.totalValue)}</strong> in combined value
        ({combined.marketingRevenue > 0 ? `${money(combined.marketingRevenue)} in marketing revenue` : ''}
        {combined.marketingRevenue > 0 && combined.utilitySavings > 0 ? ' + ' : ''}
        {combined.utilitySavings > 0 ? `${money(combined.utilitySavings)} in utility savings` : ''}).
        This projects to <strong className="text-white">{money(combined.annualProjectedProfit)}</strong> in annual profit
        with a combined ROI of <strong className="text-white">{fmtRoi(combined.totalRoi)}</strong>.
      </InsightBox>
    </div>
  );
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
                  <Badge variant="secondary">{fmt(s.messagesPerBroadcast * s.broadcastsPerMonth)} msgs</Badge>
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

type EditableRates = { openRate: number; clickRate: number; conversionRate: number; replyRate: number };
type EditableChannelRates = Record<string, { openRate: number; clickRate: number; conversionRate: number; deliverabilityRate: number }>;

export default function ROICalculatorPage() {
  // ─── Mode & View State ───
  const [mode, setMode] = useState<'marketing' | 'utility' | 'combined'>('marketing');
  const [calcMode, setCalcMode] = useState<'basic' | 'advanced'>('basic');
  const [step, setStep] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();

  // ─── Configuration State ───
  const [countryCode, setCountryCode] = useState('');
  const [industryId, setIndustryId] = useState('');
  const [messagesPerBroadcast, setMessagesPerBroadcast] = useState(25000);
  const [broadcastsPerMonth, setBroadcastsPerMonth] = useState(2);
  const monthlyMessages = messagesPerBroadcast * broadcastsPerMonth;
  const [avgOrderValue, setAvgOrderValue] = useState(65);
  const [selectedChannels, setSelectedChannels] = useState<string[]>(['whatsapp']);

  // ─── Goal Mode State (Feature 6) ───
  const [inputMode, setInputMode] = useState<'volume' | 'revenue' | 'conversions'>('volume');
  const [goalTarget, setGoalTarget] = useState(100000);

  // ─── Editable Benchmarks State ───
  const [benchmarksEditable, setBenchmarksEditable] = useState(false);
  const [editableRates, setEditableRates] = useState<EditableRates>({ openRate: 0.95, clickRate: 0.35, conversionRate: 0.045, replyRate: 0.28 });
  const [editableChannelRates, setEditableChannelRates] = useState<EditableChannelRates>({});

  // ─── UI State ───
  const [showLocalCurrency, setShowLocalCurrency] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [showScenarios, setShowScenarios] = useState(false);
  const [resultsKey, setResultsKey] = useState(0);
  const [linkCopied, setLinkCopied] = useState(false);

  // ─── Feature 3: Implementation Costs State ───
  const [implCosts, setImplCosts] = useState<ImplementationCosts>(defaultImplementationCosts);
  const [showImplCosts, setShowImplCosts] = useState(false);

  // ─── Feature 4: Current State Baseline ───
  const [showCurrentState, setShowCurrentState] = useState(false);
  const [currentState, setCurrentState] = useState<CurrentStateInput>({
    channel: 'sms', monthlySpend: 0, monthlyVolume: 0,
    conversionRate: 0.015, openRate: 0.90, clickRate: 0.12,
    avgOrderValue: 65, useDefaults: true,
  });

  // ─── Feature 5: Projection State ───
  const [showProjection, setShowProjection] = useState(true);
  const [projectionRampUp, setProjectionRampUp] = useState(false);

  // ─── Feature 6: Combined ROI State ───
  const [utilityResults, setUtilityResults] = useState<UtilityAggregateResult | null>(null);

  const country = getCountry(countryCode);
  const industry = getIndustry(industryId);

  // ─── Feature 1: Load from URL params on mount ───
  const urlLoaded = useRef(false);
  useEffect(() => {
    if (urlLoaded.current) return;
    urlLoaded.current = true;

    const c = searchParams.get('c');
    const i = searchParams.get('i');
    const m = searchParams.get('mode');
    const mpb = searchParams.get('mpb');
    const bpm = searchParams.get('bpm');
    const aov = searchParams.get('aov');
    const or = searchParams.get('or');
    const cr = searchParams.get('cr');
    const cvr = searchParams.get('cvr');
    const im = searchParams.get('im');
    const gt = searchParams.get('gt');
    const bsp = searchParams.get('bsp');
    const setup = searchParams.get('setup');
    const plat = searchParams.get('plat');

    if (!c || !i) return;

    const foundCountry = getCountry(c);
    const foundIndustry = getIndustry(i);
    if (!foundCountry || !foundIndustry) return;

    setCountryCode(c);
    setIndustryId(i);
    if (m === 'advanced') setCalcMode('advanced');
    if (mpb) setMessagesPerBroadcast(Math.max(1000, Math.min(250_000, Number(mpb) || 25000)));
    if (bpm) setBroadcastsPerMonth(Math.max(1, Math.min(8, Number(bpm) || 2)));
    if (aov) setAvgOrderValue(Math.max(0, Math.min(50000, Number(aov) || 65)));

    if (im === 'revenue' || im === 'conversions') {
      setInputMode(im);
      if (gt) setGoalTarget(Math.max(1, Math.min(10_000_000, Number(gt) || 100000)));
    }

    // Custom benchmarks (clamp rates to [0, 1])
    if (or || cr || cvr) {
      const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
      setBenchmarksEditable(true);
      setEditableRates({
        openRate: or ? clamp01(Number(or)) : foundIndustry.openRate,
        clickRate: cr ? clamp01(Number(cr)) : foundIndustry.clickRate,
        conversionRate: cvr ? clamp01(Number(cvr)) : foundIndustry.conversionRate,
        replyRate: foundIndustry.replyRate,
      });
    }

    // Implementation costs from URL
    if (bsp || setup || plat) {
      setShowImplCosts(true);
      setImplCosts({
        monthlyBspFee: bsp ? Math.max(0, Number(bsp)) : 0,
        setupCost: setup ? Math.max(0, Number(setup)) : 0,
        monthlyPlatformFee: plat ? Math.max(0, Number(plat)) : 0,
      });
    }

    // Auto-jump to results
    if (m === 'advanced') {
      const channels = getChannelsForCountry(foundCountry);
      setSelectedChannels(channels.map((ch) => ch.channel));
      setStep(5);
    } else {
      setStep(4);
    }
    setResultsKey((k) => k + 1);
    // Clear URL params after loading
    setSearchParams({}, { replace: true });
  }, []);

  // ─── Feature 1: Generate share URL ───
  const generateShareUrl = useCallback(() => {
    const params = new URLSearchParams();
    params.set('c', countryCode);
    params.set('i', industryId);
    params.set('mode', calcMode);
    params.set('mpb', String(messagesPerBroadcast));
    params.set('bpm', String(broadcastsPerMonth));
    params.set('aov', String(avgOrderValue));

    if (inputMode !== 'volume') {
      params.set('im', inputMode);
      params.set('gt', String(goalTarget));
    }

    if (benchmarksEditable) {
      params.set('or', String(editableRates.openRate));
      params.set('cr', String(editableRates.clickRate));
      params.set('cvr', String(editableRates.conversionRate));
    }

    if (showImplCosts && (implCosts.monthlyBspFee > 0 || implCosts.setupCost > 0 || implCosts.monthlyPlatformFee > 0)) {
      params.set('bsp', String(implCosts.monthlyBspFee));
      params.set('setup', String(implCosts.setupCost));
      params.set('plat', String(implCosts.monthlyPlatformFee));
    }

    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    navigator.clipboard.writeText(url).then(() => {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    }).catch(() => {});
    return url;
  }, [countryCode, industryId, calcMode, messagesPerBroadcast, broadcastsPerMonth, avgOrderValue, inputMode, goalTarget, benchmarksEditable, editableRates, showImplCosts, implCosts]);

  // ─── Sync editable rates with defaults ───
  useEffect(() => {
    if (industry) {
      setEditableRates({
        openRate: industry.openRate,
        clickRate: industry.clickRate,
        conversionRate: industry.conversionRate,
        replyRate: industry.replyRate,
      });
    }
  }, [industryId]);

  useEffect(() => {
    if (country) {
      const channels = getChannelsForCountry(country);
      const rates: EditableChannelRates = {};
      for (const ch of channels) {
        rates[ch.channel] = {
          openRate: ch.openRate,
          clickRate: ch.clickRate,
          conversionRate: ch.conversionRate,
          deliverabilityRate: ch.deliverabilityRate,
        };
      }
      setEditableChannelRates(rates);
    }
  }, [countryCode]);

  // ─── Effective industry (with overrides) ───
  const effectiveIndustry = useMemo(() => {
    if (!industry) return null;
    if (!benchmarksEditable) return industry;
    return { ...industry, ...editableRates };
  }, [industry, benchmarksEditable, editableRates]);

  // ─── Effective channels (with overrides) ───
  const effectiveChannels = useMemo(() => {
    if (!country) return [];
    const channels = getChannelsForCountry(country).filter((ch) => selectedChannels.includes(ch.channel));
    if (!benchmarksEditable) return channels;
    return channels.map((ch) => {
      const override = editableChannelRates[ch.channel];
      return override ? { ...ch, ...override } : ch;
    });
  }, [country, selectedChannels, benchmarksEditable, editableChannelRates]);

  // ─── Calculations ───
  const basicResult: BasicResult | null = useMemo(() => {
    if (!country || !effectiveIndustry) return null;
    return deriveBasic(country, effectiveIndustry, messagesPerBroadcast, broadcastsPerMonth, avgOrderValue);
  }, [country, effectiveIndustry, messagesPerBroadcast, broadcastsPerMonth, avgOrderValue]);

  const advResult: AdvancedResult | null = useMemo(() => {
    if (!country || !effectiveIndustry || calcMode !== 'advanced') return null;
    if (effectiveChannels.length === 0) return null;
    return deriveAdv(country, effectiveIndustry, effectiveChannels, messagesPerBroadcast, broadcastsPerMonth, avgOrderValue);
  }, [country, effectiveIndustry, calcMode, effectiveChannels, messagesPerBroadcast, broadcastsPerMonth, avgOrderValue]);

  const money = useCallback((n: number) => {
    return showLocalCurrency && country ? fmtLocal(n, country) : fmtMoney(n);
  }, [showLocalCurrency, country]);

  // ─── Goal-Based Result (Feature 6) ───
  const goalResult: GoalBasedResult | null = useMemo(() => {
    if (!country || !effectiveIndustry || inputMode === 'volume') return null;
    return deriveFromGoal(country, effectiveIndustry, inputMode, goalTarget, avgOrderValue, broadcastsPerMonth);
  }, [country, effectiveIndustry, inputMode, goalTarget, avgOrderValue, broadcastsPerMonth]);

  // ─── Scenario Load ───
  const loadScenario = (s: Scenario) => {
    setCountryCode(s.country);
    setIndustryId(s.industry);
    setMessagesPerBroadcast(s.messagesPerBroadcast);
    setBroadcastsPerMonth(s.broadcastsPerMonth);
    setAvgOrderValue(s.avgOrderValue);
    setCalcMode(s.mode);
    setBenchmarksEditable(false);
    if (s.mode === 'advanced') {
      const c = getCountry(s.country);
      if (c) {
        const channels = getChannelsForCountry(c);
        setSelectedChannels(channels.map((ch) => ch.channel));
      }
    }
    setStep(5); // Jump to results
    setResultsKey((k) => k + 1);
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

  // ─── Current effective rates for display ───
  const displayRates = benchmarksEditable ? editableRates : (industry ? { openRate: industry.openRate, clickRate: industry.clickRate, conversionRate: industry.conversionRate, replyRate: industry.replyRate } : editableRates);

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
          <Tabs value={mode} onValueChange={(v) => setMode(v as 'marketing' | 'utility' | 'combined')}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
              <TabsList>
                <TabsTrigger value="marketing">📣 Marketing ROI</TabsTrigger>
                <TabsTrigger value="utility">⚙️ Utility ROI</TabsTrigger>
                <TabsTrigger value="combined">📊 Total Value</TabsTrigger>
              </TabsList>

              {mode === 'marketing' && (
                <div className="flex items-center gap-4">
                  <Tabs value={calcMode} onValueChange={(v) => { setCalcMode(v as 'basic' | 'advanced'); setStep(1); }}>
                    <TabsList>
                      <TabsTrigger value="basic">Basic</TabsTrigger>
                      <TabsTrigger value="advanced">Multi-Channel</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
              )}
              {country && country.currency !== 'USD' && (
                <div className="flex rounded-lg border border-[#1e3a5f] overflow-hidden">
                  {([
                    { value: false, label: `USD ($)` },
                    { value: true, label: `${country.currency} (${country.currencySymbol})` },
                  ] as const).map(({ value, label }) => (
                    <button
                      key={String(value)}
                      onClick={() => setShowLocalCurrency(value)}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                        showLocalCurrency === value
                          ? 'bg-[#25D366] text-white'
                          : 'bg-transparent text-[#94a3b8] hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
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
                        onClick={() => { setIndustryId(ind.id); setStep(3); }}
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

                        {/* Feature 6: Input mode toggle */}
                        <div className="mb-4">
                          <Label className="text-xs text-[#94a3b8] mb-2 block">Calculate by</Label>
                          <div className="flex rounded-lg border border-[#1e3a5f] overflow-hidden">
                            {([
                              { value: 'volume' as const, label: 'Message Volume' },
                              { value: 'revenue' as const, label: 'Revenue Goal' },
                              { value: 'conversions' as const, label: 'Conversion Goal' },
                            ]).map(({ value, label }) => (
                              <button
                                key={value}
                                onClick={() => setInputMode(value)}
                                className={`flex-1 px-3 py-1.5 text-xs font-medium transition-colors ${
                                  inputMode === value
                                    ? 'bg-[#25D366] text-white'
                                    : 'bg-transparent text-[#94a3b8] hover:text-white'
                                }`}
                              >
                                {label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-4">
                          {inputMode === 'volume' ? (
                            <div>
                              <Label>Messages per Broadcast</Label>
                              <Input
                                type="number"
                                value={messagesPerBroadcast}
                                onChange={(e) => setMessagesPerBroadcast(Math.max(1000, Number(e.target.value) || 1000))}
                                className="mt-1"
                              />
                              <Slider
                                value={[messagesPerBroadcast]}
                                onValueChange={([v]) => setMessagesPerBroadcast(v)}
                                min={1000}
                                max={250000}
                                step={1000}
                                className="mt-2"
                              />
                              <div className="flex justify-between text-xs text-[#94a3b8] mt-1">
                                <span>1K</span>
                                <span>250K</span>
                              </div>
                              <div className="mt-4">
                                <Label>Broadcasts per Month</Label>
                                <div className="flex rounded-lg border border-[#1e3a5f] overflow-hidden mt-1">
                                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                    <button
                                      key={n}
                                      onClick={() => setBroadcastsPerMonth(n)}
                                      className={`flex-1 py-1.5 text-xs font-medium transition-colors ${
                                        broadcastsPerMonth === n
                                          ? 'bg-[#25D366] text-white'
                                          : 'bg-transparent text-[#94a3b8] hover:text-white'
                                      }`}
                                    >
                                      {n}
                                    </button>
                                  ))}
                                </div>
                              </div>
                              <div className="mt-3 p-3 rounded-lg bg-white/5 flex justify-between text-sm">
                                <span className="text-[#94a3b8]">Total Monthly Messages</span>
                                <span className="text-white font-medium">{fmt(messagesPerBroadcast * broadcastsPerMonth)}</span>
                              </div>
                            </div>
                          ) : (
                            <div>
                              <Label>{inputMode === 'revenue' ? 'Target Monthly Revenue (USD)' : 'Target Monthly Conversions'}</Label>
                              <Input
                                type="number"
                                value={goalTarget}
                                onChange={(e) => setGoalTarget(Number(e.target.value) || 0)}
                                className="mt-1"
                              />
                              <Slider
                                value={[goalTarget]}
                                onValueChange={([v]) => setGoalTarget(v)}
                                min={inputMode === 'revenue' ? 1000 : 10}
                                max={inputMode === 'revenue' ? 1000000 : 10000}
                                step={inputMode === 'revenue' ? 1000 : 10}
                                className="mt-2"
                              />
                              {goalResult && (
                                <div className="mt-3 p-3 rounded-lg bg-white/5 space-y-1">
                                  <div className="flex justify-between text-xs">
                                    <span className="text-[#94a3b8]">Required Messages</span>
                                    <span className="text-white font-medium">{fmt(goalResult.requiredMessages)}</span>
                                  </div>
                                  <div className="flex justify-between text-xs">
                                    <span className="text-[#94a3b8]">Required Investment</span>
                                    <span className="text-white font-medium">{money(goalResult.requiredInvestment)}</span>
                                  </div>
                                  <Badge className={`mt-1 ${
                                    goalResult.feasibilityLevel === 'green' ? 'bg-[#25D366]/10 text-[#25D366] border-[#25D366]/30'
                                    : goalResult.feasibilityLevel === 'amber' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                                    : 'bg-red-500/10 text-red-400 border-red-500/30'
                                  }`}>
                                    {goalResult.feasibilityLevel === 'green' ? '✓' : goalResult.feasibilityLevel === 'amber' ? '⚠' : '✗'} {goalResult.feasibilityNote}
                                  </Badge>
                                </div>
                              )}
                            </div>
                          )}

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
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-sm font-semibold text-white">Industry Benchmarks</h4>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-[#94a3b8]">Customize</span>
                            <Switch checked={benchmarksEditable} onCheckedChange={setBenchmarksEditable} />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <RateRow label="Open Rate" value={displayRates.openRate} editable={benchmarksEditable} onChange={(v) => setEditableRates((r) => ({ ...r, openRate: v }))} range={!benchmarksEditable ? benchmarkRange(displayRates.openRate) : undefined} />
                          <RateRow label="Click Rate" value={displayRates.clickRate} editable={benchmarksEditable} onChange={(v) => setEditableRates((r) => ({ ...r, clickRate: v }))} range={!benchmarksEditable ? benchmarkRange(displayRates.clickRate) : undefined} />
                          <RateRow label="Conversion Rate" value={displayRates.conversionRate} editable={benchmarksEditable} onChange={(v) => setEditableRates((r) => ({ ...r, conversionRate: v }))} range={!benchmarksEditable ? benchmarkRange(displayRates.conversionRate) : undefined} />
                          <hr className="border-[#1e3a5f]" />
                          <div className="flex justify-between text-sm">
                            <span className="text-[#94a3b8]">Cost per Message</span>
                            <span className="text-white font-medium">{fmtCpm(country.marketing)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-[#94a3b8]">Estimated Monthly Cost</span>
                            <span className="text-[#25D366] font-medium">{money((inputMode !== 'volume' && goalResult ? goalResult.requiredMessages : monthlyMessages) * country.marketing)}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Feature 3: Implementation Costs */}
                  <Card className="mt-4">
                    <button
                      onClick={() => setShowImplCosts(!showImplCosts)}
                      className="w-full p-4 flex items-center justify-between text-left"
                    >
                      <div>
                        <h4 className="text-sm font-semibold text-white">Include Platform & Setup Costs (optional)</h4>
                        <p className="text-xs text-[#94a3b8] mt-0.5">Add BSP fees, one-time setup, and monthly platform costs</p>
                      </div>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${showImplCosts ? 'rotate-180' : ''}`}><polyline points="6 9 12 15 18 9" /></svg>
                    </button>
                    {showImplCosts && (
                      <CardContent className="px-5 pb-5 pt-0">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <Label>Monthly BSP Fee (USD)</Label>
                            <Input
                              type="number"
                              value={implCosts.monthlyBspFee}
                              onChange={(e) => setImplCosts((c) => ({ ...c, monthlyBspFee: Math.max(0, Number(e.target.value) || 0) }))}
                              className="mt-1"
                              min={0}
                            />
                          </div>
                          <div>
                            <Label>One-Time Setup Cost (USD)</Label>
                            <Input
                              type="number"
                              value={implCosts.setupCost}
                              onChange={(e) => setImplCosts((c) => ({ ...c, setupCost: Math.max(0, Number(e.target.value) || 0) }))}
                              className="mt-1"
                              min={0}
                            />
                            <div className="text-[10px] text-[#64748b] mt-1">Amortized over 12 months</div>
                          </div>
                          <div>
                            <Label>Monthly Platform Fee (USD)</Label>
                            <Input
                              type="number"
                              value={implCosts.monthlyPlatformFee}
                              onChange={(e) => setImplCosts((c) => ({ ...c, monthlyPlatformFee: Math.max(0, Number(e.target.value) || 0) }))}
                              className="mt-1"
                              min={0}
                            />
                          </div>
                        </div>
                        {(implCosts.monthlyBspFee > 0 || implCosts.setupCost > 0 || implCosts.monthlyPlatformFee > 0) && (
                          <div className="mt-3 p-3 rounded-lg bg-white/5 text-sm text-[#94a3b8]">
                            Monthly additional cost: <span className="text-white font-medium">{fmtMoney(implCosts.monthlyBspFee + implCosts.monthlyPlatformFee + (implCosts.setupCost / 12))}</span>
                          </div>
                        )}
                      </CardContent>
                    )}
                  </Card>

                  {/* Feature 4: Current State Baseline */}
                  <Card className="mt-4">
                    <button
                      onClick={() => setShowCurrentState(!showCurrentState)}
                      className="w-full p-4 flex items-center justify-between text-left"
                    >
                      <div>
                        <h4 className="text-sm font-semibold text-white">Compare with Current Channel (optional)</h4>
                        <p className="text-xs text-[#94a3b8] mt-0.5">Enter your current SMS/Email spend to see a side-by-side comparison</p>
                      </div>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${showCurrentState ? 'rotate-180' : ''}`}><polyline points="6 9 12 15 18 9" /></svg>
                    </button>
                    {showCurrentState && (
                      <CardContent className="px-5 pb-5 pt-0">
                        <div className="space-y-4">
                          {/* Channel selector */}
                          <div>
                            <Label>Current Channel</Label>
                            <div className="flex rounded-lg border border-[#1e3a5f] overflow-hidden mt-1">
                              {(['sms', 'email', 'other'] as const).map((ch) => (
                                <button
                                  key={ch}
                                  onClick={() => {
                                    setCurrentState((s) => {
                                      const defaults = country ? getChannelDefaults(ch, country.region) : { openRate: 0.2, clickRate: 0.03, conversionRate: 0.01 };
                                      return { ...s, channel: ch, ...(s.useDefaults ? defaults : {}) };
                                    });
                                  }}
                                  className={`flex-1 px-3 py-1.5 text-xs font-medium transition-colors ${
                                    currentState.channel === ch ? 'bg-[#25D366] text-white' : 'bg-transparent text-[#94a3b8] hover:text-white'
                                  }`}
                                >
                                  {ch === 'sms' ? 'SMS' : ch === 'email' ? 'Email' : 'Other'}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <Label>Monthly Spend (USD)</Label>
                              <Input
                                type="number"
                                value={currentState.monthlySpend}
                                onChange={(e) => setCurrentState((s) => ({ ...s, monthlySpend: Math.max(0, Number(e.target.value) || 0) }))}
                                className="mt-1"
                                min={0}
                              />
                            </div>
                            <div>
                              <Label>Monthly Volume</Label>
                              <Input
                                type="number"
                                value={currentState.monthlyVolume}
                                onChange={(e) => setCurrentState((s) => ({ ...s, monthlyVolume: Math.max(0, Number(e.target.value) || 0) }))}
                                className="mt-1"
                                min={0}
                              />
                            </div>
                          </div>
                          {/* Use defaults toggle */}
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={currentState.useDefaults}
                              onCheckedChange={(v) => {
                                if (v && country) {
                                  const defaults = getChannelDefaults(currentState.channel, country.region);
                                  setCurrentState((s) => ({ ...s, useDefaults: true, ...defaults }));
                                } else {
                                  setCurrentState((s) => ({ ...s, useDefaults: false }));
                                }
                              }}
                            />
                            <span className="text-xs text-[#94a3b8]">Use benchmark defaults for rates</span>
                          </div>
                          {!currentState.useDefaults && (
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                              <div>
                                <Label className="text-xs">Open Rate (%)</Label>
                                <Input type="number" value={parseFloat((currentState.openRate * 100).toFixed(1))} onChange={(e) => setCurrentState((s) => ({ ...s, openRate: Number(e.target.value) / 100 }))} className="mt-1" step={0.1} min={0} max={100} />
                              </div>
                              <div>
                                <Label className="text-xs">Click Rate (%)</Label>
                                <Input type="number" value={parseFloat((currentState.clickRate * 100).toFixed(1))} onChange={(e) => setCurrentState((s) => ({ ...s, clickRate: Number(e.target.value) / 100 }))} className="mt-1" step={0.1} min={0} max={100} />
                              </div>
                              <div>
                                <Label className="text-xs">Conv. Rate (%)</Label>
                                <Input type="number" value={parseFloat((currentState.conversionRate * 100).toFixed(1))} onChange={(e) => setCurrentState((s) => ({ ...s, conversionRate: Number(e.target.value) / 100 }))} className="mt-1" step={0.1} min={0} max={100} />
                              </div>
                              <div>
                                <Label className="text-xs">Avg Order Value</Label>
                                <Input type="number" value={currentState.avgOrderValue} onChange={(e) => setCurrentState((s) => ({ ...s, avgOrderValue: Number(e.target.value) || 0 }))} className="mt-1" min={0} />
                              </div>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    )}
                  </Card>

                  {/* Advanced mode: Per-channel benchmarks */}
                  {calcMode === 'advanced' && (
                    <Card className="mt-4">
                      <CardContent className="p-5">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-sm font-semibold text-white">Channel Benchmarks</h4>
                          {!benchmarksEditable && <span className="text-xs text-[#94a3b8]">Enable Customize above to edit</span>}
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-xs">
                            <thead>
                              <tr className="text-[#94a3b8] border-b border-[#1e3a5f]">
                                <th className="text-left py-2 pr-3">Channel</th>
                                <th className="text-right py-2 px-2">Open Rate</th>
                                <th className="text-right py-2 px-2">Click Rate</th>
                                <th className="text-right py-2 px-2">Conv. Rate</th>
                                <th className="text-right py-2 pl-2">Deliverability</th>
                              </tr>
                            </thead>
                            <tbody>
                              {effectiveChannels.map((ch) => {
                                const rates = editableChannelRates[ch.channel];
                                const editCh = (key: keyof typeof rates, val: number) => {
                                  setEditableChannelRates((prev) => ({
                                    ...prev,
                                    [ch.channel]: { ...prev[ch.channel], [key]: val },
                                  }));
                                };
                                return (
                                  <tr key={ch.channel} className="border-b border-[#1e3a5f]/30">
                                    <td className="py-2 pr-3">
                                      <div className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ch.color }} />
                                        <span className="text-white font-medium">{ch.label}</span>
                                      </div>
                                    </td>
                                    {benchmarksEditable && rates ? (
                                      <>
                                        <td className="py-1 px-1"><Input type="number" value={parseFloat((rates.openRate * 100).toFixed(1))} onChange={(e) => editCh('openRate', Number(e.target.value) / 100)} className="w-16 text-right py-0.5 px-1 text-xs h-6" step={0.1} min={0} max={100} /></td>
                                        <td className="py-1 px-1"><Input type="number" value={parseFloat((rates.clickRate * 100).toFixed(1))} onChange={(e) => editCh('clickRate', Number(e.target.value) / 100)} className="w-16 text-right py-0.5 px-1 text-xs h-6" step={0.1} min={0} max={100} /></td>
                                        <td className="py-1 px-1"><Input type="number" value={parseFloat((rates.conversionRate * 100).toFixed(1))} onChange={(e) => editCh('conversionRate', Number(e.target.value) / 100)} className="w-16 text-right py-0.5 px-1 text-xs h-6" step={0.1} min={0} max={100} /></td>
                                        <td className="py-1 pl-1"><Input type="number" value={parseFloat((rates.deliverabilityRate * 100).toFixed(1))} onChange={(e) => editCh('deliverabilityRate', Number(e.target.value) / 100)} className="w-16 text-right py-0.5 px-1 text-xs h-6" step={0.1} min={0} max={100} /></td>
                                      </>
                                    ) : (
                                      <>
                                        <td className="py-2 px-2 text-right text-white">{pct(ch.openRate)}</td>
                                        <td className="py-2 px-2 text-right text-white">{pct(ch.clickRate)}</td>
                                        <td className="py-2 px-2 text-right text-white">{pct(ch.conversionRate)}</td>
                                        <td className="py-2 pl-2 text-right text-white">{pct(ch.deliverabilityRate)}</td>
                                      </>
                                    )}
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <div className="flex gap-2 mt-4">
                    <Button variant="ghost" onClick={() => setStep(calcMode === 'advanced' ? 3 : 2)}>← Back</Button>
                    <Button onClick={() => { setStep(calcMode === 'advanced' ? 5 : 4); setResultsKey((k) => k + 1); }}>Calculate ROI →</Button>
                  </div>
                </div>
              )}

              {/* Results Step */}
              {((step === 4 && calcMode === 'basic') || (step === 5 && calcMode === 'advanced')) && basicResult && (() => {
                const baseResult = inputMode !== 'volume' && goalResult ? goalResult : basicResult;
                const hasImplCosts = showImplCosts && (implCosts.monthlyBspFee > 0 || implCosts.setupCost > 0 || implCosts.monthlyPlatformFee > 0);
                const displayResult = hasImplCosts ? applyImplementationCosts(baseResult, implCosts) : baseResult;
                const payback = calcPayback(displayResult.costPerBroadcast, displayResult.revenuePerBroadcast, displayResult.profitPerBroadcast, displayResult.broadcastsPerMonth, displayResult.industry.conversionWindow);
                const effectiveImplCosts = hasImplCosts ? implCosts : defaultImplementationCosts;
                return (
                <div key={resultsKey} className="space-y-6">
                  {/* Feature 6: Goal Feasibility Banner */}
                  {inputMode !== 'volume' && goalResult && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className={`rounded-xl p-4 border ${
                        goalResult.feasibilityLevel === 'green' ? 'border-[#25D366]/30 bg-[#25D366]/5'
                        : goalResult.feasibilityLevel === 'amber' ? 'border-amber-500/30 bg-amber-500/5'
                        : 'border-red-500/30 bg-red-500/5'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{goalResult.feasibilityLevel === 'green' ? '✅' : goalResult.feasibilityLevel === 'amber' ? '⚠️' : '❌'}</span>
                        <span className="text-sm font-semibold text-white">
                          Goal: {inputMode === 'revenue' ? money(goalTarget) + ' revenue' : fmt(goalTarget) + ' conversions'}/month
                        </span>
                      </div>
                      <p className="text-sm text-[#94a3b8]">{goalResult.feasibilityNote}</p>
                      <div className="flex gap-4 mt-2 text-xs text-[#94a3b8]">
                        <span>Required: <strong className="text-white">{fmt(goalResult.requiredMessages)} messages</strong></span>
                        <span>Investment: <strong className="text-white">{money(goalResult.requiredInvestment)}</strong></span>
                      </div>
                    </motion.div>
                  )}

                  {/* Feature 3: Key Takeaways */}
                  <KeyTakeaways result={displayResult} payback={payback} advResult={advResult} money={money} />

                  {/* Top Metrics */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <MetricCard label="Total Investment" value={money(displayResult.totalCost)} color="#ffffff" icon="💰" delay={0} animate />
                    <MetricCard label="Projected Revenue" value={money(displayResult.revenue)} color="#25D366" icon="📈" delay={0.1} animate />
                    <MetricCard label="Net Profit" value={money(displayResult.profit)} color={displayResult.profit >= 0 ? '#22c55e' : '#ef4444'} icon="💵" delay={0.2} animate />
                    <MetricCard label="ROAS" value={fmtRoi(displayResult.roi)} sub={`${money(displayResult.revenuePerMessage)} per message`} color="#25D366" icon="🎯" delay={0.3} animate />
                  </div>

                  {/* Funnel + Payback */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
                      <Card>
                        <CardContent className="p-5">
                          <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-4">Conversion Funnel</h4>
                          <FunnelBar label="Messages Sent" value={displayResult.monthlyMessages} total={displayResult.monthlyMessages} color="#94a3b8" delay={0.3} animate />
                          <FunnelBar label="Delivered (98%)" value={displayResult.delivered} total={displayResult.monthlyMessages} color="#3b82f6" delay={0.45} animate />
                          <FunnelBar label={`Opened (${pct(displayResult.industry.openRate)})`} value={displayResult.opened} total={displayResult.monthlyMessages} color="#8b5cf6" delay={0.6} animate />
                          <FunnelBar label={`Clicked (${pct(displayResult.industry.clickRate)})`} value={displayResult.clicked} total={displayResult.monthlyMessages} color="#f59e0b" delay={0.75} animate />
                          <FunnelBar label={`Converted (${pct(displayResult.industry.conversionRate)})`} value={displayResult.converted} total={displayResult.monthlyMessages} color="#25D366" delay={0.9} animate />
                        </CardContent>
                      </Card>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
                      <PaybackCard payback={payback} money={money} animate />
                    </motion.div>
                  </div>

                  {/* Key Insight */}
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }}>
                    <InsightBox title="Business Case">
                      {payback.profitable && payback.paybackHours < 24 ? (
                        <>Your broadcast investment pays for itself in just <strong className="text-white">{fmtPayback(payback.paybackHours, true)}</strong>, with <strong className="text-white">{money(payback.profitPerBroadcast)}</strong> profit per broadcast. At <strong className="text-white">{fmtRoi(displayResult.roi)}</strong> ROAS, every $1 invested returns <strong className="text-white">${payback.revenuePerDollar.toFixed(2)}</strong> in revenue — projecting <strong className="text-white">{money(payback.annualProfit)}</strong> in annual profit.</>
                      ) : payback.profitable ? (
                        <>Each broadcast breaks even within <strong className="text-white">{fmtPayback(payback.paybackHours, true)}</strong>, earning <strong className="text-white">{money(payback.profitPerBroadcast)}</strong> profit per broadcast. With a <strong className="text-white">{fmtRoi(displayResult.roi)}</strong> ROAS and annual projected profit of <strong className="text-white">{money(payback.annualProfit)}</strong>, consider increasing volume or optimizing message content to accelerate payback further.</>
                      ) : (
                        <>Current projections show costs exceeding revenue. Consider targeting a higher-value audience segment, increasing your average order value, or reducing message volume to focus on high-intent users. Even small improvements in click or conversion rates can flip this to profitable.</>
                      )}
                    </InsightBox>
                  </motion.div>

                  {/* Feature 4: Breakeven Panel */}
                  <BreakevenPanel result={displayResult} money={money} />

                  {/* Feature 4: Delta Comparison Panel */}
                  {showCurrentState && currentState.monthlySpend > 0 && (() => {
                    const currentStateWithAov = { ...currentState, avgOrderValue: currentState.useDefaults ? avgOrderValue : currentState.avgOrderValue };
                    const delta = calcDelta(currentStateWithAov, displayResult);
                    return <DeltaComparisonPanel delta={delta} money={money} />;
                  })()}

                  {/* Feature 5: Sensitivity Panel */}
                  <SensitivityPanel result={displayResult} money={money} />

                  {/* Feature 5: 12-Month Projection */}
                  {(() => {
                    const projection = calcMonthlyProjection(displayResult, effectiveImplCosts, projectionRampUp);
                    return (
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex items-center gap-2">
                            <Switch checked={projectionRampUp} onCheckedChange={setProjectionRampUp} />
                            <span className="text-xs text-[#94a3b8]">Include ramp-up (60%→80%→100% over months 1-3)</span>
                          </div>
                        </div>
                        <ProjectionTable projection={projection} money={money} />
                      </div>
                    );
                  })()}

                  {/* Feature 2: Case Study Callouts */}
                  <CaseStudyCallouts industryId={displayResult.industry.id} />

                  {/* Executive Summary */}
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.9 }}>
                    <ExecutiveSummary result={displayResult} money={money} />
                  </motion.div>

                  {/* Advanced: Channel Scorecard */}
                  {calcMode === 'advanced' && advResult && (
                    <>
                      <ChannelScorecard result={advResult} money={money} />

                      {/* Channel ROI Comparison Bars */}
                      <Card>
                        <CardContent className="p-5">
                          <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-4">ROAS Comparison</h4>
                          <div className="space-y-3">
                            {[...advResult.channels].sort((a, b) => (isFinite(b.roi) ? b.roi : -1) - (isFinite(a.roi) ? a.roi : -1)).map((ch) => {
                              const finiteChannels = advResult.channels.filter((c) => isFinite(c.roi));
                              const maxRoas = finiteChannels.length > 0 ? Math.max(...finiteChannels.map((c) => Math.abs(c.roi + 1))) : 1;
                              const chRoas = isFinite(ch.roi) ? Math.abs(ch.roi + 1) : 0;
                              const barWidth = maxRoas > 0 ? (chRoas / maxRoas) * 100 : 0;
                              return (
                                <div key={ch.channel.channel} className="flex items-center gap-3">
                                  <div className="w-20 text-xs text-[#94a3b8] text-right">{ch.channel.label}</div>
                                  <div className="flex-1 h-6 rounded bg-[#162a46] overflow-hidden relative">
                                    <div
                                      className="h-full rounded transition-all"
                                      style={{ width: `${barWidth}%`, backgroundColor: ch.channel.color, opacity: 0.8 }}
                                    />
                                    <span className="absolute inset-y-0 right-2 flex items-center text-xs font-bold text-white">{fmtRoi(ch.roi)}</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                          {advResult.roiDelta > 0 && (
                            <InsightBox title="WhatsApp Advantage">
                              WhatsApp delivers <strong className="text-white">{dm(advResult.roiDelta)}</strong> more return than the next best channel in {country?.region}.
                            </InsightBox>
                          )}
                        </CardContent>
                      </Card>

                      {/* Payback Comparison */}
                      <PaybackComparison result={advResult} broadcastsPerMonth={broadcastsPerMonth} conversionWindow={effectiveIndustry?.conversionWindow ?? 'fast'} money={money} />

                      <ShiftSimulator result={advResult} money={money} />
                    </>
                  )}

                  {/* Feature 7: Methodology */}
                  <MethodologySection />

                  {/* Action Bar */}
                  <div className="flex flex-wrap gap-2">
                    <Button variant="ghost" onClick={() => setStep(calcMode === 'advanced' ? 4 : 3)}>← Back to Configure</Button>
                    <Button variant="outline" onClick={() => setShowExport(true)}>📥 Export Report</Button>
                    <Button variant="outline" onClick={generateShareUrl}>
                      {linkCopied ? '✓ Link Copied!' : '🔗 Copy Link'}
                    </Button>
                    <Button variant="outline" onClick={() => { setStep(1); setCountryCode(''); setIndustryId(''); setBenchmarksEditable(false); setInputMode('volume'); }}>🔄 Start Over</Button>
                  </div>
                </div>
                );
              })()}
            </TabsContent>

            {/* ═══ Utility Mode ═══ */}
            <TabsContent value="utility">
              <UtilityCalculator showLocalCurrency={showLocalCurrency} onResultsChange={setUtilityResults} />
            </TabsContent>

            {/* ═══ Combined / Total Value Mode ═══ */}
            <TabsContent value="combined">
              {(() => {
                const effectiveImplCostsForCombined = showImplCosts ? implCosts : defaultImplementationCosts;
                const combined = calcCombinedROI(
                  basicResult,
                  utilityResults,
                  effectiveImplCostsForCombined,
                );
                if (!combined) {
                  return (
                    <div className="text-center py-16">
                      <div className="text-4xl mb-4">📊</div>
                      <h3 className="text-lg font-semibold text-white mb-2">No Data Available</h3>
                      <p className="text-sm text-[#94a3b8] max-w-md mx-auto">
                        Complete at least one calculator (Marketing ROI or Utility ROI) to see the combined total value view.
                      </p>
                      <div className="flex justify-center gap-3 mt-4">
                        <Button variant="outline" onClick={() => setMode('marketing')}>📣 Marketing ROI</Button>
                        <Button variant="outline" onClick={() => setMode('utility')}>⚙️ Utility ROI</Button>
                      </div>
                    </div>
                  );
                }
                return <CombinedROIPanel combined={combined} money={money} />;
              })()}
            </TabsContent>
          </Tabs>
        </div>

        {/* Modals */}
        <ExportModal
          open={showExport}
          onClose={() => setShowExport(false)}
          result={inputMode !== 'volume' && goalResult ? goalResult : basicResult}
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
