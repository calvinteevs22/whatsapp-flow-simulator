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
}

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
  monthlyMessages: number;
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
  monthlyMessages: number;
  avgOrderValue: number;
  messageCost: number;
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
  { code: 'US', name: 'United States', region: 'North America', currency: 'USD', currencySymbol: '$', exchangeRate: 1, marketing: 0.025, utility: 0.015, authentication: 0.0135, service: 0 },
  { code: 'GB', name: 'United Kingdom', region: 'Europe', currency: 'GBP', currencySymbol: '£', exchangeRate: 0.79, marketing: 0.0529, utility: 0.0233, authentication: 0.0300, service: 0 },
  { code: 'DE', name: 'Germany', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.1131, utility: 0.0800, authentication: 0.0679, service: 0 },
  { code: 'FR', name: 'France', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.1432, utility: 0.0300, authentication: 0.0541, service: 0 },
  { code: 'ES', name: 'Spain', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.0615, utility: 0.0200, authentication: 0.0331, service: 0 },
  { code: 'IT', name: 'Italy', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.0572, utility: 0.0300, authentication: 0.0364, service: 0 },
  { code: 'NL', name: 'Netherlands', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.1530, utility: 0.0300, authentication: 0.0670, service: 0 },
  { code: 'BR', name: 'Brazil', region: 'Latin America', currency: 'BRL', currencySymbol: 'R$', exchangeRate: 4.97, marketing: 0.0625, utility: 0.0080, authentication: 0.0315, service: 0 },
  { code: 'MX', name: 'Mexico', region: 'Latin America', currency: 'MXN', currencySymbol: 'MX$', exchangeRate: 17.15, marketing: 0.0436, utility: 0.0040, authentication: 0.0216, service: 0 },
  { code: 'AR', name: 'Argentina', region: 'Latin America', currency: 'ARS', currencySymbol: 'AR$', exchangeRate: 350, marketing: 0.0618, utility: 0.0072, authentication: 0.0340, service: 0 },
  { code: 'CO', name: 'Colombia', region: 'Latin America', currency: 'COP', currencySymbol: 'COL$', exchangeRate: 3950, marketing: 0.0200, utility: 0.0014, authentication: 0.0098, service: 0 },
  { code: 'CL', name: 'Chile', region: 'Latin America', currency: 'CLP', currencySymbol: 'CL$', exchangeRate: 880, marketing: 0.0889, utility: 0.0058, authentication: 0.0500, service: 0 },
  { code: 'PE', name: 'Peru', region: 'Latin America', currency: 'PEN', currencySymbol: 'S/', exchangeRate: 3.72, marketing: 0.0714, utility: 0.0030, authentication: 0.0354, service: 0 },
  { code: 'IN', name: 'India', region: 'Asia Pacific', currency: 'INR', currencySymbol: '₹', exchangeRate: 83.12, marketing: 0.0107, utility: 0.0042, authentication: 0.0014, service: 0 },
  { code: 'ID', name: 'Indonesia', region: 'Asia Pacific', currency: 'IDR', currencySymbol: 'Rp', exchangeRate: 15650, marketing: 0.0411, utility: 0.0200, authentication: 0.0300, service: 0 },
  { code: 'MY', name: 'Malaysia', region: 'Asia Pacific', currency: 'MYR', currencySymbol: 'RM', exchangeRate: 4.72, marketing: 0.0900, utility: 0.0140, authentication: 0.0180, service: 0 },
  { code: 'PH', name: 'Philippines', region: 'Asia Pacific', currency: 'PHP', currencySymbol: '₱', exchangeRate: 55.9, marketing: 0.0405, utility: 0.0150, authentication: 0.0200, service: 0 },
  { code: 'TH', name: 'Thailand', region: 'Asia Pacific', currency: 'THB', currencySymbol: '฿', exchangeRate: 35.5, marketing: 0.0374, utility: 0.0150, authentication: 0.0200, service: 0 },
  { code: 'VN', name: 'Vietnam', region: 'Asia Pacific', currency: 'VND', currencySymbol: '₫', exchangeRate: 24300, marketing: 0.0410, utility: 0.0150, authentication: 0.0200, service: 0 },
  { code: 'SG', name: 'Singapore', region: 'Asia Pacific', currency: 'SGD', currencySymbol: 'S$', exchangeRate: 1.34, marketing: 0.0450, utility: 0.0250, authentication: 0.0180, service: 0 },
  { code: 'AE', name: 'UAE', region: 'Middle East & Africa', currency: 'AED', currencySymbol: 'د.إ', exchangeRate: 3.67, marketing: 0.0340, utility: 0.0180, authentication: 0.0170, service: 0 },
  { code: 'SA', name: 'Saudi Arabia', region: 'Middle East & Africa', currency: 'SAR', currencySymbol: 'ر.س', exchangeRate: 3.75, marketing: 0.0383, utility: 0.0127, authentication: 0.0200, service: 0 },
  { code: 'ZA', name: 'South Africa', region: 'Middle East & Africa', currency: 'ZAR', currencySymbol: 'R', exchangeRate: 18.5, marketing: 0.0370, utility: 0.0060, authentication: 0.0170, service: 0 },
  { code: 'NG', name: 'Nigeria', region: 'Middle East & Africa', currency: 'NGN', currencySymbol: '₦', exchangeRate: 770, marketing: 0.0516, utility: 0.0072, authentication: 0.0289, service: 0 },
  { code: 'EG', name: 'Egypt', region: 'Middle East & Africa', currency: 'EGP', currencySymbol: 'E£', exchangeRate: 30.9, marketing: 0.1073, utility: 0.0088, authentication: 0.0601, service: 0 },
  { code: 'KE', name: 'Kenya', region: 'Middle East & Africa', currency: 'KES', currencySymbol: 'KSh', exchangeRate: 155, marketing: 0.0300, utility: 0.0100, authentication: 0.0200, service: 0 },
  { code: 'IL', name: 'Israel', region: 'Middle East & Africa', currency: 'ILS', currencySymbol: '₪', exchangeRate: 3.62, marketing: 0.0372, utility: 0.0088, authentication: 0.0140, service: 0 },
  { code: 'TR', name: 'Turkey', region: 'Europe', currency: 'TRY', currencySymbol: '₺', exchangeRate: 27.2, marketing: 0.0104, utility: 0.0024, authentication: 0.0068, service: 0 },
  { code: 'PL', name: 'Poland', region: 'Europe', currency: 'PLN', currencySymbol: 'zł', exchangeRate: 4.05, marketing: 0.0540, utility: 0.0300, authentication: 0.0320, service: 0 },
  { code: 'RU', name: 'Russia', region: 'Europe', currency: 'RUB', currencySymbol: '₽', exchangeRate: 90, marketing: 0.0802, utility: 0.0477, authentication: 0.0477, service: 0 },
  { code: 'JP', name: 'Japan', region: 'Asia Pacific', currency: 'JPY', currencySymbol: '¥', exchangeRate: 149, marketing: 0.0892, utility: 0.0300, authentication: 0.0450, service: 0 },
  { code: 'KR', name: 'South Korea', region: 'Asia Pacific', currency: 'KRW', currencySymbol: '₩', exchangeRate: 1310, marketing: 0.0824, utility: 0.0200, authentication: 0.0300, service: 0 },
  { code: 'AU', name: 'Australia', region: 'Asia Pacific', currency: 'AUD', currencySymbol: 'A$', exchangeRate: 1.53, marketing: 0.0920, utility: 0.0200, authentication: 0.0220, service: 0 },
  { code: 'CA', name: 'Canada', region: 'North America', currency: 'CAD', currencySymbol: 'CA$', exchangeRate: 1.36, marketing: 0.025, utility: 0.015, authentication: 0.0135, service: 0 },
  { code: 'PK', name: 'Pakistan', region: 'Asia Pacific', currency: 'PKR', currencySymbol: 'Rs', exchangeRate: 280, marketing: 0.0210, utility: 0.0057, authentication: 0.0120, service: 0 },
  { code: 'BD', name: 'Bangladesh', region: 'Asia Pacific', currency: 'BDT', currencySymbol: '৳', exchangeRate: 110, marketing: 0.0180, utility: 0.0050, authentication: 0.0100, service: 0 },
  { code: 'LK', name: 'Sri Lanka', region: 'Asia Pacific', currency: 'LKR', currencySymbol: 'Rs', exchangeRate: 325, marketing: 0.0350, utility: 0.0100, authentication: 0.0150, service: 0 },
  { code: 'GH', name: 'Ghana', region: 'Middle East & Africa', currency: 'GHS', currencySymbol: 'GH₵', exchangeRate: 12.5, marketing: 0.0300, utility: 0.0100, authentication: 0.0200, service: 0 },
  { code: 'TZ', name: 'Tanzania', region: 'Middle East & Africa', currency: 'TZS', currencySymbol: 'TSh', exchangeRate: 2500, marketing: 0.0300, utility: 0.0100, authentication: 0.0200, service: 0 },
  { code: 'UG', name: 'Uganda', region: 'Middle East & Africa', currency: 'UGX', currencySymbol: 'USh', exchangeRate: 3750, marketing: 0.0300, utility: 0.0100, authentication: 0.0200, service: 0 },
  { code: 'SE', name: 'Sweden', region: 'Europe', currency: 'SEK', currencySymbol: 'kr', exchangeRate: 10.5, marketing: 0.0780, utility: 0.0300, authentication: 0.0350, service: 0 },
  { code: 'NO', name: 'Norway', region: 'Europe', currency: 'NOK', currencySymbol: 'kr', exchangeRate: 10.7, marketing: 0.0780, utility: 0.0300, authentication: 0.0350, service: 0 },
  { code: 'DK', name: 'Denmark', region: 'Europe', currency: 'DKK', currencySymbol: 'kr', exchangeRate: 6.9, marketing: 0.0780, utility: 0.0300, authentication: 0.0350, service: 0 },
  { code: 'FI', name: 'Finland', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.0780, utility: 0.0300, authentication: 0.0350, service: 0 },
  { code: 'AT', name: 'Austria', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.0780, utility: 0.0300, authentication: 0.0350, service: 0 },
  { code: 'CH', name: 'Switzerland', region: 'Europe', currency: 'CHF', currencySymbol: 'CHF', exchangeRate: 0.88, marketing: 0.0780, utility: 0.0300, authentication: 0.0350, service: 0 },
  { code: 'PT', name: 'Portugal', region: 'Europe', currency: 'EUR', currencySymbol: '€', exchangeRate: 0.92, marketing: 0.0615, utility: 0.0200, authentication: 0.0331, service: 0 },
];

