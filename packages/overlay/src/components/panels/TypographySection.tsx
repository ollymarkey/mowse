import React from 'react';
import { SectionProps, SectionWrapper, Row, Select, ButtonGroup, ColorPicker, extractClassValue, removeClassesWithPrefix, TAILWIND_COLORS } from './shared';

const FONT_SIZE_OPTIONS = [
  { value: 'xs', label: 'XS (12px)' },
  { value: 'sm', label: 'SM (14px)' },
  { value: 'base', label: 'Base (16px)' },
  { value: 'lg', label: 'LG (18px)' },
  { value: 'xl', label: 'XL (20px)' },
  { value: '2xl', label: '2XL (24px)' },
  { value: '3xl', label: '3XL (30px)' },
  { value: '4xl', label: '4XL (36px)' },
  { value: '5xl', label: '5XL (48px)' },
  { value: '6xl', label: '6XL (60px)' },
  { value: '7xl', label: '7XL (72px)' },
  { value: '8xl', label: '8XL (96px)' },
  { value: '9xl', label: '9XL (128px)' },
];

const FONT_WEIGHT_OPTIONS = [
  { value: 'thin', label: '100' },
  { value: 'extralight', label: '200' },
  { value: 'light', label: '300' },
  { value: 'normal', label: '400' },
  { value: 'medium', label: '500' },
  { value: 'semibold', label: '600' },
  { value: 'bold', label: '700' },
  { value: 'extrabold', label: '800' },
  { value: 'black', label: '900' },
];

const TEXT_ALIGN_OPTIONS = [
  { value: 'text-left', label: 'Left', icon: '⊢' },
  { value: 'text-center', label: 'Center', icon: '⊡' },
  { value: 'text-right', label: 'Right', icon: '⊣' },
  { value: 'text-justify', label: 'Justify', icon: '≡' },
];

const LINE_HEIGHT_OPTIONS = [
  { value: 'none', label: '1' },
  { value: 'tight', label: '1.25' },
  { value: 'snug', label: '1.375' },
  { value: 'normal', label: '1.5' },
  { value: 'relaxed', label: '1.625' },
  { value: 'loose', label: '2' },
];

const LETTER_SPACING_OPTIONS = [
  { value: 'tighter', label: 'Tighter' },
  { value: 'tight', label: 'Tight' },
  { value: 'normal', label: 'Normal' },
  { value: 'wide', label: 'Wide' },
  { value: 'wider', label: 'Wider' },
  { value: 'widest', label: 'Widest' },
];

const TEXT_COLORS = [
  'white', 'black',
  'gray-100', 'gray-200', 'gray-300', 'gray-400', 'gray-500', 'gray-600', 'gray-700', 'gray-800', 'gray-900',
  'red-500', 'red-600', 'red-700',
  'orange-500', 'orange-600',
  'yellow-500', 'yellow-600',
  'green-500', 'green-600', 'green-700',
  'blue-500', 'blue-600', 'blue-700',
  'indigo-500', 'indigo-600',
  'purple-500', 'purple-600',
  'pink-500', 'pink-600',
];

