import React from 'react';
import { SectionProps, SectionWrapper, Row, ColorPicker, extractClassValue, removeClassesWithPrefix, TAILWIND_COLORS, getTailwindColor } from './shared';

const BG_COLORS = [
  'transparent', 'white', 'black',
  'slate-50', 'slate-100', 'slate-200', 'slate-300', 'slate-400', 'slate-500', 'slate-600', 'slate-700', 'slate-800', 'slate-900',
  'gray-50', 'gray-100', 'gray-200', 'gray-300', 'gray-400', 'gray-500', 'gray-600', 'gray-700', 'gray-800', 'gray-900',
  'red-50', 'red-100', 'red-200', 'red-300', 'red-400', 'red-500', 'red-600', 'red-700', 'red-800', 'red-900',
  'orange-50', 'orange-100', 'orange-200', 'orange-300', 'orange-400', 'orange-500', 'orange-600', 'orange-700',
  'yellow-50', 'yellow-100', 'yellow-200', 'yellow-300', 'yellow-400', 'yellow-500', 'yellow-600', 'yellow-700',
  'green-50', 'green-100', 'green-200', 'green-300', 'green-400', 'green-500', 'green-600', 'green-700', 'green-800', 'green-900',
  'blue-50', 'blue-100', 'blue-200', 'blue-300', 'blue-400', 'blue-500', 'blue-600', 'blue-700', 'blue-800', 'blue-900',
  'indigo-50', 'indigo-100', 'indigo-200', 'indigo-300', 'indigo-400', 'indigo-500', 'indigo-600', 'indigo-700',
  'purple-50', 'purple-100', 'purple-200', 'purple-300', 'purple-400', 'purple-500', 'purple-600', 'purple-700',
  'pink-50', 'pink-100', 'pink-200', 'pink-300', 'pink-400', 'pink-500', 'pink-600', 'pink-700',
];

const OPACITY_OPTIONS = [
  { value: '0', label: '0%' },
  { value: '5', label: '5%' },
  { value: '10', label: '10%' },
  { value: '20', label: '20%' },
  { value: '25', label: '25%' },
  { value: '30', label: '30%' },
  { value: '40', label: '40%' },
  { value: '50', label: '50%' },
  { value: '60', label: '60%' },
  { value: '70', label: '70%' },
  { value: '75', label: '75%' },
  { value: '80', label: '80%' },
  { value: '90', label: '90%' },
  { value: '95', label: '95%' },
  { value: '100', label: '100%' },
];

export function BackgroundSection({ currentClasses, computedStyle, onUpdate }: SectionProps) {
  // Get current bg color
  const getBgColor = () => {
    const classes = currentClasses.split(/\s+/);
    for (const cls of classes) {
      if (cls.startsWith('bg-') && !cls.startsWith('bg-gradient') && !cls.startsWith('bg-opacity')) {
        return cls.replace('bg-', '');
      }
    }
    return '';
  };

  const handleBgColorChange = (color: string) => {
    const classes = currentClasses.split(/\s+/);
    const toRemove = classes.filter(cls =>
      cls.startsWith('bg-') && !cls.startsWith('bg-gradient') && !cls.startsWith('bg-opacity')
    );
    onUpdate({
      remove: toRemove,
      add: color ? [`bg-${color}`] : [],
    });
  };

  const getValue = (prefix: string) => extractClassValue(currentClasses, prefix) || '';

  const handleChange = (prefix: string, value: string) => {
    const toRemove = removeClassesWithPrefix(currentClasses, prefix);
    onUpdate({
      remove: toRemove,
      add: value ? [`${prefix}-${value}`] : [],
    });
  };

  const currentBgColor = getBgColor();

  return (
    <SectionWrapper title="Background">
      <Row label="Color">
        <div className="mowse-color-preview-row">
          <div
            className="mowse-color-preview"
            style={{ backgroundColor: getTailwindColor(currentBgColor) }}
          />
          <span className="mowse-color-name">{currentBgColor || 'None'}</span>
        </div>
      </Row>
      <div className="mowse-color-grid">
        <ColorPicker
          value={currentBgColor}
          onChange={handleBgColorChange}
          colors={BG_COLORS}
        />
      </div>
      <Row label="Opacity">
        <select
          className="mowse-select"
          value={getValue('bg-opacity') || '100'}
          onChange={(e) => handleChange('bg-opacity', e.target.value === '100' ? '' : e.target.value)}
        >
          {OPACITY_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </Row>
    </SectionWrapper>
  );
}
