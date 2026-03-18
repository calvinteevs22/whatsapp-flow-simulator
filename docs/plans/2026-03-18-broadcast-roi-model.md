# Broadcast-Based ROI Model Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Replace the linear "monthly spend" ROI model with a broadcast-based model where costs are instant per-broadcast and conversions follow an industry-specific decay curve.

**Architecture:** Two inputs (`messagesPerBroadcast` + `broadcastsPerMonth`) replace `monthlyMessages`. A per-industry `conversionWindow` drives a decay curve used in payback calculation. `deriveBasic`, `deriveAdv`, `calcPayback`, `calcSensitivity`, `deriveFromGoal`, scenarios, URL sharing, and the Configure/Results UI all update. Utility and Combined tabs are untouched.

**Tech Stack:** TypeScript, React, Framer Motion (existing stack — no new dependencies)

---

### Task 1: Add `conversionWindow` to `IndustryBenchmark` and decay constants

**Files:**
- Modify: `src/data/roiData.ts:21-30` (IndustryBenchmark interface)
- Modify: `src/data/roiData.ts:203-219` (industries array)

**Step 1: Add `conversionWindow` field to the interface**

In `src/data/roiData.ts`, update the `IndustryBenchmark` interface (line 21-30):

```typescript
export interface IndustryBenchmark {
  id: string;
  name: string;
  icon: string;
  openRate: number;
  clickRate: number;
  conversionRate: number;
  avgOrderValue: number; // USD
  replyRate: number;
  conversionWindow: 'immediate' | 'fast' | 'considered';
}
```

**Step 2: Add the decay constants right after the interface**

Add after the `IndustryBenchmark` interface (after line 30):

```typescript
export const conversionDecay: Record<'immediate' | 'fast' | 'considered', number[]> = {
  immediate: [0.85, 0.10, 0.05],  // day1, day2, day3
  fast:      [0.60, 0.25, 0.15],
  considered:[0.40, 0.30, 0.30],
};
```

**Step 3: Add `conversionWindow` to every industry in the `industries` array**

Update `src/data/roiData.ts:203-219`. Add the field to each entry:

- `ecommerce`: `conversionWindow: 'immediate'`
- `travel`: `conversionWindow: 'considered'`
- `finance`: `conversionWindow: 'considered'`
- `healthcare`: `conversionWindow: 'fast'`
- `food`: `conversionWindow: 'immediate'`
- `automotive`: `conversionWindow: 'considered'`
- `realestate`: `conversionWindow: 'considered'`
- `education`: `conversionWindow: 'fast'`
- `telecom`: `conversionWindow: 'fast'`
- `insurance`: `conversionWindow: 'considered'`
- `government`: `conversionWindow: 'considered'`
- `lending`: `conversionWindow: 'fast'`
- `media`: `conversionWindow: 'immediate'`
- `logistics`: `conversionWindow: 'fast'`
- `beauty`: `conversionWindow: 'immediate'`

**Step 4: Verify build**

Run: `node node_modules/.bin/tsc --noEmit` (use `export PATH="/usr/local/bin/claude_code:$PATH"` first)
Expected: 0 errors

---

### Task 2: Add broadcast fields to `Scenario` and `BasicResult`, update `deriveBasic`

**Files:**
- Modify: `src/data/roiData.ts:48-57` (Scenario interface)
- Modify: `src/data/roiData.ts:94-112` (BasicResult interface)
- Modify: `src/data/roiData.ts:408-441` (deriveBasic function)
- Modify: `src/data/roiData.ts:273-284` (scenarios array)

**Step 1: Update `Scenario` interface**

Replace `monthlyMessages: number` with broadcast fields:

```typescript
export interface Scenario {
  id: string;
  name: string;
  description: string;
  country: string;
  industry: string;
  messagesPerBroadcast: number;
  broadcastsPerMonth: number;
  avgOrderValue: number;
  mode: 'basic' | 'advanced';
}
```

**Step 2: Update `BasicResult` interface**

Add broadcast fields, keep `monthlyMessages` as computed:

```typescript
export interface BasicResult {
  country: CountryPricing;
  industry: IndustryBenchmark;
  messagesPerBroadcast: number;
  broadcastsPerMonth: number;
  monthlyMessages: number; // computed: messagesPerBroadcast * broadcastsPerMonth
  avgOrderValue: number;
  messageCost: number;
  totalCost: number;
  costPerBroadcast: number;
  revenuePerBroadcast: number;
  profitPerBroadcast: number;
  delivered: number;
  opened: number;
  clicked: number;
  converted: number;
  revenue: number;
  roi: number;
  profit: number;
  costPerConversion: number;
  revenuePerMessage: number;
  breakEvenMessages: number;
  breakEvenDays: number;
}
```

**Step 3: Rewrite `deriveBasic` to accept broadcast params**

```typescript
export function deriveBasic(
  country: CountryPricing,
  industry: IndustryBenchmark,
  messagesPerBroadcast: number,
  broadcastsPerMonth: number,
  avgOrderValue: number,
): BasicResult {
  const messageCost = country.marketing;
  const monthlyMessages = messagesPerBroadcast * broadcastsPerMonth;
  const totalCost = monthlyMessages * messageCost;

  // Per-broadcast funnel
  const bDelivered = messagesPerBroadcast * 0.98;
  const bOpened = bDelivered * industry.openRate;
  const bClicked = bOpened * industry.clickRate;
  const bConverted = bClicked * industry.conversionRate;
  const bRevenue = bConverted * avgOrderValue;
  const costPerBroadcast = messagesPerBroadcast * messageCost;
  const revenuePerBroadcast = bRevenue;
  const profitPerBroadcast = revenuePerBroadcast - costPerBroadcast;

  // Monthly totals (multiply per-broadcast by frequency)
  const delivered = bDelivered * broadcastsPerMonth;
  const opened = bOpened * broadcastsPerMonth;
  const clicked = bClicked * broadcastsPerMonth;
  const converted = bConverted * broadcastsPerMonth;
  const revenue = bRevenue * broadcastsPerMonth;
  const profit = revenue - totalCost;
  const roi = totalCost > 0 ? (profit / totalCost) : (revenue > 0 ? Infinity : -1);
  const costPerConversion = converted > 0 ? totalCost / converted : 0;
  const revenuePerMessage = monthlyMessages > 0 ? revenue / monthlyMessages : 0;

  const convRatePerMsg = 0.98 * industry.openRate * industry.clickRate * industry.conversionRate;
  const breakEvenMessages = convRatePerMsg > 0 ? Math.ceil(1 / convRatePerMsg) : 0;
  const breakEvenDays = revenue > 0 ? Math.ceil(30 * totalCost / revenue) : 0;

  return {
    country, industry, messagesPerBroadcast, broadcastsPerMonth, monthlyMessages, avgOrderValue,
    messageCost, totalCost, costPerBroadcast, revenuePerBroadcast, profitPerBroadcast,
    delivered, opened, clicked, converted,
    revenue, roi, profit, costPerConversion, revenuePerMessage,
    breakEvenMessages, breakEvenDays,
  };
}
```

**Step 4: Update `deriveAdv` signature and body**

In `src/data/roiData.ts:443+`, change:
- Parameter: `monthlyMessages: number` → `messagesPerBroadcast: number, broadcastsPerMonth: number`
- Inside: `const monthlyMessages = messagesPerBroadcast * broadcastsPerMonth;`
- Each channel result keeps using `monthlyMessages` for its per-channel calculations (channels are compared at the same monthly volume)

**Step 5: Update scenarios array**

Replace `monthlyMessages` with `messagesPerBroadcast` + `broadcastsPerMonth` for each scenario. Use sensible splits:

