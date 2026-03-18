/* ─────────────────────────────────────────────────────────
 *  roiData.ts  –  WhatsApp ROI Calculator Data & Engines
 *  Pure TypeScript – zero UI dependencies
 * ───────────────────────────────────────────────────────── */

// ────── Types ──────

export interface CountryPricing {
  code: string;
  name: string;
  region: string;
  currency: string;
  currencySymbol: string;
  exchangeRate: number; // vs USD
  marketing: number;    // per message USD
  utility: number;      // per message USD
  authentication: number;
  service: number;
}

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

export const conversionDecay: Record<'immediate' | 'fast' | 'considered', number[]> = {
  immediate: [0.85, 0.10, 0.05],
  fast:      [0.60, 0.25, 0.15],
  considered:[0.40, 0.30, 0.30],
};

export interface ChannelBenchmark {
  channel: string;
  label: string;
  color: string;
  openRate: number;
  clickRate: number;
  conversionRate: number;
  costPerMessage: number;
  deliverabilityRate: number;
}

export interface RegionBenchmarks {
  region: string;
  channels: ChannelBenchmark[];
}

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

export interface UtilityUseCase {
  id: string;
  name: string;
  icon: string;
  description: string;
  defaultVolume: number;
  costWithout: number;  // cost per interaction without WhatsApp (USD)
  costWith: number;     // cost per interaction with WhatsApp (USD)
  automationRate: number;
  csatImprovement: number;
}

export interface UtilityCaseResult {
  useCase: UtilityUseCase;
  volume: number;
  messageCost: number;
  totalWithout: number;
  totalWith: number;
  savings: number;
  savingsPercent: number;
  automatedInteractions: number;
}

export interface UtilityAggregateResult {
  cases: UtilityCaseResult[];
  totalWithout: number;
  totalWith: number;
  totalSavings: number;
  totalSavingsPercent: number;
  totalMessages: number;
  totalMessageCost: number;
  avgAutomationRate: number;
  avgCsatImprovement: number;
}

