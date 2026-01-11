import React from 'react';
import { SectionProps, SectionWrapper, Row, Select, ButtonGroup, ColorPicker, extractClassValue, removeClassesWithPrefix, getTailwindColor } from './shared';

const BORDER_WIDTH_OPTIONS = [
  { value: '', label: 'None' },
  { value: '0', label: '0' },
  { value: '', label: '1px', classValue: 'border' },
  { value: '2', label: '2px' },
  { value: '4', label: '4px' },
  { value: '8', label: '8px' },
];

const BORDER_RADIUS_OPTIONS = [
  { value: 'none', label: 'None' },
  { value: 'sm', label: 'SM' },
  { value: '', label: 'Default', classValue: 'rounded' },
  { value: 'md', label: 'MD' },
  { value: 'lg', label: 'LG' },
  { value: 'xl', label: 'XL' },
  { value: '2xl', label: '2XL' },
  { value: '3xl', label: '3XL' },
  { value: 'full', label: 'Full' },
];

const BORDER_COLORS = [
  'transparent', 'white', 'black',
  'gray-200', 'gray-300', 'gray-400', 'gray-500', 'gray-600', 'gray-700',
  'red-300', 'red-400', 'red-500', 'red-600',
  'orange-300', 'orange-400', 'orange-500',
  'yellow-300', 'yellow-400', 'yellow-500',
  'green-300', 'green-400', 'green-500', 'green-600',
  'blue-300', 'blue-400', 'blue-500', 'blue-600',
  'indigo-300', 'indigo-400', 'indigo-500',
  'purple-300', 'purple-400', 'purple-500',
  'pink-300', 'pink-400', 'pink-500',
];

export function BorderSection({ currentClasses, computedStyle, onUpdate }: SectionProps) {
  // Check if element has border
  const hasBorder = () => {
    return currentClasses.split(/\s+/).some(c =>
      c === 'border' || c.startsWith('border-') && !c.startsWith('border-t-') && !c.startsWith('border-r-') && !c.startsWith('border-b-') && !c.startsWith('border-l-')
    );
  };

  // Get border width value
  const getBorderWidth = () => {
    if (currentClasses.includes('border-0')) return '0';
    if (currentClasses.includes('border-2')) return '2';
    if (currentClasses.includes('border-4')) return '4';
    if (currentClasses.includes('border-8')) return '8';
    if (currentClasses.includes('border')) return 'border';
    return '';
  };

  // Get border color
  const getBorderColor = () => {
    const classes = currentClasses.split(/\s+/);
    for (const cls of classes) {
      // Match border-{color} but not border-{width} or border-{side}
      if (cls.startsWith('border-') &&
          !['0', '2', '4', '8', 't', 'r', 'b', 'l', 'x', 'y'].some(w => cls === `border-${w}` || cls.startsWith(`border-${w}-`))) {
        const color = cls.replace('border-', '');
        if (BORDER_COLORS.includes(color) || color.includes('-')) {
          return color;
        }
      }
    }
    return '';
  };

  // Get border radius
  const getBorderRadius = () => {
    if (currentClasses.includes('rounded-none')) return 'none';
    if (currentClasses.includes('rounded-sm')) return 'sm';
    if (currentClasses.includes('rounded-md')) return 'md';
    if (currentClasses.includes('rounded-lg')) return 'lg';
    if (currentClasses.includes('rounded-xl')) return 'xl';
    if (currentClasses.includes('rounded-2xl')) return '2xl';
    if (currentClasses.includes('rounded-3xl')) return '3xl';
    if (currentClasses.includes('rounded-full')) return 'full';
    if (currentClasses.includes('rounded')) return 'rounded';
    return '';
  };

  const handleBorderWidthChange = (value: string) => {
    const toRemove = ['border', 'border-0', 'border-2', 'border-4', 'border-8'];
    let add: string[] = [];
    if (value === 'border') {
      add = ['border'];
    } else if (value) {
      add = [`border-${value}`];
    }
    onUpdate({ remove: toRemove, add });
  };

  const handleBorderColorChange = (color: string) => {
    const classes = currentClasses.split(/\s+/);
    const toRemove = classes.filter(cls => {
      if (!cls.startsWith('border-')) return false;
      const rest = cls.replace('border-', '');
      return BORDER_COLORS.includes(rest) || rest.includes('-');
    });
    onUpdate({
      remove: toRemove,
      add: color ? [`border-${color}`] : [],
    });
  };

  const handleBorderRadiusChange = (value: string) => {
    const toRemove = ['rounded', 'rounded-none', 'rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl', 'rounded-2xl', 'rounded-3xl', 'rounded-full'];
    let add: string[] = [];
    if (value === 'rounded') {
      add = ['rounded'];
    } else if (value) {
      add = [`rounded-${value}`];
    }
    onUpdate({ remove: toRemove, add });
  };

  return (
    <SectionWrapper title="Border">
      <Row label="Width">
        <ButtonGroup
          value={getBorderWidth()}
          options={[
            { value: '', label: 'None', icon: '○' },
            { value: 'border', label: '1', icon: '1' },
            { value: '2', label: '2', icon: '2' },
            { value: '4', label: '4', icon: '4' },
          ]}
          onChange={handleBorderWidthChange}
        />
      </Row>
      <Row label="Color">
        <ColorPicker
          value={getBorderColor()}
          onChange={handleBorderColorChange}
          colors={BORDER_COLORS}
        />
      </Row>
      <Row label="Radius">
        <ButtonGroup
          value={getBorderRadius()}
          options={[
            { value: '', label: 'None', icon: '□' },
            { value: 'rounded', label: 'SM', icon: '▢' },
            { value: 'md', label: 'MD', icon: '◻' },
            { value: 'lg', label: 'LG', icon: '○' },
            { value: 'full', label: 'Full', icon: '●' },
          ]}
          onChange={handleBorderRadiusChange}
        />
      </Row>
    </SectionWrapper>
  );
}