```typescript
export const scenarios: Scenario[] = [
  { id: 's1', name: 'E-Commerce Flash Sale (India)', description: 'High-volume promotional campaign for Diwali sale', country: 'IN', industry: 'ecommerce', messagesPerBroadcast: 50000, broadcastsPerMonth: 2, avgOrderValue: 25, mode: 'basic' },
  { id: 's2', name: 'Restaurant Chain (Brazil)', description: 'Weekly promotions for a restaurant chain', country: 'BR', industry: 'food', messagesPerBroadcast: 6250, broadcastsPerMonth: 4, avgOrderValue: 18, mode: 'basic' },
  { id: 's3', name: 'Travel Agency (UAE)', description: 'Holiday package promotions for premium travelers', country: 'AE', industry: 'travel', messagesPerBroadcast: 15000, broadcastsPerMonth: 1, avgOrderValue: 800, mode: 'basic' },
  { id: 's4', name: 'Fintech Startup (Nigeria)', description: 'Loan product marketing campaign', country: 'NG', industry: 'lending', messagesPerBroadcast: 25000, broadcastsPerMonth: 2, avgOrderValue: 150, mode: 'basic' },
  { id: 's5', name: 'Healthcare Network (US)', description: 'Appointment reminders and health tips', country: 'US', industry: 'healthcare', messagesPerBroadcast: 15000, broadcastsPerMonth: 2, avgOrderValue: 120, mode: 'basic' },
  { id: 's6', name: 'Fashion Brand Multi-Channel (UK)', description: 'Compare WhatsApp vs SMS vs Email for fashion launches', country: 'GB', industry: 'ecommerce', messagesPerBroadcast: 25000, broadcastsPerMonth: 2, avgOrderValue: 85, mode: 'advanced' },
  { id: 's7', name: 'Auto Dealership (Germany)', description: 'Test drive bookings via multi-channel outreach', country: 'DE', industry: 'automotive', messagesPerBroadcast: 10000, broadcastsPerMonth: 1, avgOrderValue: 1500, mode: 'advanced' },
  { id: 's8', name: 'Ed-Tech Platform (India)', description: 'Course enrollment campaigns across channels', country: 'IN', industry: 'education', messagesPerBroadcast: 25000, broadcastsPerMonth: 3, avgOrderValue: 50, mode: 'advanced' },
  { id: 's9', name: 'Insurance Cross-Sell (Saudi Arabia)', description: 'Policy renewal + upsell via multi-channel', country: 'SA', industry: 'insurance', messagesPerBroadcast: 10000, broadcastsPerMonth: 2, avgOrderValue: 600, mode: 'advanced' },
  { id: 's10', name: 'Beauty Brand DTC (Mexico)', description: 'Direct-to-consumer promo for a beauty brand', country: 'MX', industry: 'beauty', messagesPerBroadcast: 20000, broadcastsPerMonth: 2, avgOrderValue: 35, mode: 'basic' },
];
```

**Step 6: Verify build**

Run: `node node_modules/.bin/tsc --noEmit`
Expected: Type errors in callers of `deriveBasic`/`deriveAdv` (expected — will fix in subsequent tasks)

---

### Task 3: Rewrite `calcPayback` for broadcast-based decay model

**Files:**
- Modify: `src/data/roiData.ts:355-404` (PaybackAnalysis interface + calcPayback function)

**Step 1: Update `PaybackAnalysis` interface**

```typescript
export interface PaybackAnalysis {
  paybackHours: number;
  breakevenMessagesPct: number; // % of broadcast messages needed to break even
  profitPerBroadcast: number;
  profitWindowHours: number; // hours within conversion window that are "in profit"
  conversionWindowHours: number; // total conversion window (24, 48, or 72)
  monthlyProfit: number;
  annualProfit: number;
  revenuePerDollar: number;
  profitable: boolean;
}
```

**Step 2: Rewrite `calcPayback`**

