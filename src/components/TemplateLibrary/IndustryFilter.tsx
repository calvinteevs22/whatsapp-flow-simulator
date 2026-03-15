import type { Industry } from '../../types';

interface IndustryFilterProps {
  value: Industry | '';
  onChange: (v: Industry | '') => void;
}

const industries: { value: Industry | ''; label: string }[] = [
  { value: '', label: 'All Industries' },
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'travel', label: 'Travel' },
  { value: 'finance', label: 'Finance' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'food', label: 'Food & Dining' },
  { value: 'automotive', label: 'Automotive' },
  { value: 'realestate', label: 'Real Estate' },
  { value: 'education', label: 'Education' },
  { value: 'telecom', label: 'Telecom' },
  { value: 'insurance', label: 'Insurance' },
  { value: 'government', label: 'Government / Utilities' },
  { value: 'lending', label: 'BFSI / Lending' },
  { value: 'media', label: 'Media & Entertainment' },
  { value: 'logistics', label: 'Logistics & Delivery' },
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