export interface BasicResult {
  country: CountryPricing;
  industry: IndustryBenchmark;
  messagesPerBroadcast: number;
  broadcastsPerMonth: number;
  monthlyMessages: number;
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

export interface AdvancedChannelResult {
  channel: ChannelBenchmark;
  monthlyMessages: number;
  avgOrderValue: number;
  totalCost: number;
  delivered: number;
  opened: number;
  clicked: number;
  converted: number;
  revenue: number;
  roi: number;
  profit: number;
  costPerConversion: number;
  revenuePerMessage: number;
}

export interface AdvancedResult {
  channels: AdvancedChannelResult[];
  bestChannel: string;
  roiDelta: number; // WhatsApp ROI minus best competitor ROI
}

// ────── Country Pricing Data (47 countries) ──────

export const countries: CountryPricing[] = [
  // NOTE: Rates are Meta's per-message USD pricing (service free since Nov 2024).
  // Non-listed markets use regional catch-all rates (shown in comments).
  // Source: business.whatsapp.com/products/platform-pricing

  // ── Asia Pacific ──
  { code: 'AU', name: 'Australia', region: 'Asia Pacific', currency: 'AUD', currencySymbol: 'A$', exchangeRate: 1.53, marketing: 0.0732, utility: 0.0113, authentication: 0.0113, service: 0 }, // Rest of Asia Pacific
  { code: 'BD', name: 'Bangladesh', region: 'Asia Pacific', currency: 'BDT', currencySymbol: '৳', exchangeRate: 110, marketing: 0.0732, utility: 0.0113, authentication: 0.0113, service: 0 }, // Rest of Asia Pacific
  { code: 'IN', name: 'India', region: 'Asia Pacific', currency: 'INR', currencySymbol: '₹', exchangeRate: 83.12, marketing: 0.0118, utility: 0.0014, authentication: 0.0014, service: 0 },
  { code: 'ID', name: 'Indonesia', region: 'Asia Pacific', currency: 'IDR', currencySymbol: 'Rp', exchangeRate: 15650, marketing: 0.0411, utility: 0.025, authentication: 0.025, service: 0 },
  { code: 'JP', name: 'Japan', region: 'Asia Pacific', currency: 'JPY', currencySymbol: '¥', exchangeRate: 149, marketing: 0.0732, utility: 0.0113, authentication: 0.0113, service: 0 }, // Rest of Asia Pacific
  { code: 'MY', name: 'Malaysia', region: 'Asia Pacific', currency: 'MYR', currencySymbol: 'RM', exchangeRate: 4.72, marketing: 0.086, utility: 0.014, authentication: 0.014, service: 0 },
  { code: 'PK', name: 'Pakistan', region: 'Asia Pacific', currency: 'PKR', currencySymbol: 'Rs', exchangeRate: 280, marketing: 0.0473, utility: 0.0054, authentication: 0.0054, service: 0 },
  { code: 'PH', name: 'Philippines', region: 'Asia Pacific', currency: 'PHP', currencySymbol: '₱', exchangeRate: 55.9, marketing: 0.0732, utility: 0.0113, authentication: 0.0113, service: 0 }, // Rest of Asia Pacific
  { code: 'SG', name: 'Singapore', region: 'Asia Pacific', currency: 'SGD', currencySymbol: 'S$', exchangeRate: 1.34, marketing: 0.0732, utility: 0.0113, authentication: 0.0113, service: 0 }, // Rest of Asia Pacific
  { code: 'KR', name: 'South Korea', region: 'Asia Pacific', currency: 'KRW', currencySymbol: '₩', exchangeRate: 1310, marketing: 0.0732, utility: 0.0113, authentication: 0.0113, service: 0 }, // Rest of Asia Pacific
  { code: 'LK', name: 'Sri Lanka', region: 'Asia Pacific', currency: 'LKR', currencySymbol: 'Rs', exchangeRate: 325, marketing: 0.0732, utility: 0.0113, authentication: 0.0113, service: 0 }, // Rest of Asia Pacific
  { code: 'TH', name: 'Thailand', region: 'Asia Pacific', currency: 'THB', currencySymbol: '฿', exchangeRate: 35.5, marketing: 0.0732, utility: 0.0113, authentication: 0.0113, service: 0 }, // Rest of Asia Pacific
  { code: 'VN', name: 'Vietnam', region: 'Asia Pacific', currency: 'VND', currencySymbol: '₫', exchangeRate: 24300, marketing: 0.0732, utility: 0.0113, authentication: 0.0113, service: 0 }, // Rest of Asia Pacific

  // ── Europe ──
  { code: 'AT', name: 'Austria', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.0592, utility: 0.0171, authentication: 0.0171, service: 0 }, // Rest of Western Europe
  { code: 'DK', name: 'Denmark', region: 'Europe', currency: 'DKK', currencySymbol: 'kr', exchangeRate: 6.9, marketing: 0.0592, utility: 0.0171, authentication: 0.0171, service: 0 }, // Rest of Western Europe
  { code: 'FI', name: 'Finland', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.0592, utility: 0.0171, authentication: 0.0171, service: 0 }, // Rest of Western Europe
  { code: 'FR', name: 'France', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.0859, utility: 0.03, authentication: 0.03, service: 0 },
  { code: 'DE', name: 'Germany', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.1365, utility: 0.055, authentication: 0.055, service: 0 },
  { code: 'IT', name: 'Italy', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.0691, utility: 0.03, authentication: 0.03, service: 0 },
  { code: 'NL', name: 'Netherlands', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.1597, utility: 0.05, authentication: 0.05, service: 0 },
  { code: 'NO', name: 'Norway', region: 'Europe', currency: 'NOK', currencySymbol: 'kr', exchangeRate: 10.7, marketing: 0.0592, utility: 0.0171, authentication: 0.0171, service: 0 }, // Rest of Western Europe
  { code: 'PL', name: 'Poland', region: 'Europe', currency: 'PLN', currencySymbol: 'zł', exchangeRate: 4.05, marketing: 0.086, utility: 0.0212, authentication: 0.0212, service: 0 }, // Rest of Central & Eastern Europe
  { code: 'PT', name: 'Portugal', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.0592, utility: 0.0171, authentication: 0.0171, service: 0 }, // Rest of Western Europe
  { code: 'RU', name: 'Russia', region: 'Europe', currency: 'RUB', currencySymbol: '₽', exchangeRate: 90, marketing: 0.0802, utility: 0.04, authentication: 0.04, service: 0 },
  { code: 'ES', name: 'Spain', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.0615, utility: 0.02, authentication: 0.02, service: 0 },
  { code: 'SE', name: 'Sweden', region: 'Europe', currency: 'SEK', currencySymbol: 'kr', exchangeRate: 10.5, marketing: 0.0592, utility: 0.0171, authentication: 0.0171, service: 0 }, // Rest of Western Europe
  { code: 'CH', name: 'Switzerland', region: 'Europe', currency: 'CHF', currencySymbol: 'CHF', exchangeRate: 0.88, marketing: 0.0592, utility: 0.0171, authentication: 0.0171, service: 0 }, // Rest of Western Europe
  { code: 'TR', name: 'Turkey', region: 'Europe', currency: 'TRY', currencySymbol: '₺', exchangeRate: 27.2, marketing: 0.0109, utility: 0.0053, authentication: 0.0053, service: 0 },
  { code: 'GB', name: 'United Kingdom', region: 'Europe', currency: 'GBP', currencySymbol: '£', exchangeRate: 0.79, marketing: 0.0529, utility: 0.022, authentication: 0.022, service: 0 },

  // ── Latin America ──
  { code: 'AR', name: 'Argentina', region: 'Latin America', currency: 'ARS', currencySymbol: 'AR$', exchangeRate: 350, marketing: 0.0618, utility: 0.026, authentication: 0.026, service: 0 },
  { code: 'BR', name: 'Brazil', region: 'Latin America', currency: 'BRL', currencySymbol: 'R$', exchangeRate: 4.97, marketing: 0.0625, utility: 0.0068, authentication: 0.0068, service: 0 },
  { code: 'CL', name: 'Chile', region: 'Latin America', currency: 'CLP', currencySymbol: 'CL$', exchangeRate: 880, marketing: 0.0889, utility: 0.02, authentication: 0.02, service: 0 },
  { code: 'CO', name: 'Colombia', region: 'Latin America', currency: 'COP', currencySymbol: 'COL$', exchangeRate: 3950, marketing: 0.0125, utility: 0.0008, authentication: 0.0008, service: 0 },
  { code: 'MX', name: 'Mexico', region: 'Latin America', currency: 'MXN', currencySymbol: 'MX$', exchangeRate: 17.15, marketing: 0.0305, utility: 0.0085, authentication: 0.0085, service: 0 },
  { code: 'PE', name: 'Peru', region: 'Latin America', currency: 'PEN', currencySymbol: 'S/', exchangeRate: 3.72, marketing: 0.0703, utility: 0.02, authentication: 0.02, service: 0 },

  // ── Middle East & Africa ──
  { code: 'EG', name: 'Egypt', region: 'Middle East & Africa', currency: 'EGP', currencySymbol: 'E£', exchangeRate: 30.9, marketing: 0.0644, utility: 0.0036, authentication: 0.0036, service: 0 },
  { code: 'GH', name: 'Ghana', region: 'Middle East & Africa', currency: 'GHS', currencySymbol: 'GH₵', exchangeRate: 12.5, marketing: 0.0225, utility: 0.004, authentication: 0.004, service: 0 }, // Rest of Africa
  { code: 'IL', name: 'Israel', region: 'Middle East & Africa', currency: 'ILS', currencySymbol: '₪', exchangeRate: 3.62, marketing: 0.0353, utility: 0.0053, authentication: 0.0053, service: 0 },
  { code: 'KE', name: 'Kenya', region: 'Middle East & Africa', currency: 'KES', currencySymbol: 'KSh', exchangeRate: 155, marketing: 0.0225, utility: 0.004, authentication: 0.004, service: 0 }, // Rest of Africa
  { code: 'NG', name: 'Nigeria', region: 'Middle East & Africa', currency: 'NGN', currencySymbol: '₦', exchangeRate: 770, marketing: 0.0516, utility: 0.0067, authentication: 0.0067, service: 0 },
  { code: 'SA', name: 'Saudi Arabia', region: 'Middle East & Africa', currency: 'SAR', currencySymbol: 'ر.س', exchangeRate: 3.75, marketing: 0.0455, utility: 0.0107, authentication: 0.0107, service: 0 },
  { code: 'ZA', name: 'South Africa', region: 'Middle East & Africa', currency: 'ZAR', currencySymbol: 'R', exchangeRate: 18.5, marketing: 0.0379, utility: 0.0076, authentication: 0.0076, service: 0 },
  { code: 'TZ', name: 'Tanzania', region: 'Middle East & Africa', currency: 'TZS', currencySymbol: 'TSh', exchangeRate: 2500, marketing: 0.0225, utility: 0.004, authentication: 0.004, service: 0 }, // Rest of Africa
  { code: 'AE', name: 'UAE', region: 'Middle East & Africa', currency: 'AED', currencySymbol: 'د.إ', exchangeRate: 3.67, marketing: 0.0499, utility: 0.0157, authentication: 0.0157, service: 0 },
  { code: 'UG', name: 'Uganda', region: 'Middle East & Africa', currency: 'UGX', currencySymbol: 'USh', exchangeRate: 3750, marketing: 0.0225, utility: 0.004, authentication: 0.004, service: 0 }, // Rest of Africa

  // ── North America ──
  { code: 'CA', name: 'Canada', region: 'North America', currency: 'CAD', currencySymbol: 'CA$', exchangeRate: 1.36, marketing: 0.025, utility: 0.0034, authentication: 0.0034, service: 0 },
  { code: 'US', name: 'United States', region: 'North America', currency: 'USD', currencySymbol: '$', exchangeRate: 1, marketing: 0.025, utility: 0.0034, authentication: 0.0034, service: 0 },
];

// ────── Industry Benchmarks (15 industries) ──────

export const industries: IndustryBenchmark[] = [
  { id: 'ecommerce', name: 'E-Commerce & Retail', icon: '🛒', openRate: 0.95, clickRate: 0.35, conversionRate: 0.045, avgOrderValue: 65, replyRate: 0.28, conversionWindow: 'immediate' },
  { id: 'travel', name: 'Travel & Hospitality', icon: '✈️', openRate: 0.93, clickRate: 0.30, conversionRate: 0.035, avgOrderValue: 350, replyRate: 0.22, conversionWindow: 'considered' },
  { id: 'finance', name: 'Banking & Finance', icon: '🏦', openRate: 0.97, clickRate: 0.25, conversionRate: 0.020, avgOrderValue: 500, replyRate: 0.18, conversionWindow: 'considered' },
  { id: 'healthcare', name: 'Healthcare', icon: '🏥', openRate: 0.96, clickRate: 0.28, conversionRate: 0.065, avgOrderValue: 120, replyRate: 0.35, conversionWindow: 'fast' },
  { id: 'food', name: 'Food & Beverage', icon: '🍔', openRate: 0.94, clickRate: 0.38, conversionRate: 0.055, avgOrderValue: 32, replyRate: 0.32, conversionWindow: 'immediate' },
  { id: 'automotive', name: 'Automotive', icon: '🚗', openRate: 0.91, clickRate: 0.22, conversionRate: 0.012, avgOrderValue: 1200, replyRate: 0.15, conversionWindow: 'considered' },
  { id: 'realestate', name: 'Real Estate', icon: '🏠', openRate: 0.92, clickRate: 0.24, conversionRate: 0.015, avgOrderValue: 2500, replyRate: 0.20, conversionWindow: 'considered' },
  { id: 'education', name: 'Education', icon: '🎓', openRate: 0.95, clickRate: 0.32, conversionRate: 0.040, avgOrderValue: 200, replyRate: 0.30, conversionWindow: 'fast' },
  { id: 'telecom', name: 'Telecom', icon: '📡', openRate: 0.93, clickRate: 0.20, conversionRate: 0.025, avgOrderValue: 45, replyRate: 0.15, conversionWindow: 'fast' },
  { id: 'insurance', name: 'Insurance', icon: '🛡️', openRate: 0.94, clickRate: 0.18, conversionRate: 0.010, avgOrderValue: 800, replyRate: 0.12, conversionWindow: 'considered' },
  { id: 'government', name: 'Government', icon: '🏛️', openRate: 0.96, clickRate: 0.22, conversionRate: 0.055, avgOrderValue: 0, replyRate: 0.25, conversionWindow: 'considered' },
  { id: 'lending', name: 'Lending & Fintech', icon: '💳', openRate: 0.95, clickRate: 0.28, conversionRate: 0.018, avgOrderValue: 600, replyRate: 0.20, conversionWindow: 'fast' },
  { id: 'media', name: 'Media & Entertainment', icon: '🎬', openRate: 0.92, clickRate: 0.32, conversionRate: 0.030, avgOrderValue: 15, replyRate: 0.25, conversionWindow: 'immediate' },
  { id: 'logistics', name: 'Logistics & Delivery', icon: '📦', openRate: 0.97, clickRate: 0.20, conversionRate: 0.070, avgOrderValue: 55, replyRate: 0.18, conversionWindow: 'fast' },
  { id: 'beauty', name: 'Beauty & Wellness', icon: '💄', openRate: 0.94, clickRate: 0.36, conversionRate: 0.050, avgOrderValue: 48, replyRate: 0.30, conversionWindow: 'immediate' },
];

// ────── Region Channel Benchmarks (5 regions) ──────

export const regionBenchmarks: RegionBenchmarks[] = [
  {
    region: 'North America',
    channels: [
      { channel: 'whatsapp', label: 'WhatsApp', color: '#25D366', openRate: 0.95, clickRate: 0.30, conversionRate: 0.038, costPerMessage: 0.025, deliverabilityRate: 0.98 },
      { channel: 'sms', label: 'SMS', color: '#6366f1', openRate: 0.90, clickRate: 0.12, conversionRate: 0.015, costPerMessage: 0.03, deliverabilityRate: 0.95 },
      { channel: 'email', label: 'Email', color: '#f59e0b', openRate: 0.22, clickRate: 0.035, conversionRate: 0.012, costPerMessage: 0.003, deliverabilityRate: 0.85 },
      { channel: 'inapp', label: 'In-App Push', color: '#ec4899', openRate: 0.45, clickRate: 0.08, conversionRate: 0.020, costPerMessage: 0.005, deliverabilityRate: 0.70 },
    ],
  },
  {
    region: 'Europe',
    channels: [
      { channel: 'whatsapp', label: 'WhatsApp', color: '#25D366', openRate: 0.96, clickRate: 0.32, conversionRate: 0.042, costPerMessage: 0.07, deliverabilityRate: 0.98 },
      { channel: 'sms', label: 'SMS', color: '#6366f1', openRate: 0.88, clickRate: 0.10, conversionRate: 0.013, costPerMessage: 0.06, deliverabilityRate: 0.93 },
      { channel: 'email', label: 'Email', color: '#f59e0b', openRate: 0.24, clickRate: 0.04, conversionRate: 0.014, costPerMessage: 0.003, deliverabilityRate: 0.82 },
      { channel: 'inapp', label: 'In-App Push', color: '#ec4899', openRate: 0.40, clickRate: 0.07, conversionRate: 0.018, costPerMessage: 0.005, deliverabilityRate: 0.68 },
    ],
  },
  {
    region: 'Latin America',
    channels: [
      { channel: 'whatsapp', label: 'WhatsApp', color: '#25D366', openRate: 0.97, clickRate: 0.36, conversionRate: 0.048, costPerMessage: 0.05, deliverabilityRate: 0.99 },
      { channel: 'sms', label: 'SMS', color: '#6366f1', openRate: 0.85, clickRate: 0.08, conversionRate: 0.010, costPerMessage: 0.02, deliverabilityRate: 0.88 },
      { channel: 'email', label: 'Email', color: '#f59e0b', openRate: 0.18, clickRate: 0.03, conversionRate: 0.008, costPerMessage: 0.003, deliverabilityRate: 0.78 },
      { channel: 'inapp', label: 'In-App Push', color: '#ec4899', openRate: 0.38, clickRate: 0.06, conversionRate: 0.015, costPerMessage: 0.005, deliverabilityRate: 0.65 },
    ],
  },
  {
    region: 'Asia Pacific',
    channels: [
      { channel: 'whatsapp', label: 'WhatsApp', color: '#25D366', openRate: 0.96, clickRate: 0.34, conversionRate: 0.044, costPerMessage: 0.035, deliverabilityRate: 0.98 },
      { channel: 'sms', label: 'SMS', color: '#6366f1', openRate: 0.87, clickRate: 0.09, conversionRate: 0.012, costPerMessage: 0.015, deliverabilityRate: 0.90 },
      { channel: 'email', label: 'Email', color: '#f59e0b', openRate: 0.20, clickRate: 0.032, conversionRate: 0.010, costPerMessage: 0.002, deliverabilityRate: 0.80 },
      { channel: 'inapp', label: 'In-App Push', color: '#ec4899', openRate: 0.42, clickRate: 0.075, conversionRate: 0.019, costPerMessage: 0.004, deliverabilityRate: 0.72 },
    ],
  },
  {
    region: 'Middle East & Africa',
    channels: [
      { channel: 'whatsapp', label: 'WhatsApp', color: '#25D366', openRate: 0.97, clickRate: 0.35, conversionRate: 0.046, costPerMessage: 0.04, deliverabilityRate: 0.99 },
      { channel: 'sms', label: 'SMS', color: '#6366f1', openRate: 0.86, clickRate: 0.09, conversionRate: 0.011, costPerMessage: 0.025, deliverabilityRate: 0.85 },
      { channel: 'email', label: 'Email', color: '#f59e0b', openRate: 0.16, clickRate: 0.028, conversionRate: 0.008, costPerMessage: 0.002, deliverabilityRate: 0.75 },
      { channel: 'inapp', label: 'In-App Push', color: '#ec4899', openRate: 0.35, clickRate: 0.055, conversionRate: 0.014, costPerMessage: 0.004, deliverabilityRate: 0.60 },
    ],
  },
];

// ────── Pre-built Scenarios (10) ──────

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

// ────── Utility Use Cases (8) ──────

export const utilityUseCases: UtilityUseCase[] = [
  { id: 'order-updates', name: 'Order & Delivery Updates', icon: '📦', description: 'Automated shipping notifications, delivery confirmations, and order status updates', defaultVolume: 50000, costWithout: 0.45, costWith: 0.08, automationRate: 0.92, csatImprovement: 0.15 },
  { id: 'appointment-reminders', name: 'Appointment Reminders', icon: '📅', description: 'Automated appointment confirmations and reminders reducing no-shows', defaultVolume: 20000, costWithout: 0.85, costWith: 0.12, automationRate: 0.88, csatImprovement: 0.20 },
  { id: 'payment-reminders', name: 'Payment & Billing Alerts', icon: '💰', description: 'Invoice notifications, payment reminders, and receipt delivery', defaultVolume: 30000, costWithout: 0.60, costWith: 0.10, automationRate: 0.90, csatImprovement: 0.12 },
  { id: 'customer-support', name: 'Customer Support Automation', icon: '🤖', description: 'FAQ bot, ticket creation, and first-response automation', defaultVolume: 15000, costWithout: 3.50, costWith: 0.40, automationRate: 0.65, csatImprovement: 0.10 },
  { id: 'otp-auth', name: 'OTP & Authentication', icon: '🔐', description: 'Two-factor authentication codes and login verifications', defaultVolume: 100000, costWithout: 0.035, costWith: 0.014, automationRate: 0.99, csatImprovement: 0.05 },
  { id: 'feedback-surveys', name: 'Feedback & Surveys', icon: '⭐', description: 'Post-purchase surveys, NPS collection, and review requests', defaultVolume: 10000, costWithout: 1.20, costWith: 0.15, automationRate: 0.85, csatImprovement: 0.18 },
  { id: 'account-alerts', name: 'Account & Security Alerts', icon: '🔔', description: 'Balance updates, suspicious activity alerts, and account changes', defaultVolume: 40000, costWithout: 0.30, costWith: 0.06, automationRate: 0.95, csatImprovement: 0.08 },
  { id: 'onboarding', name: 'Customer Onboarding', icon: '👋', description: 'Welcome sequences, setup guides, and activation flows', defaultVolume: 5000, costWithout: 4.00, costWith: 0.50, automationRate: 0.70, csatImprovement: 0.25 },
];

// ────── Formatting Utilities ──────

/** Format number with commas */
export function fmt(n: number): string {
  return Math.round(n).toLocaleString('en-US');
}

/** Format money (USD) */
export function fmtMoney(n: number, symbol = '$'): string {
  const sign = n < 0 ? '-' : '';
  const abs = Math.abs(n);
  if (abs >= 1_000_000) return `${sign}${symbol}${(abs / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `${sign}${symbol}${(abs / 1_000).toFixed(1)}K`;
  return `${sign}${symbol}${abs.toFixed(2)}`;
}

/** Format money in local currency */
export function fmtLocal(n: number, country: CountryPricing): string {
  const local = n * country.exchangeRate;
  return fmtMoney(local, country.currencySymbol);
}

/** Format percentage */
export function pct(n: number): string {
  return `${(n * 100).toFixed(1)}%`;
}

/** Format delta (signed percentage) */
export function dm(n: number): string {
  const sign = n >= 0 ? '+' : '';
  return `${sign}${(n * 100).toFixed(1)}%`;
}

/** Format cost per message */
export function fmtCpm(n: number): string {
  return `$${n.toFixed(4)}`;
}

/** Format ROI as a multiplier (e.g., "3.2x") — ROAS = revenue/cost */
export function fmtRoi(roi: number): string {
  if (!isFinite(roi)) return 'N/A';
  const roas = roi + 1; // roi = profit/cost, roas = revenue/cost = roi + 1
  if (roas <= 0) return '0.0x';
  return `${roas.toFixed(1)}x`;
}

/** Format payback period for display */
export function fmtPayback(hours: number, profitable: boolean): string {
  if (!profitable || hours <= 0) return 'N/A';
  if (hours < 1) return '<1h';
  if (hours < 24) return `~${Math.round(hours)}h`;
  const days = Math.ceil(hours / 24);
  if (days === 1) return '~1 day';
  return `~${days} days`;
}

// ────── Payback Analysis ──────

export interface PaybackAnalysis {
  paybackHours: number;
  breakevenMessagesPct: number;
  profitPerBroadcast: number;
  profitWindowHours: number;
  conversionWindowHours: number;
  monthlyProfit: number;
  annualProfit: number;
  revenuePerDollar: number;
  profitable: boolean;
}

/**
 * Calculate payback analysis using broadcast-based decay model.
 * Revenue from a single broadcast accrues over a conversion window
 * (e.g. 3 x 24h buckets), with the decay array controlling how
 * much of total revenue lands in each bucket.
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
  const windowHours = decay.length * 24;

  let paybackHours = 0;
  if (revenuePerBroadcast > 0 && costPerBroadcast > 0) {
    let cumRevenue = 0;
    let found = false;
    for (let bucket = 0; bucket < decay.length; bucket++) {
      const bucketRevenue = revenuePerBroadcast * decay[bucket];
      const bucketStartHour = bucket * 24;
      if (cumRevenue + bucketRevenue >= costPerBroadcast) {
        const remaining = costPerBroadcast - cumRevenue;
        const fractionOfBucket = remaining / bucketRevenue;
        paybackHours = bucketStartHour + fractionOfBucket * 24;
        found = true;
        break;
      }
      cumRevenue += bucketRevenue;
    }
    if (!found) paybackHours = windowHours;
  }

  const profitWindowHours = profitable ? Math.max(windowHours - paybackHours, 0) : 0;
  const breakevenMessagesPct = revenuePerBroadcast > 0
    ? Math.min(costPerBroadcast / revenuePerBroadcast, 1) : 1;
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

// ────── Calculation Engines ──────

/** Basic ROI calculation (single-channel WhatsApp) */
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

  const bDelivered = messagesPerBroadcast * 0.98;
  const bOpened = bDelivered * industry.openRate;
  const bClicked = bOpened * industry.clickRate;
  const bConverted = bClicked * industry.conversionRate;
  const bRevenue = bConverted * avgOrderValue;
  const costPerBroadcast = messagesPerBroadcast * messageCost;
  const revenuePerBroadcast = bRevenue;
  const profitPerBroadcast = revenuePerBroadcast - costPerBroadcast;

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

/** Advanced ROI calculation (multi-channel comparison) */
export function deriveAdv(
  country: CountryPricing,
  industry: IndustryBenchmark,
  channelBenchmarks: ChannelBenchmark[],
  messagesPerBroadcast: number,
  broadcastsPerMonth: number,
  avgOrderValue: number,
): AdvancedResult {
  const monthlyMessages = messagesPerBroadcast * broadcastsPerMonth;
  const channels: AdvancedChannelResult[] = channelBenchmarks.map((ch) => {
    const cost = ch.channel === 'whatsapp' ? country.marketing : ch.costPerMessage;
    const totalCost = monthlyMessages * cost;
    const delivered = monthlyMessages * ch.deliverabilityRate;
    const opened = delivered * ch.openRate;
    const clicked = opened * ch.clickRate;
    const converted = clicked * ch.conversionRate;
    const revenue = converted * avgOrderValue;
    const profit = revenue - totalCost;
    const roi = totalCost > 0 ? profit / totalCost : (revenue > 0 ? Infinity : -1);
    const costPerConversion = converted > 0 ? totalCost / converted : 0;
    const revenuePerMessage = monthlyMessages > 0 ? revenue / monthlyMessages : 0;

    return {
      channel: ch, monthlyMessages, avgOrderValue,
      totalCost, delivered, opened, clicked, converted,
      revenue, roi, profit, costPerConversion, revenuePerMessage,
    };
  });

  const waResult = channels.find((c) => c.channel.channel === 'whatsapp');
  const others = channels.filter((c) => c.channel.channel !== 'whatsapp');
  const bestOther = others.reduce((best, c) => c.roi > best.roi ? c : best, others[0]);
  const roiDelta = waResult && bestOther ? waResult.roi - bestOther.roi : 0;

  return {
    channels,
    bestChannel: waResult && waResult.roi >= (bestOther?.roi ?? 0) ? 'whatsapp' : bestOther?.channel.channel ?? 'whatsapp',
    roiDelta,
  };
}

/** Calculate single utility use case */
export function calcUtilityUseCase(
  useCase: UtilityUseCase,
  volume: number,
  country: CountryPricing,
): UtilityCaseResult {
  const messageCost = volume * country.utility;
  const totalWithout = volume * useCase.costWithout;
  const totalWith = volume * useCase.costWith + messageCost;
  const savings = totalWithout - totalWith;
  const savingsPercent = totalWithout > 0 ? savings / totalWithout : 0;
  const automatedInteractions = Math.round(volume * useCase.automationRate);

  return {
    useCase, volume, messageCost,
    totalWithout, totalWith, savings, savingsPercent,
    automatedInteractions,
  };
}

/** Aggregate utility results */
export function calcUtilityAggregate(
  cases: UtilityCaseResult[],
): UtilityAggregateResult {
  const totalWithout = cases.reduce((s, c) => s + c.totalWithout, 0);
  const totalWith = cases.reduce((s, c) => s + c.totalWith, 0);
  const totalSavings = totalWithout - totalWith;
  const totalSavingsPercent = totalWithout > 0 ? totalSavings / totalWithout : 0;
  const totalMessages = cases.reduce((s, c) => s + c.volume, 0);
  const totalMessageCost = cases.reduce((s, c) => s + c.messageCost, 0);
  const avgAutomationRate = cases.length > 0
    ? cases.reduce((s, c) => s + c.useCase.automationRate, 0) / cases.length
    : 0;
  const avgCsatImprovement = cases.length > 0
    ? cases.reduce((s, c) => s + c.useCase.csatImprovement, 0) / cases.length
    : 0;

  return {
    cases, totalWithout, totalWith, totalSavings, totalSavingsPercent,
    totalMessages, totalMessageCost, avgAutomationRate, avgCsatImprovement,
  };
}

// ────── Key Takeaways (Feature 3) ──────

export interface Takeaway {
  text: string;
  emphasis: string;
  score: number;
}

export function generateTakeaways(
  basic: BasicResult,
  payback: PaybackAnalysis,
  adv?: AdvancedResult | null,
): Takeaway[] {
  const roas = basic.roi + 1; // revenue / cost
  const items: Takeaway[] = [];

  // Skip ROAS takeaway if roi is not finite (e.g. 0 messages)
  if (isFinite(roas) && roas > 3) {
    items.push({
      text: `Every $1 invested returns $${roas.toFixed(2)}`,
      emphasis: `$${roas.toFixed(2)} return per dollar`,
      score: Math.min(roas, 20),
    });
  } else if (isFinite(roas) && roas > 1) {
    items.push({
      text: `Every $1 invested returns $${roas.toFixed(2)}`,
      emphasis: `$${roas.toFixed(2)} return per dollar`,
      score: roas,
    });
  }

  // Payback < 24h
  if (payback.profitable && payback.paybackHours < 24) {
    items.push({
      text: `Investment pays for itself in just ${fmtPayback(payback.paybackHours, true)}`,
      emphasis: fmtPayback(payback.paybackHours, true),
      score: 10 + (24 - payback.paybackHours) / 24 * 5,
    });
  } else if (payback.profitable && payback.paybackHours <= 7 * 24) {
    const paybackDays = Math.ceil(payback.paybackHours / 24);
    items.push({
      text: `Investment pays for itself within ${paybackDays} days`,
      emphasis: `${paybackDays}-day payback`,
      score: 7,
    });
  }

  // Profit margin > 50%
  const margin = basic.revenue > 0 ? basic.profit / basic.revenue : 0;
  if (margin > 0.5) {
    items.push({
      text: `${Math.round(margin * 100)}% profit margin on messaging spend`,
      emphasis: `${Math.round(margin * 100)}% margin`,
      score: 6 + margin * 4,
    });
  }

  // WhatsApp vs next best channel delta (advanced)
  if (adv) {
    const wa = adv.channels.find((c) => c.channel.channel === 'whatsapp');
    const others = adv.channels.filter((c) => c.channel.channel !== 'whatsapp');
    if (wa && others.length > 0) {
      const bestOther = others.reduce((a, b) => (a.roi + 1) > (b.roi + 1) ? a : b);
      const waRoas = wa.roi + 1;
      const otherRoas = bestOther.roi + 1;
      if (isFinite(waRoas) && isFinite(otherRoas) && otherRoas > 0 && waRoas / otherRoas > 1.5) {
        const multiple = (waRoas / otherRoas).toFixed(1);
        items.push({
          text: `WhatsApp delivers ${multiple}x more ROAS than ${bestOther.channel.label}`,
          emphasis: `${multiple}x vs ${bestOther.channel.label}`,
          score: 8,
        });
      }
    }
  }

  // Annual profit — always included
  if (payback.profitable) {
    items.push({
      text: `${fmtMoney(payback.annualProfit)} projected annual profit`,
      emphasis: fmtMoney(payback.annualProfit),
      score: 5,
    });
  }

  // Conversions
  if (basic.converted > 10) {
    items.push({
      text: `${fmt(basic.converted)} additional conversions per month`,
      emphasis: `${fmt(basic.converted)} conversions`,
      score: 4,
    });
  }

  return items.sort((a, b) => b.score - a.score).slice(0, 4);
}

// ────── Breakeven Thresholds (Feature 4) ──────

export interface BreakevenThresholds {
  minConversionRate: number;
  minAOV: number;
  actualConversionRate: number;
  actualAOV: number;
  conversionSafetyMargin: number;
  aovSafetyMargin: number;
  perUnitProfitable: boolean;
}

export function calcBreakevenThresholds(
  country: CountryPricing,
  industry: IndustryBenchmark,
  avgOrderValue: number,
): BreakevenThresholds {
  const costPerMsg = country.marketing;
  const deliverability = 0.98;
  const throughput = deliverability * industry.openRate * industry.clickRate;

  // minConvRate: costPerMsg = throughput * convRate * AOV
  const minConversionRate = throughput * avgOrderValue > 0
    ? costPerMsg / (throughput * avgOrderValue)
    : 1;

  // minAOV: costPerMsg = throughput * convRate * AOV
  const minAOV = throughput * industry.conversionRate > 0
    ? costPerMsg / (throughput * industry.conversionRate)
    : Infinity;

  const conversionSafetyMargin = minConversionRate > 0
    ? industry.conversionRate / minConversionRate
    : 0;

  const aovSafetyMargin = minAOV > 0 && minAOV !== Infinity
    ? avgOrderValue / minAOV
    : 0;

  const perUnitProfitable = deliverability * industry.openRate * industry.clickRate * industry.conversionRate * avgOrderValue > costPerMsg;

  return {
    minConversionRate,
    minAOV,
    actualConversionRate: industry.conversionRate,
    actualAOV: avgOrderValue,
    conversionSafetyMargin,
    aovSafetyMargin,
    perUnitProfitable,
  };
}

// ────── Sensitivity Analysis (Feature 5) ──────

export interface SensitivityResult {
  label: string;
  multiplier: number;
  revenue: number;
  profit: number;
  roi: number;
  paybackHours: number;
  profitable: boolean;
}

export function calcSensitivity(
  country: CountryPricing,
  industry: IndustryBenchmark,
  messagesPerBroadcast: number,
  broadcastsPerMonth: number,
  avgOrderValue: number,
): SensitivityResult[] {
  const scenarios: { label: string; multiplier: number }[] = [
    { label: 'Conservative', multiplier: 0.7 },
    { label: 'Expected', multiplier: 1.0 },
    { label: 'Optimistic', multiplier: 1.2 },
  ];

  return scenarios.map(({ label, multiplier }) => {
    // Use cube root so the combined effect on revenue matches the stated multiplier.
    // Revenue = msgs * deliverability * openRate * clickRate * convRate * AOV
    // Scaling each of the 3 rates by m^(1/3) gives a combined factor of m.
    const perRateMultiplier = multiplier === 1.0 ? 1.0 : Math.pow(multiplier, 1 / 3);
    const adjusted: IndustryBenchmark = {
      ...industry,
      openRate: Math.min(industry.openRate * perRateMultiplier, 1),
      clickRate: Math.min(industry.clickRate * perRateMultiplier, 1),
      conversionRate: Math.min(industry.conversionRate * perRateMultiplier, 1),
    };

    const result = deriveBasic(country, adjusted, messagesPerBroadcast, broadcastsPerMonth, avgOrderValue);
    const pb = calcPayback(result.costPerBroadcast, result.revenuePerBroadcast, result.profitPerBroadcast, broadcastsPerMonth, adjusted.conversionWindow);

    return {
      label,
      multiplier,
      revenue: result.revenue,
      profit: result.profit,
      roi: result.roi,
      paybackHours: pb.paybackHours,
      profitable: pb.profitable,
    };
  });
}

// ────── Goal-Based Calculator (Feature 6) ──────

export interface GoalBasedResult extends BasicResult {
  goalType: 'revenue' | 'conversions';
  goalTarget: number;
  requiredMessages: number;
  requiredInvestment: number;
  feasible: boolean;
  feasibilityNote: string;
  feasibilityLevel: 'green' | 'amber' | 'red';
}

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
    // If revenue per message is zero (e.g. AOV=0), goal is infeasible
    requiredMonthlyMessages = revenuePerMsg > 0 ? Math.ceil(goalTarget / revenuePerMsg) : 0;
  } else {
    const convsPerMsg = throughput * industry.conversionRate;
    requiredMonthlyMessages = convsPerMsg > 0 ? Math.ceil(goalTarget / convsPerMsg) : 0;
  }

  const requiredMessagesPerBroadcast = Math.ceil(requiredMonthlyMessages / broadcastsPerMonth);
  const requiredInvestment = requiredMonthlyMessages * country.marketing;

  let feasibilityLevel: 'green' | 'amber' | 'red';
  let feasibilityNote: string;

  // Handle infeasible case: revenue goal with zero AOV, or zero throughput
  const isInfeasible = (goalType === 'revenue' && avgOrderValue <= 0) ||
    throughput * industry.conversionRate <= 0 ||
    (requiredMonthlyMessages === 0 && goalTarget > 0);

  if (isInfeasible) {
    feasibilityLevel = 'red';
    feasibilityNote = goalType === 'revenue' && avgOrderValue <= 0
      ? 'Revenue goals require a positive Average Order Value. This industry has no direct transaction value.'
      : 'This goal cannot be achieved with the current benchmarks.';
    requiredMonthlyMessages = 0;
  } else if (requiredMonthlyMessages <= 100000) {
    feasibilityLevel = 'green';
    feasibilityNote = `Your goal requires ${fmt(requiredMonthlyMessages)} messages — well within typical campaign scale.`;
  } else if (requiredMonthlyMessages <= 500000) {
    feasibilityLevel = 'amber';
    feasibilityNote = `Your goal requires ${fmt(requiredMonthlyMessages)} messages — this is a large campaign, consider phasing.`;
  } else {
    feasibilityLevel = 'red';
    feasibilityNote = `Your goal requires ${fmt(requiredMonthlyMessages)} messages — consider adjusting your target or phasing over multiple months.`;
  }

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

// ────── Feature 1: Benchmark Confidence Ranges ──────

export interface BenchmarkRange { low: number; mid: number; high: number; }

export function benchmarkRange(value: number, spread = 0.3, cap = 1.0): BenchmarkRange {
  return { low: Math.max(0, value * (1 - spread)), mid: value, high: Math.min(cap, value * (1 + spread)) };
}

export function fmtRange(range: BenchmarkRange): string {
  return `${pct(range.mid)} (${pct(range.low)} – ${pct(range.high)})`;
}

// ────── Feature 2: Industry Case Study Callouts ──────

export interface CaseStudy {
  company: string;
  metric: string;
  result: string;
  source: string;
  verified: boolean;
}

export const industryCaseStudies: Record<string, CaseStudy[]> = {
  ecommerce: [
    { company: 'Modanisa', metric: 'Conversion Rate', result: '53% conversion rate on WhatsApp campaigns', source: 'https://business.whatsapp.com/resources/success-stories/modanisa', verified: true },
    { company: 'Omay Foods', metric: 'Revenue Growth', result: '5x return on WhatsApp marketing spend', source: 'https://business.whatsapp.com/resources/success-stories/omay-foods', verified: true },
    { company: 'A leading D2C brand', metric: 'Click-Through Rate', result: '35% CTR on promotional WhatsApp messages', source: 'Industry estimate', verified: false },
  ],
  travel: [
    { company: 'Ferryscanner', metric: 'Customer Engagement', result: '97% open rate on booking confirmations via WhatsApp', source: 'https://business.whatsapp.com/resources/success-stories/ferryscanner', verified: true },
    { company: 'KLM Royal Dutch Airlines', metric: 'Customer Service', result: '40% reduction in call center volume after WhatsApp adoption', source: 'https://business.whatsapp.com/resources/success-stories/klm', verified: true },
    { company: 'A premium travel agency', metric: 'Booking Rate', result: '28% of WhatsApp inquiries converted to bookings', source: 'Industry estimate', verified: false },
  ],
  finance: [
    { company: 'Banco Azteca', metric: 'Customer Acquisition', result: '30% increase in new account sign-ups via WhatsApp', source: 'https://business.whatsapp.com/resources/success-stories/banco-azteca', verified: true },
    { company: 'HDFC Bank', metric: 'Service Resolution', result: '85% of queries resolved on first WhatsApp contact', source: 'https://business.whatsapp.com/resources/success-stories/hdfc-bank', verified: true },
    { company: 'A regional bank', metric: 'Cross-Sell Rate', result: '12% cross-sell conversion from WhatsApp campaigns', source: 'Industry estimate', verified: false },
  ],
  healthcare: [
    { company: 'A healthcare network', metric: 'Appointment Attendance', result: '35% reduction in no-show rates with WhatsApp reminders', source: 'Industry estimate', verified: false },
    { company: 'A telehealth platform', metric: 'Patient Engagement', result: '92% of patients preferred WhatsApp for follow-ups', source: 'Industry estimate', verified: false },
    { company: 'A pharmacy chain', metric: 'Prescription Refills', result: '45% increase in on-time prescription refills', source: 'Industry estimate', verified: false },
  ],
  food: [
    { company: "Hellmann's Brazil", metric: 'Customer Engagement', result: '4x higher engagement vs traditional digital ads', source: 'https://business.whatsapp.com/resources/success-stories/hellmanns', verified: true },
    { company: 'A restaurant chain', metric: 'Order Frequency', result: '22% increase in repeat orders via WhatsApp promotions', source: 'Industry estimate', verified: false },
    { company: 'A food delivery service', metric: 'Customer Retention', result: '18% improvement in 30-day customer retention', source: 'Industry estimate', verified: false },
  ],
  automotive: [
    { company: 'Renault India', metric: 'Lead Generation', result: '80% of WhatsApp leads visited a showroom', source: 'https://business.whatsapp.com/resources/success-stories/renault', verified: true },
    { company: 'A luxury auto brand', metric: 'Test Drive Bookings', result: '3x increase in test drive bookings via WhatsApp', source: 'Industry estimate', verified: false },
    { company: 'An auto parts retailer', metric: 'Service Bookings', result: '40% of service appointments booked through WhatsApp', source: 'Industry estimate', verified: false },
  ],
  realestate: [
    { company: 'A property developer', metric: 'Lead Response Time', result: 'Average response time reduced from 24h to 3 minutes', source: 'Industry estimate', verified: false },
    { company: 'A real estate marketplace', metric: 'Viewing Bookings', result: '55% of WhatsApp inquiries led to property viewings', source: 'Industry estimate', verified: false },
    { company: 'A luxury real estate agency', metric: 'Deal Closure', result: '20% higher close rate on leads engaged via WhatsApp', source: 'Industry estimate', verified: false },
  ],
  education: [
    { company: 'An ed-tech platform', metric: 'Enrollment Rate', result: '32% of WhatsApp-engaged prospects enrolled in courses', source: 'Industry estimate', verified: false },
    { company: 'A university', metric: 'Application Completion', result: '60% improvement in application completion rates', source: 'Industry estimate', verified: false },
    { company: 'A tutoring service', metric: 'Student Retention', result: '25% reduction in student churn with WhatsApp engagement', source: 'Industry estimate', verified: false },
  ],
  telecom: [
    { company: 'Vodafone', metric: 'Customer Service', result: '50% reduction in call center costs after WhatsApp rollout', source: 'https://business.whatsapp.com/resources/success-stories/vodafone', verified: true },
    { company: 'A mobile operator', metric: 'Plan Upgrades', result: '15% conversion rate on plan upgrade offers via WhatsApp', source: 'Industry estimate', verified: false },
    { company: 'A broadband provider', metric: 'Support Tickets', result: '40% of support tickets resolved via WhatsApp bot', source: 'Industry estimate', verified: false },
  ],
  insurance: [
    { company: 'An insurance provider', metric: 'Policy Renewals', result: '28% increase in on-time policy renewals', source: 'Industry estimate', verified: false },
    { company: 'A health insurer', metric: 'Claims Processing', result: '60% faster claims processing with WhatsApp document submission', source: 'Industry estimate', verified: false },
    { company: 'An auto insurer', metric: 'Quote Conversion', result: '18% of WhatsApp quote requests converted to policies', source: 'Industry estimate', verified: false },
  ],
  government: [
    { company: 'MyGov India', metric: 'Citizen Engagement', result: 'Over 70 million users engaged via WhatsApp chatbot', source: 'https://business.whatsapp.com/resources/success-stories/mygov-india', verified: true },
    { company: 'A municipal government', metric: 'Service Requests', result: '45% of citizen service requests handled via WhatsApp', source: 'Industry estimate', verified: false },
    { company: 'A public health agency', metric: 'Information Delivery', result: '95% read rate on public health WhatsApp alerts', source: 'Industry estimate', verified: false },
  ],
  lending: [
    { company: 'A fintech lender', metric: 'Loan Applications', result: '3x more loan applications initiated via WhatsApp vs web', source: 'Industry estimate', verified: false },
    { company: 'A microfinance institution', metric: 'Repayment Rates', result: '20% improvement in on-time loan repayments', source: 'Industry estimate', verified: false },
    { company: 'A buy-now-pay-later service', metric: 'User Activation', result: '42% of new users activated through WhatsApp onboarding', source: 'Industry estimate', verified: false },
  ],
  media: [
    { company: 'A streaming service', metric: 'Subscriber Retention', result: '15% reduction in churn with WhatsApp re-engagement', source: 'Industry estimate', verified: false },
    { company: 'A news publisher', metric: 'Content Engagement', result: '65% open rate on WhatsApp newsletter digests', source: 'Industry estimate', verified: false },
    { company: 'A gaming company', metric: 'In-App Purchases', result: '22% increase in in-app purchases from WhatsApp promotions', source: 'Industry estimate', verified: false },
  ],
  logistics: [
    { company: 'A logistics provider', metric: 'Delivery Success', result: '30% reduction in failed deliveries with WhatsApp coordination', source: 'Industry estimate', verified: false },
    { company: 'An e-commerce fulfillment service', metric: 'Customer Satisfaction', result: '40% fewer "where is my order" support calls', source: 'Industry estimate', verified: false },
    { company: 'A courier service', metric: 'Delivery Confirmation', result: '92% of recipients confirmed delivery via WhatsApp', source: 'Industry estimate', verified: false },
  ],
  beauty: [
    { company: 'A beauty brand', metric: 'Repurchase Rate', result: '35% repurchase rate from WhatsApp post-purchase flows', source: 'Industry estimate', verified: false },
    { company: 'A wellness spa chain', metric: 'Appointment Bookings', result: '50% of bookings made through WhatsApp conversations', source: 'Industry estimate', verified: false },
    { company: 'A cosmetics D2C brand', metric: 'Campaign ROI', result: '8x ROAS on WhatsApp promotional campaigns', source: 'Industry estimate', verified: false },
  ],
};

// ────── Feature 3: Implementation Cost Acknowledgment ──────

export interface ImplementationCosts {
  monthlyBspFee: number;
  setupCost: number;
  monthlyPlatformFee: number;
}

export const defaultImplementationCosts: ImplementationCosts = { monthlyBspFee: 0, setupCost: 0, monthlyPlatformFee: 0 };

export function applyImplementationCosts(
  result: BasicResult,
  costs: ImplementationCosts,
): BasicResult & { implCosts: ImplementationCosts; monthlyImplCost: number } {
  const monthlyImplCost = costs.monthlyBspFee + costs.monthlyPlatformFee + (costs.setupCost / 12);
  const totalCost = result.totalCost + monthlyImplCost;
  const profit = result.revenue - totalCost;
  const roi = totalCost > 0 ? (profit / totalCost) : (result.revenue > 0 ? Infinity : -1);
  return {
    ...result,
    totalCost,
    profit,
    roi,
    costPerConversion: result.converted > 0 ? totalCost / result.converted : 0,
    revenuePerMessage: result.monthlyMessages > 0 ? result.revenue / result.monthlyMessages : 0,
    implCosts: costs,
    monthlyImplCost,
  };
}

// ────── Feature 4: "Current State" Baseline Input ──────

export interface CurrentStateInput {
  channel: 'sms' | 'email' | 'other';
  monthlySpend: number;
  monthlyVolume: number;
  conversionRate: number;
  openRate: number;
  clickRate: number;
  avgOrderValue: number;
  useDefaults: boolean;
}

export interface DeltaResult {
  currentChannel: string;
  currentSpend: number; currentRevenue: number; currentConversions: number; currentRoi: number;
  whatsappSpend: number; whatsappRevenue: number; whatsappConversions: number; whatsappRoi: number;
  spendDelta: number; revenueDelta: number; revenueDeltaPercent: number;
  conversionsDelta: number; conversionsDeltaPercent: number; roiDelta: number; profitDelta: number;
}

export function calcDelta(current: CurrentStateInput, waResult: BasicResult): DeltaResult {
  const currentDelivered = current.monthlyVolume * 0.90; // approximate deliverability for non-WA
  const currentOpened = currentDelivered * current.openRate;
  const currentClicked = currentOpened * current.clickRate;
  const currentConversions = currentClicked * current.conversionRate;
  const currentRevenue = currentConversions * current.avgOrderValue;
  const currentProfit = currentRevenue - current.monthlySpend;
  const currentRoi = current.monthlySpend > 0 ? currentProfit / current.monthlySpend : 0;

  const spendDelta = waResult.totalCost - current.monthlySpend;
  const revenueDelta = waResult.revenue - currentRevenue;
  const revenueDeltaPercent = currentRevenue > 0 ? revenueDelta / currentRevenue : 0;
  const conversionsDelta = waResult.converted - currentConversions;
  const conversionsDeltaPercent = currentConversions > 0 ? conversionsDelta / currentConversions : 0;
  const roiDelta = waResult.roi - currentRoi;
  const profitDelta = waResult.profit - currentProfit;

  return {
    currentChannel: current.channel === 'sms' ? 'SMS' : current.channel === 'email' ? 'Email' : 'Other',
    currentSpend: current.monthlySpend,
    currentRevenue,
    currentConversions,
    currentRoi,
    whatsappSpend: waResult.totalCost,
    whatsappRevenue: waResult.revenue,
    whatsappConversions: waResult.converted,
    whatsappRoi: waResult.roi,
    spendDelta,
    revenueDelta,
    revenueDeltaPercent,
    conversionsDelta,
    conversionsDeltaPercent,
    roiDelta,
    profitDelta,
  };
}

export function getChannelDefaults(channel: 'sms' | 'email' | 'other', region: string): { openRate: number; clickRate: number; conversionRate: number } {
  const rb = regionBenchmarks.find((r) => r.region === region);
  const channels = rb ? rb.channels : regionBenchmarks[0].channels;
  const channelKey = channel === 'other' ? 'inapp' : channel;
  const ch = channels.find((c) => c.channel === channelKey);
  if (ch) return { openRate: ch.openRate, clickRate: ch.clickRate, conversionRate: ch.conversionRate };
  return { openRate: 0.2, clickRate: 0.03, conversionRate: 0.01 };
}

// ────── Feature 5: 12-Month Projection ──────

export interface MonthlyProjection {
  month: number; label: string;
  monthlyCost: number; monthlyRevenue: number;
  cumulativeCost: number; cumulativeRevenue: number; cumulativeProfit: number;
  roi: number; breakeven: boolean;
}

export interface ProjectionSummary {
  months: MonthlyProjection[];
  breakevenMonth: number;
  totalCost12: number; totalRevenue12: number; totalProfit12: number; annualRoi: number;
}

export function calcMonthlyProjection(
  result: BasicResult,
  implCosts: ImplementationCosts,
  rampUp = false,
): ProjectionSummary {
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const months: MonthlyProjection[] = [];
  let cumulativeCost = 0;
  let cumulativeRevenue = 0;
  let breakevenMonth = 0;

  for (let m = 1; m <= 12; m++) {
    const rampMultiplier = rampUp ? (m === 1 ? 0.6 : m === 2 ? 0.8 : 1.0) : 1.0;
    const monthlyMsgCost = result.totalCost * rampMultiplier;
    const monthlyImplCost = implCosts.monthlyBspFee + implCosts.monthlyPlatformFee + (m === 1 ? implCosts.setupCost : 0);
    const monthlyCost = monthlyMsgCost + monthlyImplCost;
    const monthlyRevenue = result.revenue * rampMultiplier;

    cumulativeCost += monthlyCost;
    cumulativeRevenue += monthlyRevenue;
    const cumulativeProfit = cumulativeRevenue - cumulativeCost;
    const roi = cumulativeCost > 0 ? cumulativeProfit / cumulativeCost : 0;
    const breakeven = cumulativeProfit >= 0;

    if (breakeven && breakevenMonth === 0) breakevenMonth = m;

    months.push({
      month: m,
      label: monthNames[m - 1],
      monthlyCost,
      monthlyRevenue,
      cumulativeCost,
      cumulativeRevenue,
      cumulativeProfit,
      roi,
      breakeven,
    });
  }

  const last = months[11];
  return {
    months,
    breakevenMonth,
    totalCost12: last.cumulativeCost,
    totalRevenue12: last.cumulativeRevenue,
    totalProfit12: last.cumulativeProfit,
    annualRoi: last.cumulativeCost > 0 ? last.cumulativeProfit / last.cumulativeCost : 0,
  };
}

// ────── Feature 6: Combined Marketing + Utility ROI ──────

export interface CombinedROIResult {
  marketingInvestment: number; marketingRevenue: number; marketingProfit: number; marketingRoi: number;
  utilityInvestment: number; utilitySavings: number; utilityCostWithout: number;
  totalInvestment: number; totalValue: number; totalRoi: number;
  annualProjectedValue: number; annualProjectedProfit: number;
}

export function calcCombinedROI(
  marketingResult: BasicResult | null,
  utilityResult: UtilityAggregateResult | null,
  implCosts: ImplementationCosts,
): CombinedROIResult | null {
  if (!marketingResult && !utilityResult) return null;

  const marketingInvestment = marketingResult ? marketingResult.totalCost : 0;
  const marketingRevenue = marketingResult ? marketingResult.revenue : 0;
  const marketingProfit = marketingResult ? marketingResult.profit : 0;
  const marketingRoi = marketingInvestment > 0 ? marketingProfit / marketingInvestment : 0;

  const utilityInvestment = utilityResult ? utilityResult.totalWith : 0;
  const utilitySavings = utilityResult ? utilityResult.totalSavings : 0;
  const utilityCostWithout = utilityResult ? utilityResult.totalWithout : 0;

  const monthlyImplCost = implCosts.monthlyBspFee + implCosts.monthlyPlatformFee + (implCosts.setupCost / 12);
  const totalInvestment = marketingInvestment + utilityInvestment + monthlyImplCost;
  const totalValue = marketingRevenue + utilitySavings;
  const totalProfit = totalValue - totalInvestment;
  const totalRoi = totalInvestment > 0 ? totalProfit / totalInvestment : 0;

  return {
    marketingInvestment,
    marketingRevenue,
    marketingProfit,
    marketingRoi,
    utilityInvestment,
    utilitySavings,
    utilityCostWithout,
    totalInvestment,
    totalValue,
    totalRoi,
    annualProjectedValue: totalValue * 12,
    annualProjectedProfit: totalProfit * 12,
  };
}

// ────── Lookup Helpers ──────

export function getCountry(code: string): CountryPricing | undefined {
  return countries.find((c) => c.code === code);
}

export function getIndustry(id: string): IndustryBenchmark | undefined {
  return industries.find((i) => i.id === id);
}

export function getRegionBenchmarks(region: string): RegionBenchmarks | undefined {
  return regionBenchmarks.find((r) => r.region === region);
}

export function getChannelsForCountry(country: CountryPricing): ChannelBenchmark[] {
  const rb = getRegionBenchmarks(country.region);
  return rb ? rb.channels : regionBenchmarks[0].channels;
}

/** Get unique regions from countries */
export function getRegions(): string[] {
  return [...new Set(countries.map((c) => c.region))];
}

/** Get countries for a region */
export function getCountriesByRegion(region: string): CountryPricing[] {
  return countries.filter((c) => c.region === region);
}