```typescript
/**
 * Calculate payback analysis using broadcast-based decay model.
 * Cost is instant at broadcast time. Revenue accrues per the industry's
 * conversion decay curve over 24-72 hours.
 */
export function calcPayback(
  costPerBroadcast: number,
  revenuePerBroadcast: number,
  profitPerBroadcast: number,
  broadcastsPerMonth: number,
  conversionWindow: 'immediate' | 'fast' | 'considered',
): PaybackAnalysis {
  const profitable = revenuePerBroadcast > costPerBroadcast;
  const decay = conversionDecay[conversionWindow];
  const windowHours = decay.length * 24; // 72 hours total

  // Calculate payback hour: walk through decay buckets (each = 24h)
  // and find the hour where cumulative revenue >= cost
  let paybackHours = 0;
  if (revenuePerBroadcast > 0 && costPerBroadcast > 0) {
    let cumRevenue = 0;
    let found = false;
    for (let bucket = 0; bucket < decay.length; bucket++) {
      const bucketRevenue = revenuePerBroadcast * decay[bucket];
      const bucketStartHour = bucket * 24;

      if (cumRevenue + bucketRevenue >= costPerBroadcast) {
        // Payback happens within this bucket — interpolate linearly within the 24h bucket
        const remaining = costPerBroadcast - cumRevenue;
        const fractionOfBucket = remaining / bucketRevenue;
        paybackHours = bucketStartHour + fractionOfBucket * 24;
        found = true;
        break;
      }
      cumRevenue += bucketRevenue;
    }
    if (!found) {
      // Revenue never covers cost within the window
      paybackHours = windowHours;
    }
  }

  const profitWindowHours = profitable ? Math.max(windowHours - paybackHours, 0) : 0;

  // Breakeven messages %: what fraction of broadcast messages need to convert to cover cost
  // costPerBroadcast = breakevenFraction * messagesPerBroadcast * deliverability * openRate * clickRate * convRate * AOV
  // Simplified: breakevenFraction = costPerBroadcast / revenuePerBroadcast (if revenue > 0)
  const breakevenMessagesPct = revenuePerBroadcast > 0
    ? Math.min(costPerBroadcast / revenuePerBroadcast, 1)
    : 1;

  const monthlyProfit = profitPerBroadcast * broadcastsPerMonth;

  return {
    paybackHours: Math.round(paybackHours * 10) / 10,
    breakevenMessagesPct,
    profitPerBroadcast,
    profitWindowHours: Math.round(profitWindowHours * 10) / 10,
    conversionWindowHours: windowHours,
    monthlyProfit,
    annualProfit: monthlyProfit * 12,
    revenuePerDollar: costPerBroadcast > 0 ? revenuePerBroadcast / costPerBroadcast : 0,
    profitable,
  };
}
```

**Step 3: Verify build**

Run: `node node_modules/.bin/tsc --noEmit`
Expected: Type errors in callers of `calcPayback` (expected — will fix in subsequent tasks)

---

### Task 4: Update `calcSensitivity` and `deriveFromGoal` for broadcast params

**Files:**
- Modify: `src/data/roiData.ts:686-722` (calcSensitivity)
- Modify: `src/data/roiData.ts:737-797` (deriveFromGoal)

**Step 1: Update `calcSensitivity`**

Change signature from `monthlyMessages` to broadcast params:

```typescript
export function calcSensitivity(
  country: CountryPricing,
  industry: IndustryBenchmark,
  messagesPerBroadcast: number,
  broadcastsPerMonth: number,
  avgOrderValue: number,
): SensitivityResult[] {
```

Inside, change the `deriveBasic` call (line ~710):
```typescript
    const result = deriveBasic(country, adjusted, messagesPerBroadcast, broadcastsPerMonth, avgOrderValue);
```

Change the `calcPayback` call to use new signature:
```typescript
    const pb = calcPayback(result.costPerBroadcast, result.revenuePerBroadcast, result.profitPerBroadcast, broadcastsPerMonth, adjusted.conversionWindow);
```

**Step 2: Update `deriveFromGoal`**

Add `broadcastsPerMonth` parameter. Reverse-engineer `messagesPerBroadcast`:

```typescript
export function deriveFromGoal(
  country: CountryPricing,
  industry: IndustryBenchmark,
  goalType: 'revenue' | 'conversions',
  goalTarget: number,
  avgOrderValue: number,
  broadcastsPerMonth: number,
): GoalBasedResult {
  const deliverability = 0.98;
  const throughput = deliverability * industry.openRate * industry.clickRate;

  let requiredMonthlyMessages: number;

  if (goalType === 'revenue') {
    const revenuePerMsg = throughput * industry.conversionRate * avgOrderValue;
    requiredMonthlyMessages = revenuePerMsg > 0 ? Math.ceil(goalTarget / revenuePerMsg) : 0;
  } else {
    const convsPerMsg = throughput * industry.conversionRate;
    requiredMonthlyMessages = convsPerMsg > 0 ? Math.ceil(goalTarget / convsPerMsg) : 0;
  }

  const requiredMessagesPerBroadcast = broadcastsPerMonth > 0
    ? Math.ceil(requiredMonthlyMessages / broadcastsPerMonth)
    : requiredMonthlyMessages;
  const requiredInvestment = requiredMonthlyMessages * country.marketing;

  // ... feasibility logic stays the same, but uses requiredMonthlyMessages ...
  // (keep existing feasibility thresholds at 100K / 500K monthly messages)

  const basic = deriveBasic(country, industry, requiredMessagesPerBroadcast, broadcastsPerMonth, avgOrderValue);

  return {
    ...basic,
    goalType,
    goalTarget,
    requiredMessages: requiredMonthlyMessages,
    requiredInvestment,
    feasible: feasibilityLevel !== 'red',
    feasibilityNote,
    feasibilityLevel,
  };
}
```

