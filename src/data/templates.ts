import type { FlowTemplate } from '../types';
import { marketing1 } from './templates-marketing-1';
import { marketing2 } from './templates-marketing-2';
import { utility1 } from './templates-utility-1';
import { utility2 } from './templates-utility-2';
import { authTemplates } from './templates-auth';

export const templates: FlowTemplate[] = [
  ...marketing1,
  ...marketing2,
  ...utility1,
  ...utility2,
  ...authTemplates,
];

export function getTemplatesByCategory(category: string): FlowTemplate[] {
  return templates.filter((t) => t.category === category);
}

export function getTemplatesByIndustry(industry: string): FlowTemplate[] {
  return templates.filter((t) => t.industry === industry);
}

export function filterTemplates(category?: string, industry?: string, search?: string): FlowTemplate[] {
  return templates.filter((t) => {
    if (category && t.category !== category) return false;
    if (industry && t.industry !== industry) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!t.name.toLowerCase().includes(q) && !t.description.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}
