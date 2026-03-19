import type { Industry } from '../../types';
import { allIndustries, industryLabels } from '../../data/industryMeta';

interface IndustryFilterProps {
  value: Industry | '';
  onChange: (v: Industry | '') => void;
}

const industries: { value: Industry | ''; label: string }[] = [
  { value: '', label: 'All Industries' },
  ...allIndustries.map((ind) => ({ value: ind, label: industryLabels[ind] })),
];

export default function IndustryFilter({ value, onChange }: IndustryFilterProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as Industry | '')}
      className="w-full text-xs border border-gray-200 rounded-lg px-2 py-1.5 bg-white text-gray-700"
    >
      {industries.map((ind) => (
        <option key={ind.value} value={ind.value}>
          {ind.label}
        </option>
      ))}
    </select>
  );
}