**Step 3: Verify build**

Run: `node node_modules/.bin/tsc --noEmit`
Expected: Errors only in ROICalculatorPage.tsx callers (next task)

---

### Task 5: Update all `calcPayback` call sites across the codebase

**Files:**
- Modify: `src/pages/ROICalculatorPage.tsx` — lines 286, 379, 412, 436, 2001
- Modify: `src/data/roiData.ts` — any internal `calcPayback` calls (e.g. in `generateTakeaways`)

Every `calcPayback(result.totalCost, result.revenue)` must change to:
```typescript
calcPayback(result.costPerBroadcast, result.revenuePerBroadcast, result.profitPerBroadcast, result.broadcastsPerMonth, result.industry.conversionWindow)
```

**Step 1: Find and update all call sites**

In `ROICalculatorPage.tsx`:

- **Line 286** (PaybackComparison): For advanced channel results, these don't have broadcast fields. Use fallback:
  ```typescript
  calcPayback(ch.totalCost, ch.revenue, ch.profit, 1, 'fast')
  ```
  (Advanced channel comparison treats each channel as a single monthly "broadcast" — this is acceptable since the comparison is relative.)

- **Line 379** (ExportModal CSV): same pattern using the result passed in
- **Line 412** (ExportModal text): same
- **Line 436** (ExportModal HTML): same
- **Line 2001** (Results step): already has `displayResult` which is a `BasicResult`

In `roiData.ts`:
- `generateTakeaways` (line ~534): receives a `PaybackAnalysis`, no call to `calcPayback` — no change needed
- The `fmtPayback` function: check if it references `paybackDays` — need to update since we removed that field

**Step 2: Update `fmtPayback` if it uses removed fields**

Check current `fmtPayback` implementation and update references to removed fields like `paybackDays`, `daysInProfit`, `profitDaysPercent`, `dailyRevenue`, `dailyCost`.

**Step 3: Update `generateTakeaways`**

The function receives a `PaybackAnalysis` object. Update references:
- `payback.paybackDays` → derive from `payback.paybackHours / 24`
- `payback.profitDaysPercent` → `payback.profitWindowHours / payback.conversionWindowHours`

**Step 4: Verify build**

Run: `node node_modules/.bin/tsc --noEmit`
Expected: Errors only in ROICalculatorPage.tsx state/UI (next task)

---

### Task 6: Update ROICalculatorPage.tsx state and calculations

**Files:**
- Modify: `src/pages/ROICalculatorPage.tsx:1160-1167` (state declarations)
- Modify: `src/pages/ROICalculatorPage.tsx:1210-1235` (URL param loading)
- Modify: `src/pages/ROICalculatorPage.tsx:1280-1310` (generateShareUrl)
- Modify: `src/pages/ROICalculatorPage.tsx:1357-1377` (calculations/memos)
- Modify: `src/pages/ROICalculatorPage.tsx:1380-1395` (loadScenario)

**Step 1: Replace `monthlyMessages` state with broadcast state**

Replace:
```typescript
const [monthlyMessages, setMonthlyMessages] = useState(50000);
```
With:
```typescript
const [messagesPerBroadcast, setMessagesPerBroadcast] = useState(25000);
const [broadcastsPerMonth, setBroadcastsPerMonth] = useState(2);
```

Add a computed value used throughout:
```typescript
const monthlyMessages = messagesPerBroadcast * broadcastsPerMonth;
```

**Step 2: Update URL param loading**

Replace:
```typescript
const msgs = searchParams.get('msgs');
```
With:
```typescript
const mpb = searchParams.get('mpb');
const bpm = searchParams.get('bpm');
```