export function TypographySection({ currentClasses, computedStyle, onUpdate }: SectionProps) {
  const getValue = (prefix: string) => extractClassValue(currentClasses, prefix) || '';

  const handleChange = (prefix: string, value: string) => {
    const toRemove = removeClassesWithPrefix(currentClasses, prefix);
    onUpdate({
      remove: toRemove,
      add: value ? [`${prefix}-${value}`] : [],
    });
  };

  const handleTextAlignChange = (value: string) => {
    const toRemove = ['text-left', 'text-center', 'text-right', 'text-justify'].filter(c =>
      currentClasses.includes(c)
    );
    onUpdate({
      remove: toRemove,
      add: value ? [value] : [],
    });
  };

  const getTextAlign = () => {
    if (currentClasses.includes('text-left')) return 'text-left';
    if (currentClasses.includes('text-center')) return 'text-center';
    if (currentClasses.includes('text-right')) return 'text-right';
    if (currentClasses.includes('text-justify')) return 'text-justify';
    return '';
  };

  // Extract text color (text-{color} but not text-{size})
  const getTextColor = () => {
    const classes = currentClasses.split(/\s+/);
    for (const cls of classes) {
      if (cls.startsWith('text-') && !FONT_SIZE_OPTIONS.some(o => cls === `text-${o.value}`)) {
        return cls.replace('text-', '');
      }
    }
    return '';
  };

  const handleTextColorChange = (color: string) => {
    // Remove existing text color classes
    const classes = currentClasses.split(/\s+/);
    const toRemove = classes.filter(cls => {
      if (!cls.startsWith('text-')) return false;
      return !FONT_SIZE_OPTIONS.some(o => cls === `text-${o.value}`);
    });
    onUpdate({
      remove: toRemove,
      add: color ? [`text-${color}`] : [],
    });
  };

  return (
    <>
      <SectionWrapper title="Font">
        <Row label="Size">
          <Select
            value={getValue('text')}
            options={[{ value: '', label: 'Default' }, ...FONT_SIZE_OPTIONS]}
            onChange={(v) => handleChange('text', v)}
          />
        </Row>
        <Row label="Weight">
          <Select
            value={getValue('font')}
            options={[{ value: '', label: 'Default' }, ...FONT_WEIGHT_OPTIONS]}
            onChange={(v) => handleChange('font', v)}
          />
        </Row>
        <Row label="Color">
          <ColorPicker
            value={getTextColor()}
            onChange={handleTextColorChange}
            colors={TEXT_COLORS}
          />
        </Row>
      </SectionWrapper>

      <SectionWrapper title="Text">
        <Row label="Align">
          <ButtonGroup
            value={getTextAlign()}
            options={TEXT_ALIGN_OPTIONS}
            onChange={handleTextAlignChange}
          />
        </Row>
        <Row label="Line Height">
          <Select
            value={getValue('leading')}
            options={[{ value: '', label: 'Default' }, ...LINE_HEIGHT_OPTIONS]}
            onChange={(v) => handleChange('leading', v)}
          />
        </Row>
        <Row label="Letter Spacing">
          <Select
            value={getValue('tracking')}
            options={[{ value: '', label: 'Default' }, ...LETTER_SPACING_OPTIONS]}
            onChange={(v) => handleChange('tracking', v)}
          />
        </Row>
      </SectionWrapper>

      <SectionWrapper title="Decoration">
        <Row label="Style">
          <ButtonGroup
            value={
              currentClasses.includes('underline') ? 'underline' :
              currentClasses.includes('line-through') ? 'line-through' :
              currentClasses.includes('no-underline') ? 'no-underline' : ''
            }
            options={[
              { value: '', label: 'None', icon: 'Aa' },
              { value: 'underline', label: 'Underline', icon: 'U̲' },
              { value: 'line-through', label: 'Strike', icon: 'S̶' },
            ]}
            onChange={(value) => {
              onUpdate({
                remove: ['underline', 'line-through', 'no-underline'],
                add: value ? [value] : [],
              });
            }}
          />
        </Row>
        <Row label="Transform">
          <ButtonGroup
            value={
              currentClasses.includes('uppercase') ? 'uppercase' :
              currentClasses.includes('lowercase') ? 'lowercase' :
              currentClasses.includes('capitalize') ? 'capitalize' : ''
            }
            options={[
              { value: '', label: 'None', icon: 'Aa' },
              { value: 'uppercase', label: 'Upper', icon: 'AA' },
              { value: 'lowercase', label: 'Lower', icon: 'aa' },
              { value: 'capitalize', label: 'Title', icon: 'Aa' },
            ]}
            onChange={(value) => {
              onUpdate({
                remove: ['uppercase', 'lowercase', 'capitalize', 'normal-case'],
                add: value ? [value] : [],
              });
            }}
          />
        </Row>
      </SectionWrapper>
    </>
  );
}
