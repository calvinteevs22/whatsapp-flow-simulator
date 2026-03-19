import {
  ShoppingBag,
  Plane,
  DollarSign,
  Heart,
  UtensilsCrossed,
  Car,
  Home,
  GraduationCap,
  Radio,
  Shield,
  Landmark,
  Banknote,
  Tv,
  Truck,
  MessageSquare,
} from 'lucide-react';
import type { Industry, TemplateCategory } from '../types';
import { templates } from './templates';

export const industryIcons: Record<Industry, typeof MessageSquare> = {
  ecommerce: ShoppingBag,
  travel: Plane,
  finance: DollarSign,
  healthcare: Heart,
  food: UtensilsCrossed,
  automotive: Car,
  realestate: Home,
  education: GraduationCap,
  telecom: Radio,
  insurance: Shield,
  government: Landmark,
  lending: Banknote,
  media: Tv,
  logistics: Truck,
};

export const industryLabels: Record<Industry, string> = {
  ecommerce: 'E-commerce',
  travel: 'Travel',
  finance: 'Finance',
  healthcare: 'Healthcare',
  food: 'Food & Dining',
  automotive: 'Automotive',
  realestate: 'Real Estate',
  education: 'Education',
  telecom: 'Telecom',
  insurance: 'Insurance',
  government: 'Government / Utilities',
  lending: 'BFSI / Lending',
  media: 'Media & Entertainment',
  logistics: 'Logistics & Delivery',
};

export const categoryColors: Record<TemplateCategory, string> = {
  marketing: 'bg-purple-100 text-purple-700',
  utility: 'bg-blue-100 text-blue-700',
  authentication: 'bg-amber-100 text-amber-700',
};

export function industryTemplateCount(industry: Industry): number {
  return templates.filter((t) => t.industry === industry).length;
}

export const allIndustries: Industry[] = [
  'ecommerce', 'travel', 'finance', 'healthcare', 'food', 'automotive',
  'realestate', 'education', 'telecom', 'insurance', 'government', 'lending',
  'media', 'logistics',
];
