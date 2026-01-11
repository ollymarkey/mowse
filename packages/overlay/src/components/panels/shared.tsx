import React from 'react';

export interface SectionProps {
  currentClasses: string;
  computedStyle: CSSStyleDeclaration;
  onUpdate: (updates: { add?: string[]; remove?: string[] }) => void;
}

// Extract current Tailwind value from classes
export function extractClassValue(classes: string, prefix: string): string | null {
  const regex = new RegExp(`(?:^|\\s)${prefix}-(\\S+)`, 'g');
  const matches = [...classes.matchAll(regex)];
  if (matches.length > 0) {
    return matches[matches.length - 1][1];
  }
  return null;
}

// Remove classes matching a prefix
export function removeClassesWithPrefix(classes: string, prefix: string): string[] {
  const regex = new RegExp(`(?:^|\\s)(${prefix}-\\S+)`, 'g');
  const matches = [...classes.matchAll(regex)];
  return matches.map(m => m[1].trim());
}

// Number input with increment/decrement
interface NumberInputProps {
  value: string;
  onChange: (value: string) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  placeholder?: string;
}

export function NumberInput({ value, onChange, min = 0, max = 999, step = 1, unit = '', placeholder = '0' }: NumberInputProps) {
  const numValue = parseInt(value) || 0;

  return (
    <div className="mowse-number-input">
      <button
        className="mowse-number-btn"
        onClick={() => onChange(String(Math.max(min, numValue - step)))}
      >
        −
      </button>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {unit && <span className="mowse-number-unit">{unit}</span>}
      <button
        className="mowse-number-btn"
        onClick={() => onChange(String(Math.min(max, numValue + step)))}
      >
        +
      </button>
    </div>
  );
}

// Select dropdown
interface SelectProps {
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}