Replace:
```typescript
if (msgs) setMonthlyMessages(Math.max(1, Math.min(1_000_000, Number(msgs) || 50000)));
```
With:
```typescript
if (mpb) setMessagesPerBroadcast(Math.max(1000, Math.min(250_000, Number(mpb) || 25000)));
if (bpm) setBroadcastsPerMonth(Math.max(1, Math.min(8, Number(bpm) || 2)));
```

**Step 3: Update `generateShareUrl`**

Replace:
```typescript
params.set('msgs', String(monthlyMessages));
```
With:
```typescript
params.set('mpb', String(messagesPerBroadcast));
params.set('bpm', String(broadcastsPerMonth));
```

Update the dependency array to include `messagesPerBroadcast, broadcastsPerMonth` instead of `monthlyMessages`.

**Step 4: Update `basicResult` memo**

```typescript
const basicResult: BasicResult | null = useMemo(() => {
  if (!country || !effectiveIndustry) return null;
  return deriveBasic(country, effectiveIndustry, messagesPerBroadcast, broadcastsPerMonth, avgOrderValue);
}, [country, effectiveIndustry, messagesPerBroadcast, broadcastsPerMonth, avgOrderValue]);
```

**Step 5: Update `advResult` memo**

```typescript
const advResult: AdvancedResult | null = useMemo(() => {
  if (!country || !effectiveIndustry || calcMode !== 'advanced') return null;
  if (effectiveChannels.length === 0) return null;
  return deriveAdv(country, effectiveIndustry, effectiveChannels, messagesPerBroadcast, broadcastsPerMonth, avgOrderValue);
}, [country, effectiveIndustry, calcMode, effectiveChannels, messagesPerBroadcast, broadcastsPerMonth, avgOrderValue]);
```

**Step 6: Update `goalResult` memo**

Add `broadcastsPerMonth` to the call:
```typescript
return deriveFromGoal(country, effectiveIndustry, inputMode, goalTarget, avgOrderValue, broadcastsPerMonth);
```

**Step 7: Update `loadScenario`**

Replace:
```typescript
setMonthlyMessages(s.monthlyMessages);
```
With:
```typescript
setMessagesPerBroadcast(s.messagesPerBroadcast);
setBroadcastsPerMonth(s.broadcastsPerMonth);
```

**Step 8: Update `calcSensitivity` call in SensitivityPanel**

Change from:
```typescript
() => calcSensitivity(result.country, result.industry, result.monthlyMessages, result.avgOrderValue),
```
To:
```typescript
() => calcSensitivity(result.country, result.industry, result.messagesPerBroadcast, result.broadcastsPerMonth, result.avgOrderValue),
```

**Step 9: Update Results step `calcPayback` call**

Change from:
```typescript
const payback = calcPayback(displayResult.totalCost, displayResult.revenue);
```
To:
```typescript
const payback = calcPayback(displayResult.costPerBroadcast, displayResult.revenuePerBroadcast, displayResult.profitPerBroadcast, displayResult.broadcastsPerMonth, displayResult.industry.conversionWindow);
```

**Step 10: Verify build**

Run: `node node_modules/.bin/tsc --noEmit`
Expected: Errors only in UI template (next task)

---

### Task 7: Update Configure step UI — replace Monthly Messages with broadcast inputs

**Files:**
- Modify: `src/pages/ROICalculatorPage.tsx:1663-1685` (volume input section)
- Modify: `src/pages/ROICalculatorPage.tsx:1745-1760` (estimated monthly cost display)

**Step 1: Replace the "Monthly Messages" input block**

Replace the block at lines 1663-1685 (the `inputMode === 'volume'` branch) with:

```tsx
<div>
  <Label>Messages per Broadcast</Label>
  <Input
    type="number"
    value={messagesPerBroadcast}
    onChange={(e) => setMessagesPerBroadcast(Math.max(0, Number(e.target.value) || 0))}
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
```

**Step 2: Update "Estimated Monthly Cost" display**

Find the line that computes estimated monthly cost (around line 1755) and ensure it uses `monthlyMessages` (which is now `messagesPerBroadcast * broadcastsPerMonth`):

```tsx
<span className="text-[#25D366] font-medium">
  {money((inputMode !== 'volume' && goalResult ? goalResult.monthlyMessages : monthlyMessages) * country.marketing)}
</span>
```

This should already work since `monthlyMessages` is a computed const.