// ────── Industry Benchmarks (15 industries) ──────

export const industries: IndustryBenchmark[] = [
  { id: 'ecommerce', name: 'E-Commerce & Retail', icon: '🛒', openRate: 0.95, clickRate: 0.35, conversionRate: 0.045, avgOrderValue: 65, replyRate: 0.28 },
  { id: 'travel', name: 'Travel & Hospitality', icon: '✈️', openRate: 0.93, clickRate: 0.30, conversionRate: 0.035, avgOrderValue: 350, replyRate: 0.22 },
  { id: 'finance', name: 'Banking & Finance', icon: '🏦', openRate: 0.97, clickRate: 0.25, conversionRate: 0.020, avgOrderValue: 500, replyRate: 0.18 },
  { id: 'healthcare', name: 'Healthcare', icon: '🏥', openRate: 0.96, clickRate: 0.28, conversionRate: 0.065, avgOrderValue: 120, replyRate: 0.35 },
  { id: 'food', name: 'Food & Beverage', icon: '🍔', openRate: 0.94, clickRate: 0.38, conversionRate: 0.055, avgOrderValue: 32, replyRate: 0.32 },
  { id: 'automotive', name: 'Automotive', icon: '🚗', openRate: 0.91, clickRate: 0.22, conversionRate: 0.012, avgOrderValue: 1200, replyRate: 0.15 },
  { id: 'realestate', name: 'Real Estate', icon: '🏠', openRate: 0.92, clickRate: 0.24, conversionRate: 0.015, avgOrderValue: 2500, replyRate: 0.20 },
  { id: 'education', name: 'Education', icon: '🎓', openRate: 0.95, clickRate: 0.32, conversionRate: 0.040, avgOrderValue: 200, replyRate: 0.30 },
  { id: 'telecom', name: 'Telecom', icon: '📡', openRate: 0.93, clickRate: 0.20, conversionRate: 0.025, avgOrderValue: 45, replyRate: 0.15 },
  { id: 'insurance', name: 'Insurance', icon: '🛡️', openRate: 0.94, clickRate: 0.18, conversionRate: 0.010, avgOrderValue: 800, replyRate: 0.12 },
  { id: 'government', name: 'Government', icon: '🏛️', openRate: 0.96, clickRate: 0.22, conversionRate: 0.055, avgOrderValue: 0, replyRate: 0.25 },
  { id: 'lending', name: 'Lending & Fintech', icon: '💳', openRate: 0.95, clickRate: 0.28, conversionRate: 0.018, avgOrderValue: 600, replyRate: 0.20 },
  { id: 'media', name: 'Media & Entertainment', icon: '🎬', openRate: 0.92, clickRate: 0.32, conversionRate: 0.030, avgOrderValue: 15, replyRate: 0.25 },
  { id: 'logistics', name: 'Logistics & Delivery', icon: '📦', openRate: 0.97, clickRate: 0.20, conversionRate: 0.070, avgOrderValue: 55, replyRate: 0.18 },
  { id: 'beauty', name: 'Beauty & Wellness', icon: '💄', openRate: 0.94, clickRate: 0.36, conversionRate: 0.050, avgOrderValue: 48, replyRate: 0.30 },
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
  { id: 's1', name: 'E-Commerce Flash Sale (India)', description: 'High-volume promotional campaign for Diwali sale', country: 'IN', industry: 'ecommerce', monthlyMessages: 100000, avgOrderValue: 25, mode: 'basic' },
  { id: 's2', name: 'Restaurant Chain (Brazil)', description: 'Weekly promotions for a restaurant chain', country: 'BR', industry: 'food', monthlyMessages: 25000, avgOrderValue: 18, mode: 'basic' },
  { id: 's3', name: 'Travel Agency (UAE)', description: 'Holiday package promotions for premium travelers', country: 'AE', industry: 'travel', monthlyMessages: 15000, avgOrderValue: 800, mode: 'basic' },
  { id: 's4', name: 'Fintech Startup (Nigeria)', description: 'Loan product marketing campaign', country: 'NG', industry: 'lending', monthlyMessages: 50000, avgOrderValue: 150, mode: 'basic' },
  { id: 's5', name: 'Healthcare Network (US)', description: 'Appointment reminders and health tips', country: 'US', industry: 'healthcare', monthlyMessages: 30000, avgOrderValue: 120, mode: 'basic' },
  { id: 's6', name: 'Fashion Brand Multi-Channel (UK)', description: 'Compare WhatsApp vs SMS vs Email for fashion launches', country: 'GB', industry: 'ecommerce', monthlyMessages: 50000, avgOrderValue: 85, mode: 'advanced' },
  { id: 's7', name: 'Auto Dealership (Germany)', description: 'Test drive bookings via multi-channel outreach', country: 'DE', industry: 'automotive', monthlyMessages: 10000, avgOrderValue: 1500, mode: 'advanced' },
  { id: 's8', name: 'Ed-Tech Platform (India)', description: 'Course enrollment campaigns across channels', country: 'IN', industry: 'education', monthlyMessages: 75000, avgOrderValue: 50, mode: 'advanced' },
  { id: 's9', name: 'Insurance Cross-Sell (Saudi Arabia)', description: 'Policy renewal + upsell via multi-channel', country: 'SA', industry: 'insurance', monthlyMessages: 20000, avgOrderValue: 600, mode: 'advanced' },
  { id: 's10', name: 'Beauty Brand DTC (Mexico)', description: 'Direct-to-consumer promo for a beauty brand', country: 'MX', industry: 'beauty', monthlyMessages: 40000, avgOrderValue: 35, mode: 'basic' },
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
  if (Math.abs(n) >= 1_000_000) return `${symbol}${(n / 1_000_000).toFixed(1)}M`;
  if (Math.abs(n) >= 1_000) return `${symbol}${(n / 1_000).toFixed(1)}K`;
  return `${symbol}${n.toFixed(2)}`;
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

// ────── Calculation Engines ──────

/** Basic ROI calculation (single-channel WhatsApp) */
export function deriveBasic(
  country: CountryPricing,
  industry: IndustryBenchmark,
  monthlyMessages: number,
  avgOrderValue: number,
): BasicResult {
  const messageCost = country.marketing;
  const totalCost = monthlyMessages * messageCost;
  const delivered = monthlyMessages * 0.98; // 98% deliverability
  const opened = delivered * industry.openRate;
  const clicked = opened * industry.clickRate;
  const converted = clicked * industry.conversionRate;
  const revenue = converted * avgOrderValue;
  const profit = revenue - totalCost;
  const roi = totalCost > 0 ? (profit / totalCost) : 0;
  const costPerConversion = converted > 0 ? totalCost / converted : 0;
  const revenuePerMessage = monthlyMessages > 0 ? revenue / monthlyMessages : 0;
  const breakEvenMessages = avgOrderValue > 0 && messageCost > 0
    ? Math.ceil(messageCost / (avgOrderValue * 0.98 * industry.openRate * industry.clickRate * industry.conversionRate))
    : 0;
  const dailyMessages = monthlyMessages / 30;
  const breakEvenDays = dailyMessages > 0 && profit > 0 ? Math.ceil(totalCost / (profit / 30 + totalCost / 30)) : 0;

  return {
    country, industry, monthlyMessages, avgOrderValue,
    messageCost, totalCost, delivered, opened, clicked, converted,
    revenue, roi, profit, costPerConversion, revenuePerMessage,
    breakEvenMessages, breakEvenDays: breakEvenDays || 1,
  };
}

/** Advanced ROI calculation (multi-channel comparison) */
export function deriveAdv(
  country: CountryPricing,
  industry: IndustryBenchmark,
  channelBenchmarks: ChannelBenchmark[],
  monthlyMessages: number,
  avgOrderValue: number,
): AdvancedResult {
  const channels: AdvancedChannelResult[] = channelBenchmarks.map((ch) => {
    const cost = ch.channel === 'whatsapp' ? country.marketing : ch.costPerMessage;
    const totalCost = monthlyMessages * cost;
    const delivered = monthlyMessages * ch.deliverabilityRate;
    const opened = delivered * ch.openRate;
    const clicked = opened * ch.clickRate;
    const converted = clicked * ch.conversionRate;
    const revenue = converted * avgOrderValue;
    const profit = revenue - totalCost;
    const roi = totalCost > 0 ? profit / totalCost : 0;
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