export function Select({ value, options, onChange }: SelectProps) {
  return (
    <select
      className="mowse-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

// Button group for toggle options
interface ButtonGroupProps {
  value: string;
  options: { value: string; label: string; icon?: string }[];
  onChange: (value: string) => void;
}

export function ButtonGroup({ value, options, onChange }: ButtonGroupProps) {
  return (
    <div className="mowse-button-group">
      {options.map((opt) => (
        <button
          key={opt.value}
          className={`mowse-button-group-btn ${value === opt.value ? 'active' : ''}`}
          onClick={() => onChange(opt.value)}
          title={opt.label}
        >
          {opt.icon || opt.label}
        </button>
      ))}
    </div>
  );
}

// Color picker
interface ColorPickerProps {
  value: string;
  onChange: (value: string) => void;
  colors: string[];
}

export function ColorPicker({ value, onChange, colors }: ColorPickerProps) {
  return (
    <div className="mowse-color-picker">
      {colors.map((color) => (
        <button
          key={color}
          className={`mowse-color-swatch ${value === color ? 'active' : ''}`}
          style={{ backgroundColor: getTailwindColor(color) }}
          onClick={() => onChange(color)}
          title={color}
        />
      ))}
    </div>
  );
}

// Section wrapper
interface SectionWrapperProps {
  title: string;
  children: React.ReactNode;
  collapsed?: boolean;
}

export function SectionWrapper({ title, children, collapsed = false }: SectionWrapperProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(collapsed);

  return (
    <div className="mowse-section">
      <button
        className="mowse-section-header"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <span>{title}</span>
        <span className="mowse-section-toggle">{isCollapsed ? '▶' : '▼'}</span>
      </button>
      {!isCollapsed && <div className="mowse-section-content">{children}</div>}
    </div>
  );
}

// Row component
interface RowProps {
  label: string;
  children: React.ReactNode;
}

export function Row({ label, children }: RowProps) {
  return (
    <div className="mowse-row">
      <label className="mowse-row-label">{label}</label>
      <div className="mowse-row-content">{children}</div>
    </div>
  );
}

// Tailwind color mapping (simplified)
export function getTailwindColor(colorClass: string): string {
  const colors: Record<string, string> = {
    'transparent': 'transparent',
    'white': '#ffffff',
    'black': '#000000',
    'slate-50': '#f8fafc', 'slate-100': '#f1f5f9', 'slate-200': '#e2e8f0', 'slate-300': '#cbd5e1',
    'slate-400': '#94a3b8', 'slate-500': '#64748b', 'slate-600': '#475569', 'slate-700': '#334155',
    'slate-800': '#1e293b', 'slate-900': '#0f172a',
    'gray-50': '#f9fafb', 'gray-100': '#f3f4f6', 'gray-200': '#e5e7eb', 'gray-300': '#d1d5db',
    'gray-400': '#9ca3af', 'gray-500': '#6b7280', 'gray-600': '#4b5563', 'gray-700': '#374151',
    'gray-800': '#1f2937', 'gray-900': '#111827',
    'red-50': '#fef2f2', 'red-100': '#fee2e2', 'red-200': '#fecaca', 'red-300': '#fca5a5',
    'red-400': '#f87171', 'red-500': '#ef4444', 'red-600': '#dc2626', 'red-700': '#b91c1c',
    'red-800': '#991b1b', 'red-900': '#7f1d1d',
    'orange-50': '#fff7ed', 'orange-100': '#ffedd5', 'orange-200': '#fed7aa', 'orange-300': '#fdba74',
    'orange-400': '#fb923c', 'orange-500': '#f97316', 'orange-600': '#ea580c', 'orange-700': '#c2410c',
    'yellow-50': '#fefce8', 'yellow-100': '#fef9c3', 'yellow-200': '#fef08a', 'yellow-300': '#fde047',
    'yellow-400': '#facc15', 'yellow-500': '#eab308', 'yellow-600': '#ca8a04', 'yellow-700': '#a16207',
    'green-50': '#f0fdf4', 'green-100': '#dcfce7', 'green-200': '#bbf7d0', 'green-300': '#86efac',
    'green-400': '#4ade80', 'green-500': '#22c55e', 'green-600': '#16a34a', 'green-700': '#15803d',
    'green-800': '#166534', 'green-900': '#14532d',
    'blue-50': '#eff6ff', 'blue-100': '#dbeafe', 'blue-200': '#bfdbfe', 'blue-300': '#93c5fd',
    'blue-400': '#60a5fa', 'blue-500': '#3b82f6', 'blue-600': '#2563eb', 'blue-700': '#1d4ed8',
    'blue-800': '#1e40af', 'blue-900': '#1e3a8a',
    'indigo-50': '#eef2ff', 'indigo-100': '#e0e7ff', 'indigo-200': '#c7d2fe', 'indigo-300': '#a5b4fc',
    'indigo-400': '#818cf8', 'indigo-500': '#6366f1', 'indigo-600': '#4f46e5', 'indigo-700': '#4338ca',
    'purple-50': '#faf5ff', 'purple-100': '#f3e8ff', 'purple-200': '#e9d5ff', 'purple-300': '#d8b4fe',
    'purple-400': '#c084fc', 'purple-500': '#a855f7', 'purple-600': '#9333ea', 'purple-700': '#7e22ce',
    'pink-50': '#fdf2f8', 'pink-100': '#fce7f3', 'pink-200': '#fbcfe8', 'pink-300': '#f9a8d4',
    'pink-400': '#f472b6', 'pink-500': '#ec4899', 'pink-600': '#db2777', 'pink-700': '#be185d',
  };
  return colors[colorClass] || colorClass;
}

// Tailwind spacing scale
export const SPACING_SCALE = [
  { value: '0', label: '0', px: 0 },
  { value: 'px', label: '1px', px: 1 },
  { value: '0.5', label: '0.5', px: 2 },
  { value: '1', label: '1', px: 4 },
  { value: '1.5', label: '1.5', px: 6 },
  { value: '2', label: '2', px: 8 },
  { value: '2.5', label: '2.5', px: 10 },
  { value: '3', label: '3', px: 12 },
  { value: '3.5', label: '3.5', px: 14 },
  { value: '4', label: '4', px: 16 },
  { value: '5', label: '5', px: 20 },
  { value: '6', label: '6', px: 24 },
  { value: '7', label: '7', px: 28 },
  { value: '8', label: '8', px: 32 },
  { value: '9', label: '9', px: 36 },
  { value: '10', label: '10', px: 40 },
  { value: '11', label: '11', px: 44 },
  { value: '12', label: '12', px: 48 },
  { value: '14', label: '14', px: 56 },
  { value: '16', label: '16', px: 64 },
  { value: '20', label: '20', px: 80 },
  { value: '24', label: '24', px: 96 },
  { value: '28', label: '28', px: 112 },
  { value: '32', label: '32', px: 128 },
  { value: '36', label: '36', px: 144 },
  { value: '40', label: '40', px: 160 },
  { value: '44', label: '44', px: 176 },
  { value: '48', label: '48', px: 192 },
  { value: '52', label: '52', px: 208 },
  { value: '56', label: '56', px: 224 },
  { value: '60', label: '60', px: 240 },
  { value: '64', label: '64', px: 256 },
  { value: '72', label: '72', px: 288 },
  { value: '80', label: '80', px: 320 },
  { value: '96', label: '96', px: 384 },
];

export const TAILWIND_COLORS = [
  'transparent', 'white', 'black',
  'slate-100', 'slate-200', 'slate-300', 'slate-400', 'slate-500', 'slate-600', 'slate-700', 'slate-800', 'slate-900',
  'gray-100', 'gray-200', 'gray-300', 'gray-400', 'gray-500', 'gray-600', 'gray-700', 'gray-800', 'gray-900',
  'red-100', 'red-200', 'red-300', 'red-400', 'red-500', 'red-600', 'red-700', 'red-800', 'red-900',
  'orange-100', 'orange-200', 'orange-300', 'orange-400', 'orange-500', 'orange-600', 'orange-700',
  'yellow-100', 'yellow-200', 'yellow-300', 'yellow-400', 'yellow-500', 'yellow-600', 'yellow-700',
  'green-100', 'green-200', 'green-300', 'green-400', 'green-500', 'green-600', 'green-700', 'green-800', 'green-900',
  'blue-100', 'blue-200', 'blue-300', 'blue-400', 'blue-500', 'blue-600', 'blue-700', 'blue-800', 'blue-900',
  'indigo-100', 'indigo-200', 'indigo-300', 'indigo-400', 'indigo-500', 'indigo-600', 'indigo-700',
  'purple-100', 'purple-200', 'purple-300', 'purple-400', 'purple-500', 'purple-600', 'purple-700',
  'pink-100', 'pink-200', 'pink-300', 'pink-400', 'pink-500', 'pink-600', 'pink-700',
];
