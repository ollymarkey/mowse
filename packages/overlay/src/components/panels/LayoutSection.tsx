import React from 'react';
import { SectionProps, SectionWrapper, Row, ButtonGroup, Select, extractClassValue, removeClassesWithPrefix } from './shared';

const DISPLAY_OPTIONS = [
  { value: 'block', label: 'Block', icon: '▭' },
  { value: 'flex', label: 'Flex', icon: '⊟' },
  { value: 'grid', label: 'Grid', icon: '⊞' },
  { value: 'inline', label: 'Inline', icon: '—' },
  { value: 'inline-block', label: 'I-Block', icon: '▫' },
  { value: 'hidden', label: 'Hidden', icon: '✕' },
];

const FLEX_DIRECTION_OPTIONS = [
  { value: 'flex-row', label: 'Row', icon: '→' },
  { value: 'flex-row-reverse', label: 'Row Rev', icon: '←' },
  { value: 'flex-col', label: 'Column', icon: '↓' },
  { value: 'flex-col-reverse', label: 'Col Rev', icon: '↑' },
];

const JUSTIFY_OPTIONS = [
  { value: 'justify-start', label: 'Start', icon: '⊢' },
  { value: 'justify-center', label: 'Center', icon: '⊡' },
  { value: 'justify-end', label: 'End', icon: '⊣' },
  { value: 'justify-between', label: 'Between', icon: '⊢⊣' },
  { value: 'justify-around', label: 'Around', icon: '⋯' },
  { value: 'justify-evenly', label: 'Evenly', icon: '≡' },
];

const ALIGN_OPTIONS = [
  { value: 'items-start', label: 'Start', icon: '⊤' },
  { value: 'items-center', label: 'Center', icon: '⊡' },
  { value: 'items-end', label: 'End', icon: '⊥' },
  { value: 'items-stretch', label: 'Stretch', icon: '↕' },
  { value: 'items-baseline', label: 'Baseline', icon: '—' },
];

const FLEX_WRAP_OPTIONS = [
  { value: 'flex-nowrap', label: 'No Wrap', icon: '→' },
  { value: 'flex-wrap', label: 'Wrap', icon: '↩' },
  { value: 'flex-wrap-reverse', label: 'Wrap Rev', icon: '↪' },
];

const GAP_OPTIONS = [
  { value: '0', label: '0' },
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4' },
  { value: '5', label: '5' },
  { value: '6', label: '6' },
  { value: '8', label: '8' },
  { value: '10', label: '10' },
  { value: '12', label: '12' },
  { value: '16', label: '16' },
];

export function LayoutSection({ currentClasses, computedStyle, onUpdate }: SectionProps) {
  // Determine current display mode
  const getDisplay = () => {
    if (currentClasses.includes('hidden')) return 'hidden';
    if (currentClasses.includes('inline-block')) return 'inline-block';
    if (currentClasses.includes('inline-flex')) return 'inline-flex';
    if (currentClasses.includes('inline-grid')) return 'inline-grid';
    if (currentClasses.includes('inline')) return 'inline';
    if (currentClasses.includes('flex')) return 'flex';
    if (currentClasses.includes('grid')) return 'grid';
    if (currentClasses.includes('block')) return 'block';
    return '';
  };

  const getCurrentValue = (prefixes: string[]) => {
    for (const prefix of prefixes) {
      const classes = currentClasses.split(/\s+/);
      const match = classes.find(c => c.startsWith(prefix) || c === prefix);
      if (match) return match;
    }
    return '';
  };

  const handleDisplayChange = (value: string) => {
    const toRemove = ['block', 'flex', 'grid', 'inline', 'inline-block', 'inline-flex', 'inline-grid', 'hidden'];
    onUpdate({
      remove: toRemove,
      add: value ? [value] : [],
    });
  };

  const handleFlexDirectionChange = (value: string) => {
    const toRemove = removeClassesWithPrefix(currentClasses, 'flex-row').concat(
      removeClassesWithPrefix(currentClasses, 'flex-col')
    );
    onUpdate({
      remove: [...new Set(toRemove)],
      add: value ? [value] : [],
    });
  };

  const handleJustifyChange = (value: string) => {
    const toRemove = removeClassesWithPrefix(currentClasses, 'justify');
    onUpdate({
      remove: toRemove,
      add: value ? [value] : [],
    });
  };

  const handleAlignChange = (value: string) => {
    const toRemove = removeClassesWithPrefix(currentClasses, 'items');
    onUpdate({
      remove: toRemove,
      add: value ? [value] : [],
    });
  };

  const handleWrapChange = (value: string) => {
    const toRemove = removeClassesWithPrefix(currentClasses, 'flex-wrap').concat(
      removeClassesWithPrefix(currentClasses, 'flex-nowrap')
    );
    onUpdate({
      remove: [...new Set(toRemove)],
      add: value ? [value] : [],
    });
  };

  const handleGapChange = (value: string) => {
    const toRemove = removeClassesWithPrefix(currentClasses, 'gap');
    onUpdate({
      remove: toRemove,
      add: value && value !== '0' ? [`gap-${value}`] : [],
    });
  };

  const display = getDisplay();
  const isFlex = display === 'flex' || display === 'inline-flex';
  const isGrid = display === 'grid' || display === 'inline-grid';

  return (
    <>
      <SectionWrapper title="Display">
        <Row label="Display">
          <ButtonGroup
            value={display}
            options={DISPLAY_OPTIONS}
            onChange={handleDisplayChange}
          />
        </Row>
      </SectionWrapper>

      {isFlex && (
        <SectionWrapper title="Flexbox">
          <Row label="Direction">
            <ButtonGroup
              value={getCurrentValue(['flex-row', 'flex-col', 'flex-row-reverse', 'flex-col-reverse'])}
              options={FLEX_DIRECTION_OPTIONS}
              onChange={handleFlexDirectionChange}
            />
          </Row>
          <Row label="Justify">
            <ButtonGroup
              value={getCurrentValue(['justify-start', 'justify-center', 'justify-end', 'justify-between', 'justify-around', 'justify-evenly'])}
              options={JUSTIFY_OPTIONS}
              onChange={handleJustifyChange}
            />
          </Row>
          <Row label="Align">
            <ButtonGroup
              value={getCurrentValue(['items-start', 'items-center', 'items-end', 'items-stretch', 'items-baseline'])}
              options={ALIGN_OPTIONS}
              onChange={handleAlignChange}
            />
          </Row>
          <Row label="Wrap">
            <ButtonGroup
              value={getCurrentValue(['flex-nowrap', 'flex-wrap', 'flex-wrap-reverse'])}
              options={FLEX_WRAP_OPTIONS}
              onChange={handleWrapChange}
            />
          </Row>
          <Row label="Gap">
            <Select
              value={extractClassValue(currentClasses, 'gap') || '0'}
              options={GAP_OPTIONS.map(o => ({ value: o.value, label: o.label }))}
              onChange={handleGapChange}
            />
          </Row>
        </SectionWrapper>
      )}

      {isGrid && (
        <SectionWrapper title="Grid">
          <Row label="Gap">
            <Select
              value={extractClassValue(currentClasses, 'gap') || '0'}
              options={GAP_OPTIONS.map(o => ({ value: o.value, label: o.label }))}
              onChange={handleGapChange}
            />
          </Row>
        </SectionWrapper>
      )}
    </>
  );
}