**Step 3: Verify build**

Run: `node node_modules/.bin/tsc --noEmit`
Expected: 0 errors (or only PaybackCard UI errors — next task)

---

### Task 8: Rewrite `PaybackCard` component for broadcast timeline

**Files:**
- Modify: `src/pages/ROICalculatorPage.tsx:93-165` (PaybackCard component)

**Step 1: Rewrite PaybackCard**

Replace the entire `PaybackCard` function (lines 93-165) with:

```tsx
function PaybackCard({ payback, money, animate = false }: { payback: PaybackAnalysis; money: (n: number) => string; animate?: boolean }) {
  const paybackLabel = fmtPayback(payback.paybackHours, payback.profitable);
  const windowHours = payback.conversionWindowHours;
  const barPosition = payback.profitable
    ? Math.min((payback.paybackHours / windowHours) * 100, 100)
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
            <div className="text-2xl font-bold text-[#3b82f6]">{Math.round(payback.breakevenMessagesPct * 100)}%</div>
            <div className="text-xs text-[#94a3b8]">of messages to break even</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#22c55e]">{money(payback.profitPerBroadcast)}</div>
            <div className="text-xs text-[#94a3b8]">profit per broadcast</div>
          </div>
        </div>

        {/* Timeline bar — Broadcast → 24h → 48h → 72h */}
        <div className="mb-4">
          <div className="flex justify-between text-[10px] text-[#94a3b8] mb-1">
            <span>Broadcast sent</span>
            <span>24h</span>
            <span>48h</span>
            <span>72h</span>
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
          {/* Tick marks at 24h and 48h */}
          <div className="relative h-2">
            <div className="absolute left-[33.3%] top-0 w-px h-2 bg-[#94a3b8]/30" />
            <div className="absolute left-[66.6%] top-0 w-px h-2 bg-[#94a3b8]/30" />
          </div>
          <div className="flex justify-between text-[10px] mt-0.5">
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
```

**Step 2: Update the Business Case InsightBox in results**

Find the InsightBox that says "Day 1" / "days" language (~line 2010-2020) and update to broadcast-based language:

```tsx
<InsightBox title="Business Case">
  {payback.profitable && payback.paybackHours < 24 ? (
    <>Your broadcast investment pays for itself in just <strong className="text-white">{fmtPayback(payback.paybackHours, true)}</strong>, with <strong className="text-white">{money(payback.profitPerBroadcast)}</strong> profit per broadcast. At <strong className="text-white">{fmtRoi(displayResult.roi)}</strong> ROAS, every $1 invested returns <strong className="text-white">${payback.revenuePerDollar.toFixed(2)}</strong> in revenue — projecting <strong className="text-white">{money(payback.annualProfit)}</strong> in annual profit.</>
  ) : payback.profitable ? (
    <>Each broadcast breaks even within <strong className="text-white">{fmtPayback(payback.paybackHours, true)}</strong>, generating <strong className="text-white">{money(payback.profitPerBroadcast)}</strong> profit per send. With a <strong className="text-white">{fmtRoi(displayResult.roi)}</strong> ROAS and annual projected profit of <strong className="text-white">{money(payback.annualProfit)}</strong>, consider increasing broadcast frequency or audience size to accelerate growth.</>
  ) : (
    <>Current projections show costs exceeding revenue per broadcast. Consider targeting a higher-value audience segment, increasing your average order value, or reducing broadcast size to focus on high-intent users. Even small improvements in click or conversion rates can flip this to profitable.</>
  )}
</InsightBox>
```

**Step 3: Verify build**

Run: `node node_modules/.bin/tsc --noEmit`
Expected: 0 errors

---

### Task 9: Update remaining callers — ExportModal, PaybackComparison, HTML export

**Files:**
- Modify: `src/pages/ROICalculatorPage.tsx` — ExportModal (~line 370-477), PaybackComparison (~line 283-320)

**Step 1: Update `PaybackComparison` (advanced mode)**

Change the calcPayback call on line ~286:
```typescript
.map((ch) => ({ ch, pb: calcPayback(ch.totalCost, ch.revenue, ch.profit, 1, 'fast') }));
```

**Step 2: Update ExportModal `calcPayback` calls**

