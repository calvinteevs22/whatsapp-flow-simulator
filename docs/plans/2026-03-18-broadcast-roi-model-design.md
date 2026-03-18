# Broadcast-Based ROI Model Design

**Date:** 2026-03-18
**Scope:** Marketing ROI calculator (basic + advanced modes only). Utility and Combined tabs unchanged.

## Problem

The current ROI model assumes linear spending over a 30-day period (like a Meta ads campaign with a daily budget). WhatsApp marketing works differently: advertisers send discrete **broadcasts** — a single blast of N messages — with a set frequency per month. Costs are instant at send time, and conversions happen within hours, not days.

This makes the current payback/breakeven calculations misleading. "Payback in 12 days" is meaningless when cost is incurred in one instant and revenue arrives within 24-72 hours.

## New Input Model

Replace `monthlyMessages` with two inputs:

- **Messages per Broadcast** (e.g. 50,000) — slider 1K–250K, step 1K
- **Broadcasts per Month** (e.g. 2) — selector 1–8
- **Monthly Messages** = computed: `messagesPerBroadcast x broadcastsPerMonth` (shown as summary line)

The user thinks in terms of "how big is each broadcast" and "how often do I broadcast."

## Conversion Decay Model

After a broadcast fires, conversions follow an industry-specific decay curve over 1-3 days. This model is used **only** in the per-broadcast payback calculation, not in monthly projections.

### Speed Tiers

| Tier | Distribution (Day 1 / Day 2 / Day 3) | Industries |
|---|---|---|
| **Immediate** | 85% / 10% / 5% | Food, E-Commerce, Beauty, Media |
| **Fast** | 60% / 25% / 15% | Logistics, Telecom, Healthcare, Education, Lending |
| **Considered** | 40% / 30% / 30% | Travel, Finance, Automotive, Real Estate, Insurance, Government |

Stored as a `conversionWindow` field on `IndustryBenchmark` with a lookup constant for the decay percentages.

## Reworked Payback & Breakeven

Per-broadcast economics:

1. **Broadcast cost** = `messagesPerBroadcast x costPerMessage` (instant)
2. **Broadcast revenue** = `messagesPerBroadcast x 0.98 x openRate x clickRate x conversionRate x AOV` (accrues per decay curve)
3. **Payback time** = hour within the conversion window where cumulative decay-weighted revenue crosses broadcast cost

### PaybackAnalysis Changes

| Field | Description |
|---|---|
| `paybackHours` | Hours after broadcast until revenue covers cost (using decay curve) |
| `breakevenMessagesPct` | % of broadcast messages that need to convert to cover cost |
| `profitPerBroadcast` | Revenue - cost for one broadcast |
| `profitWindowHours` | Hours within conversion window that are "in profit" |
| `monthlyProfit` | profitPerBroadcast x broadcastsPerMonth |
| `annualProfit` | monthlyProfit x 12 |

### PaybackCard UI Changes

- Top metrics: **Payback: ~4h** | **Breakeven at 12% of messages** | **$X profit per broadcast**
- Timeline bar: "Broadcast -> 24h -> 48h -> 72h" with payback point marked (replaces "Day 1 -> Day 30")
- Bottom callouts: Per-broadcast profit + monthly/annual projections

## 12-Month Projection (Simplified)

No decay simulation in the projection. Each month:

- Cost = `broadcastsPerMonth x messagesPerBroadcast x costPerMessage` + impl costs
- Revenue = `broadcastsPerMonth x revenuePerBroadcast`
- Ramp-up toggle: months 1-3 scale at 60%/80%/100% (same as current, applied to broadcast totals)
- Table UI unchanged

## Feature Impact

| Feature | Change |
|---|---|
| `deriveBasic` | Takes `messagesPerBroadcast` + `broadcastsPerMonth` instead of `monthlyMessages`. Computes per-broadcast funnel, multiplies by frequency for monthly totals. |
| `BasicResult` | Gains `messagesPerBroadcast`, `broadcastsPerMonth`, `costPerBroadcast`, `revenuePerBroadcast`, `profitPerBroadcast`. `monthlyMessages` stays as computed. |
| `deriveAdv` | Same broadcast params passed through per-channel. |
| `calcPayback` | Rewritten to use per-broadcast cost/revenue + decay curve. |
| `calcSensitivity` | Passes broadcast params through. No structural change. |
| `deriveFromGoal` | Reverse-engineers `messagesPerBroadcast` given target and `broadcastsPerMonth`. |
| `calcMonthlyProjection` | Uses broadcast-aware monthly totals (no decay). |
| `calcBreakevenThresholds` | Per-message economics unchanged. No change needed. |
| `applyImplementationCosts` | No change. |
| `calcDelta` | No change (compares monthly totals). |
| `calcCombinedROI` | No change (aggregates monthly totals). |
| Scenarios | Each gains `messagesPerBroadcast` + `broadcastsPerMonth`. |
| URL sharing | `msgs` param splits into `mpb` + `bpm`. |
| UI Configure step | "Monthly Messages" slider replaced with two inputs + computed summary. |
| Utility calculator | **No change.** |
| Combined tab | **No change.** |

## Out of Scope

- Per-broadcast detail rows within the monthly projection table
- Cross-month revenue spillover from late-month broadcasts
- User-configurable decay curves
