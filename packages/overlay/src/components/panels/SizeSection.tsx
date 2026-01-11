import React from 'react';
import { SectionProps, SectionWrapper, Row, Select, extractClassValue, removeClassesWithPrefix } from './shared';

const WIDTH_OPTIONS = [
  { value: '', label: 'Auto' },
  { value: 'full', label: '100%' },
  { value: '1/2', label: '50%' },
  { value: '1/3', label: '33%' },
  { value: '2/3', label: '66%' },
  { value: '1/4', label: '25%' },
  { value: '3/4', label: '75%' },
  { value: 'screen', label: '100vw' },
  { value: 'min', label: 'min-content' },
  { value: 'max', label: 'max-content' },
  { value: 'fit', label: 'fit-content' },
];

const HEIGHT_OPTIONS = [
  { value: '', label: 'Auto' },
  { value: 'full', label: '100%' },
  { value: 'screen', label: '100vh' },
  { value: 'min', label: 'min-content' },
  { value: 'max', label: 'max-content' },
  { value: 'fit', label: 'fit-content' },
];

const SIZE_SCALE = [
  { value: '0', label: '0' },
  { value: '1', label: '4px' },
  { value: '2', label: '8px' },
  { value: '3', label: '12px' },
  { value: '4', label: '16px' },
  { value: '5', label: '20px' },
  { value: '6', label: '24px' },
  { value: '8', label: '32px' },
  { value: '10', label: '40px' },
  { value: '12', label: '48px' },
  { value: '16', label: '64px' },
  { value: '20', label: '80px' },
  { value: '24', label: '96px' },
  { value: '32', label: '128px' },
  { value: '40', label: '160px' },
  { value: '48', label: '192px' },
  { value: '56', label: '224px' },
  { value: '64', label: '256px' },
  { value: '72', label: '288px' },
  { value: '80', label: '320px' },
  { value: '96', label: '384px' },
];

const MAX_WIDTH_OPTIONS = [
  { value: '', label: 'None' },
  { value: 'xs', label: '320px' },
  { value: 'sm', label: '384px' },
  { value: 'md', label: '448px' },
  { value: 'lg', label: '512px' },
  { value: 'xl', label: '576px' },
  { value: '2xl', label: '672px' },
  { value: '3xl', label: '768px' },
  { value: '4xl', label: '896px' },
  { value: '5xl', label: '1024px' },
  { value: '6xl', label: '1152px' },
  { value: '7xl', label: '1280px' },
  { value: 'full', label: '100%' },
  { value: 'prose', label: '65ch' },
  { value: 'screen-sm', label: '640px' },
  { value: 'screen-md', label: '768px' },
  { value: 'screen-lg', label: '1024px' },
  { value: 'screen-xl', label: '1280px' },
  { value: 'screen-2xl', label: '1536px' },
];

export function SizeSection({ currentClasses, computedStyle, onUpdate }: SectionProps) {
  const getValue = (prefix: string) => extractClassValue(currentClasses, prefix) || '';

  const handleChange = (prefix: string, value: string) => {
    const toRemove = removeClassesWithPrefix(currentClasses, prefix);
    onUpdate({
      remove: toRemove,
      add: value ? [`${prefix}-${value}`] : [],
    });
  };

  return (
    <>
      <SectionWrapper title="Width">
        <Row label="Width">
          <Select
            value={getValue('w')}
            options={WIDTH_OPTIONS}
            onChange={(v) => handleChange('w', v)}
          />
        </Row>
        <Row label="Fixed">
          <select
            className="mowse-select"
            value={getValue('w')}
            onChange={(e) => handleChange('w', e.target.value)}
          >
            <option value="">—</option>
            {SIZE_SCALE.map(s => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </Row>
        <Row label="Min Width">
          <Select
            value={getValue('min-w')}
            options={[{ value: '', label: 'None' }, ...WIDTH_OPTIONS.slice(1)]}
            onChange={(v) => handleChange('min-w', v)}
          />
        </Row>
        <Row label="Max Width">
          <Select
            value={getValue('max-w')}
            options={MAX_WIDTH_OPTIONS}
            onChange={(v) => handleChange('max-w', v)}
          />
        </Row>
      </SectionWrapper>

      <SectionWrapper title="Height">
        <Row label="Height">
          <Select
            value={getValue('h')}
            options={HEIGHT_OPTIONS}
            onChange={(v) => handleChange('h', v)}
          />
        </Row>
        <Row label="Fixed">
          <select
            className="mowse-select"
            value={getValue('h')}
            onChange={(e) => handleChange('h', e.target.value)}
          >
            <option value="">—</option>
            {SIZE_SCALE.map(s => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </Row>
        <Row label="Min Height">
          <Select
            value={getValue('min-h')}
            options={[{ value: '', label: 'None' }, { value: 'full', label: '100%' }, { value: 'screen', label: '100vh' }]}
            onChange={(v) => handleChange('min-h', v)}
          />
        </Row>
        <Row label="Max Height">
          <Select
            value={getValue('max-h')}
            options={[{ value: '', label: 'None' }, { value: 'full', label: '100%' }, { value: 'screen', label: '100vh' }]}
            onChange={(v) => handleChange('max-h', v)}
          />
        </Row>
      </SectionWrapper>

      <SectionWrapper title="Overflow">
        <Row label="Overflow">
          <Select
            value={getValue('overflow') || 'visible'}
            options={[
              { value: '', label: 'Visible' },
              { value: 'hidden', label: 'Hidden' },
              { value: 'scroll', label: 'Scroll' },
              { value: 'auto', label: 'Auto' },
            ]}
            onChange={(v) => handleChange('overflow', v)}
          />
        </Row>
      </SectionWrapper>
    </>
  );
}