All three export functions (CSV, text, HTML) call `calcPayback(result.totalCost, result.revenue)`. Change all three to:
```typescript
const pb = calcPayback(result.costPerBroadcast, result.revenuePerBroadcast, result.profitPerBroadcast, result.broadcastsPerMonth, result.industry.conversionWindow);
```

**Step 3: Update export text/HTML to use broadcast terminology**

In `exportText()`:
- Change `Monthly Messages: ${fmt(result.monthlyMessages)}` to include broadcast info:
  `Messages per Broadcast: ${fmt(result.messagesPerBroadcast)}\nBroadcasts per Month: ${result.broadcastsPerMonth}\nTotal Monthly Messages: ${fmt(result.monthlyMessages)}`

In `exportCSV()`:
- Replace the `['Monthly Messages', String(result.monthlyMessages)]` row with:
  ```typescript
  ['Messages per Broadcast', String(result.messagesPerBroadcast)],
  ['Broadcasts per Month', String(result.broadcastsPerMonth)],
  ['Total Monthly Messages', String(result.monthlyMessages)],
  ```

- Replace payback-related rows that reference `pb.daysInProfit`:
  ```typescript
  ['Payback Period', fmtPayback(pb.paybackHours, pb.profitable)],
  ['Breakeven Messages %', `${Math.round(pb.breakevenMessagesPct * 100)}%`],
  ['Profit per Broadcast', `$${pb.profitPerBroadcast.toFixed(2)}`],
  ['Annual Projected Profit', `$${pb.annualProfit.toFixed(2)}`],
  ```

In `exportHTML()`:
- Update the summary line: `${fmt(result.messagesPerBroadcast)} msgs/broadcast × ${result.broadcastsPerMonth}/month`
- Update payback grid cards: replace `Days in Profit` → `Profit per Broadcast`, etc.

**Step 4: Verify build**

Run: `node node_modules/.bin/tsc --noEmit`
Expected: 0 errors

---

### Task 10: Update `applyImplementationCosts` for new `BasicResult` fields

**Files:**
- Modify: `src/data/roiData.ts` — `applyImplementationCosts` function

**Step 1: Ensure the spread includes broadcast fields**

The function does `...result` which already copies `messagesPerBroadcast`, `broadcastsPerMonth`, `costPerBroadcast`, `revenuePerBroadcast`. But it overrides `totalCost`, `profit`, `roi`, `costPerConversion`. It must NOT override `costPerBroadcast` or `revenuePerBroadcast` since those are per-broadcast and impl costs are monthly overhead.

Check that the function's return type still works. The `costPerBroadcast` and `revenuePerBroadcast` from the spread are correct (they don't include impl costs — impl costs are a monthly overhead, not a per-broadcast cost). This is the right behavior.

**Step 2: Verify build and run vite build**

Run: `node node_modules/.bin/tsc --noEmit && node node_modules/.bin/vite build`
Expected: 0 errors, build success

---

### Task 11: Final integration test and cleanup

**Step 1: Full build verification**

```bash
export PATH="/usr/local/bin/claude_code:$PATH"
node node_modules/.bin/tsc --noEmit && node node_modules/.bin/vite build
```

Expected: 0 errors, build success

**Step 2: Manual verification checklist**

- [ ] Configure step shows "Messages per Broadcast" slider + "Broadcasts per Month" selector (1-8)
- [ ] Summary line shows computed total monthly messages
- [ ] PaybackCard shows "Broadcast sent → 24h → 48h → 72h" timeline
- [ ] PaybackCard shows "payback per broadcast", "% of messages to break even", "profit per broadcast"
- [ ] Quick Scenarios load correctly with broadcast params
- [ ] URL sharing uses `mpb` and `bpm` params
- [ ] Sensitivity analysis works with broadcast params
- [ ] Goal-based mode reverse-engineers messagesPerBroadcast
- [ ] 12-month projection uses broadcast-aware monthly totals
- [ ] Export (CSV/Text/HTML) includes broadcast info
- [ ] Utility calculator is completely unchanged
- [ ] Combined (Total Value) tab still works

**Step 3: Clean up any remaining references to old field names**

Search for any remaining references to removed `PaybackAnalysis` fields (`paybackDays`, `daysInProfit`, `profitDaysPercent`, `dailyRevenue`, `dailyCost`) and update or remove them.
