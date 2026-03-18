import { useState, useMemo, useEffect, useCallback } from 'react';
import {
  countries, industries, utilityUseCases,
  getCountry, getIndustry,
  calcUtilityUseCase, calcUtilityAggregate,
  fmt, fmtMoney, fmtLocal, pct,
  type CountryPricing, type IndustryBenchmark, type UtilityUseCase, type UtilityAggregateResult,
} from '../../data/roiData';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../ui/select';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from '../ui/tooltip';

interface UtilityCalculatorProps {
  showLocalCurrency: boolean;
  onResultsChange?: (result: UtilityAggregateResult | null) => void;
}

export default function UtilityCalculator({ showLocalCurrency, onResultsChange }: UtilityCalculatorProps) {
  const [step, setStep] = useState(1);
  const [countryCode, setCountryCode] = useState('');
  const [industryId, setIndustryId] = useState('');
  const [selectedCases, setSelectedCases] = useState<string[]>([]);
  const [volumes, setVolumes] = useState<Record<string, number>>({});

  const country = getCountry(countryCode);
  const industry = getIndustry(industryId);

  const toggleCase = (id: string) => {
    setSelectedCases((prev) => {
      if (prev.includes(id)) return prev.filter((c) => c !== id);
      const uc = utilityUseCases.find((u) => u.id === id);
      if (uc && !volumes[id]) setVolumes((v) => ({ ...v, [id]: uc.defaultVolume }));
      return [...prev, id];
    });
  };

  const results: UtilityAggregateResult | null = useMemo(() => {
    if (!country || selectedCases.length === 0) return null;
    const cases = selectedCases.map((id) => {
      const uc = utilityUseCases.find((u) => u.id === id)!;
      const vol = volumes[id] || uc.defaultVolume;
      return calcUtilityUseCase(uc, vol, country);
    });
    return calcUtilityAggregate(cases);
  }, [country, selectedCases, volumes]);

  const money = (n: number) => showLocalCurrency && country ? fmtLocal(n, country) : fmtMoney(n);

  const stableOnResultsChange = useCallback((r: UtilityAggregateResult | null) => {
    onResultsChange?.(r);
  }, [onResultsChange]);

  useEffect(() => {
    stableOnResultsChange(results);
  }, [results, stableOnResultsChange]);

  const stepIndicator = (
    <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
      {['Select Country', 'Select Industry', 'Choose Use Cases', 'Configure', 'Results'].map((label, i) => {
        const stepNum = i + 1;
        const active = step === stepNum;
        const completed = step > stepNum;
        return (
          <button
            key={label}
            onClick={() => {
              if (stepNum === 1 || (stepNum === 2 && countryCode) || (stepNum === 3 && industryId) || (stepNum === 4 && selectedCases.length > 0) || (stepNum === 5 && results))
                setStep(stepNum);
            }}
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
    <div>
      {stepIndicator}

      {/* Step 1: Country */}
      {step === 1 && (
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Select Your Country</h3>
          <p className="text-sm text-[#94a3b8] mb-4">Choose your country to get accurate WhatsApp utility pricing.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {countries.map((c) => (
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
                <div className="text-xs text-[#94a3b8] mt-0.5">{c.currencySymbol} · Utility: {fmtMoney(c.utility)}/msg</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Industry */}
      {step === 2 && (
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Select Your Industry</h3>
          <p className="text-sm text-[#94a3b8] mb-4">This helps us tailor benchmarks and recommendations.</p>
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
              </button>
            ))}
          </div>
          <Button variant="ghost" className="mt-4" onClick={() => setStep(1)}>← Back</Button>
        </div>
      )}

      {/* Step 3: Use Cases */}
      {step === 3 && (
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Select Use Cases</h3>
          <p className="text-sm text-[#94a3b8] mb-4">Choose the utility messaging use cases relevant to your business.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {utilityUseCases.map((uc) => (
              <button
                key={uc.id}
                onClick={() => toggleCase(uc.id)}
                className={`p-4 rounded-lg border text-left transition-all ${
                  selectedCases.includes(uc.id)
                    ? 'border-[#25D366] bg-[#25D366]/10'
                    : 'border-[#1e3a5f] bg-[#0f1f35] hover:border-[#25D366]/30'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{uc.icon}</span>
                  <div>
                    <div className="text-sm font-medium text-white">{uc.name}</div>
                    <div className="text-xs text-[#94a3b8] mt-1">{uc.description}</div>
                    <div className="flex gap-2 mt-2">
                      <Badge variant="secondary">Automation: {pct(uc.automationRate)}</Badge>
                      <Badge variant="secondary">CSAT: +{pct(uc.csatImprovement)}</Badge>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <Button variant="ghost" onClick={() => setStep(2)}>← Back</Button>
            {selectedCases.length > 0 && (
              <Button onClick={() => setStep(4)}>Configure ({selectedCases.length} selected) →</Button>
            )}
          </div>
        </div>
      )}

      {/* Step 4: Configure */}
      {step === 4 && (
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Configure Monthly Volumes</h3>
          <p className="text-sm text-[#94a3b8] mb-4">Set the monthly message volume for each use case.</p>
          <div className="space-y-4">
            {selectedCases.map((id) => {
              const uc = utilityUseCases.find((u) => u.id === id)!;
              return (
                <Card key={id}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xl">{uc.icon}</span>
                      <div>
                        <div className="text-sm font-medium text-white">{uc.name}</div>
                        <div className="text-xs text-[#94a3b8]">{uc.description}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Label className="whitespace-nowrap">Monthly Messages</Label>
                      <Input
                        type="number"
                        value={volumes[id] || uc.defaultVolume}
                        onChange={(e) => setVolumes((v) => ({ ...v, [id]: Number(e.target.value) || 0 }))}
                        className="max-w-[200px]"
                      />
                    </div>
                    <div className="flex gap-4 mt-2 text-xs text-[#94a3b8]">
                      <span>Cost without WA: {fmtMoney(uc.costWithout)}/interaction</span>
                      <span>Cost with WA: {fmtMoney(uc.costWith)}/interaction</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="flex gap-2 mt-4">
            <Button variant="ghost" onClick={() => setStep(3)}>← Back</Button>
            <Button onClick={() => setStep(5)}>Calculate Results →</Button>
          </div>
        </div>
      )}

      {/* Step 5: Results */}
      {step === 5 && results && country && (
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Utility ROI Results</h3>

          {/* Aggregate Summary */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total Cost Without', value: money(results.totalWithout), color: '#ef4444' },
              { label: 'Total Cost With WA', value: money(results.totalWith), color: '#25D366' },
              { label: 'Total Savings', value: money(results.totalSavings), color: '#22c55e' },
              { label: 'Savings %', value: pct(results.totalSavingsPercent), color: '#3b82f6' },
            ].map((m) => (
              <Card key={m.label}>
                <CardContent className="p-4 text-center">
                  <div className="text-xs text-[#94a3b8] mb-1">{m.label}</div>
                  <div className="text-xl font-bold" style={{ color: m.color }}>{m.value}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-xs text-[#94a3b8] mb-1">Total Messages</div>
                <div className="text-lg font-bold text-white">{fmt(results.totalMessages)}/mo</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-xs text-[#94a3b8] mb-1">Message Cost</div>
                <div className="text-lg font-bold text-white">{money(results.totalMessageCost)}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-xs text-[#94a3b8] mb-1">Avg Automation</div>
                <div className="text-lg font-bold text-[#25D366]">{pct(results.avgAutomationRate)}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-xs text-[#94a3b8] mb-1">Avg CSAT Improvement</div>
                <div className="text-lg font-bold text-[#3b82f6]">+{pct(results.avgCsatImprovement)}</div>
              </CardContent>
            </Card>
          </div>

          {/* Per-use-case breakdown */}
          <h4 className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider mb-3">Per Use Case Breakdown</h4>
          <div className="space-y-3">
            {results.cases.map((c) => {
              const savingsBar = c.savingsPercent * 100;
              return (
                <Card key={c.useCase.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{c.useCase.icon}</span>
                        <span className="text-sm font-medium text-white">{c.useCase.name}</span>
                      </div>
                      <Badge variant={c.savings > 0 ? 'default' : 'outline'}>
                        {c.savings > 0 ? `Saves ${money(c.savings)}` : 'No savings'}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                      <TooltipProvider>
                        <div>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="text-xs text-[#94a3b8]">Without WA</div>
                              <div className="text-sm font-semibold text-red-400">{money(c.totalWithout)}</div>
                            </TooltipTrigger>
                            <TooltipContent>{fmt(c.volume)} × {fmtMoney(c.useCase.costWithout)}</TooltipContent>
                          </Tooltip>
                        </div>
                        <div>
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="text-xs text-[#94a3b8]">With WA</div>
                              <div className="text-sm font-semibold text-[#25D366]">{money(c.totalWith)}</div>
                            </TooltipTrigger>
                            <TooltipContent>Interaction: {fmtMoney(c.useCase.costWith)} + WA msg: {fmtMoney(country.utility)}</TooltipContent>
                          </Tooltip>
                        </div>
                      </TooltipProvider>
                      <div>
                        <div className="text-xs text-[#94a3b8]">Automated</div>
                        <div className="text-sm font-semibold text-white">{fmt(c.automatedInteractions)}</div>
                      </div>
                      <div>
                        <div className="text-xs text-[#94a3b8]">Savings %</div>
                        <div className="text-sm font-semibold text-[#22c55e]">{pct(c.savingsPercent)}</div>
                      </div>
                    </div>
                    {/* Savings bar */}
                    <div className="mt-3 h-2 rounded-full bg-[#1e3a5f] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#25D366] to-[#22c55e] transition-all"
                        style={{ width: `${Math.min(savingsBar, 100)}%` }}
                      />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="flex gap-2 mt-6">
            <Button variant="ghost" onClick={() => setStep(4)}>← Back to Configure</Button>
            <Button variant="outline" onClick={() => { setStep(1); setCountryCode(''); setIndustryId(''); setSelectedCases([]); setVolumes({}); }}>
              Start Over
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
