import React from 'react';
import { SectionProps, SectionWrapper, Row, Select, ButtonGroup, extractClassValue, removeClassesWithPrefix } from './shared';

const SHADOW_OPTIONS = [
  { value: '', label: 'None' },
  { value: 'sm', label: 'Small' },
  { value: '', label: 'Default', classValue: 'shadow' },
  { value: 'md', label: 'Medium' },
  { value: 'lg', label: 'Large' },
  { value: 'xl', label: 'XL' },
  { value: '2xl', label: '2XL' },
  { value: 'inner', label: 'Inner' },
  { value: 'none', label: 'None (explicit)' },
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

export function EffectsSection({ currentClasses, computedStyle, onUpdate }: SectionProps) {
  // Get current shadow
  const getShadow = () => {
    if (currentClasses.includes('shadow-none')) return 'none';
    if (currentClasses.includes('shadow-inner')) return 'inner';
    if (currentClasses.includes('shadow-2xl')) return '2xl';
    if (currentClasses.includes('shadow-xl')) return 'xl';
    if (currentClasses.includes('shadow-lg')) return 'lg';
    if (currentClasses.includes('shadow-md')) return 'md';
    if (currentClasses.includes('shadow-sm')) return 'sm';
    if (currentClasses.includes('shadow')) return 'shadow';
    return '';
  };

  const handleShadowChange = (value: string) => {
    const toRemove = ['shadow', 'shadow-sm', 'shadow-md', 'shadow-lg', 'shadow-xl', 'shadow-2xl', 'shadow-inner', 'shadow-none'];
    let add: string[] = [];
    if (value === 'shadow') {
      add = ['shadow'];
    } else if (value) {
      add = [`shadow-${value}`];
    }
    onUpdate({ remove: toRemove, add });
  };

  const getValue = (prefix: string) => extractClassValue(currentClasses, prefix) || '';

  const handleChange = (prefix: string, value: string) => {
    const toRemove = removeClassesWithPrefix(currentClasses, prefix);
    onUpdate({
      remove: toRemove,
      add: value ? [`${prefix}-${value}`] : [],
    });
  };

  return (
    <SectionWrapper title="Effects">
      <Row label="Shadow">
        <ButtonGroup
          value={getShadow()}
          options={[
            { value: '', label: 'None', icon: '○' },
            { value: 'sm', label: 'SM', icon: '◔' },
            { value: 'shadow', label: 'MD', icon: '◑' },
            { value: 'lg', label: 'LG', icon: '◕' },
            { value: 'xl', label: 'XL', icon: '●' },
          ]}
          onChange={handleShadowChange}
        />
      </Row>
      <Row label="Opacity">
        <select
          className="mowse-select"
          value={getValue('opacity') || '100'}
          onChange={(e) => handleChange('opacity', e.target.value === '100' ? '' : e.target.value)}
        >
          {OPACITY_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </Row>
      <Row label="Cursor">
        <Select
          value={getValue('cursor')}
          options={[
            { value: '', label: 'Default' },
            { value: 'pointer', label: 'Pointer' },
            { value: 'wait', label: 'Wait' },
            { value: 'text', label: 'Text' },
            { value: 'move', label: 'Move' },
            { value: 'not-allowed', label: 'Not Allowed' },
            { value: 'grab', label: 'Grab' },
          ]}
          onChange={(v) => handleChange('cursor', v)}
        />
      </Row>
      <Row label="Pointer Events">
        <ButtonGroup
          value={
            currentClasses.includes('pointer-events-none') ? 'none' :
            currentClasses.includes('pointer-events-auto') ? 'auto' : ''
          }
          options={[
            { value: '', label: 'Default', icon: '◌' },
            { value: 'auto', label: 'Auto', icon: '✓' },
            { value: 'none', label: 'None', icon: '✕' },
          ]}
          onChange={(value) => {
            onUpdate({
              remove: ['pointer-events-none', 'pointer-events-auto'],
              add: value ? [`pointer-events-${value}`] : [],
            });
          }}
        />
      </Row>
    </SectionWrapper>
  );
}
