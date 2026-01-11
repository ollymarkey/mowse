import React from 'react';
import { SectionProps, SectionWrapper, extractClassValue, removeClassesWithPrefix, SPACING_SCALE } from './shared';

export function SpacingSection({ currentClasses, computedStyle, onUpdate }: SectionProps) {
  // Get current spacing values
  const getValue = (prefix: string) => extractClassValue(currentClasses, prefix) || '';

  const handleSpacingChange = (prefix: string, value: string) => {
    const toRemove = removeClassesWithPrefix(currentClasses, prefix);
    onUpdate({
      remove: toRemove,
      add: value && value !== '0' ? [`${prefix}-${value}`] : [],
    });
  };

  // Spacing input component
  const SpacingInput = ({ prefix, position }: { prefix: string; position: string }) => {
    const value = getValue(prefix);
    const displayValue = value || '0';

    const cycleValue = (direction: 1 | -1) => {
      const currentIndex = SPACING_SCALE.findIndex(s => s.value === (value || '0'));
      const newIndex = Math.max(0, Math.min(SPACING_SCALE.length - 1, currentIndex + direction));
      handleSpacingChange(prefix, SPACING_SCALE[newIndex].value);
    };

    return (
      <div className={`mowse-spacing-input ${position}`}>
        <input
          type="text"
          value={displayValue}
          onChange={(e) => handleSpacingChange(prefix, e.target.value)}
          onWheel={(e) => {
            e.preventDefault();
            cycleValue(e.deltaY > 0 ? -1 : 1);
          }}
          title={`${prefix}: ${displayValue}`}
        />
      </div>
    );
  };

  return (
    <SectionWrapper title="Spacing">
      {/* Visual box model */}
      <div className="mowse-box-model">
        {/* Margin layer */}
        <div className="mowse-box-margin">
          <div className="mowse-box-label margin-label">margin</div>
          <SpacingInput prefix="mt" position="top" />
          <SpacingInput prefix="mr" position="right" />
          <SpacingInput prefix="mb" position="bottom" />
          <SpacingInput prefix="ml" position="left" />

          {/* Padding layer */}
          <div className="mowse-box-padding">
            <div className="mowse-box-label padding-label">padding</div>
            <SpacingInput prefix="pt" position="top" />
            <SpacingInput prefix="pr" position="right" />
            <SpacingInput prefix="pb" position="bottom" />
            <SpacingInput prefix="pl" position="left" />

            {/* Content */}
            <div className="mowse-box-content">
              content
            </div>
          </div>
        </div>
      </div>

      {/* Quick spacing controls */}
      <div className="mowse-spacing-quick">
        <div className="mowse-spacing-row">
          <label>All Padding</label>
          <select
            value={getValue('p')}
            onChange={(e) => {
              // Remove individual padding classes
              const toRemove = [
                ...removeClassesWithPrefix(currentClasses, 'p'),
                ...removeClassesWithPrefix(currentClasses, 'px'),
                ...removeClassesWithPrefix(currentClasses, 'py'),
                ...removeClassesWithPrefix(currentClasses, 'pt'),
                ...removeClassesWithPrefix(currentClasses, 'pr'),
                ...removeClassesWithPrefix(currentClasses, 'pb'),
                ...removeClassesWithPrefix(currentClasses, 'pl'),
              ];
              onUpdate({
                remove: [...new Set(toRemove)],
                add: e.target.value ? [`p-${e.target.value}`] : [],
              });
            }}
          >
            <option value="">—</option>
            {SPACING_SCALE.slice(0, 20).map(s => (
              <option key={s.value} value={s.value}>{s.label} ({s.px}px)</option>
            ))}
          </select>
        </div>

        <div className="mowse-spacing-row">
          <label>All Margin</label>
          <select
            value={getValue('m')}
            onChange={(e) => {
              const toRemove = [
                ...removeClassesWithPrefix(currentClasses, 'm'),
                ...removeClassesWithPrefix(currentClasses, 'mx'),
                ...removeClassesWithPrefix(currentClasses, 'my'),
                ...removeClassesWithPrefix(currentClasses, 'mt'),
                ...removeClassesWithPrefix(currentClasses, 'mr'),
                ...removeClassesWithPrefix(currentClasses, 'mb'),
                ...removeClassesWithPrefix(currentClasses, 'ml'),
              ];
              onUpdate({
                remove: [...new Set(toRemove)],
                add: e.target.value ? [`m-${e.target.value}`] : [],
              });
            }}
          >
            <option value="">—</option>
            {SPACING_SCALE.slice(0, 20).map(s => (
              <option key={s.value} value={s.value}>{s.label} ({s.px}px)</option>
            ))}
          </select>
        </div>

        <div className="mowse-spacing-row">
          <label>Padding X</label>
          <select
            value={getValue('px')}
            onChange={(e) => {
              const toRemove = [
                ...removeClassesWithPrefix(currentClasses, 'px'),
                ...removeClassesWithPrefix(currentClasses, 'pl'),
                ...removeClassesWithPrefix(currentClasses, 'pr'),
              ];
              onUpdate({
                remove: [...new Set(toRemove)],
                add: e.target.value ? [`px-${e.target.value}`] : [],
              });
            }}
          >
            <option value="">—</option>
            {SPACING_SCALE.slice(0, 20).map(s => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>

        <div className="mowse-spacing-row">
          <label>Padding Y</label>
          <select
            value={getValue('py')}
            onChange={(e) => {
              const toRemove = [
                ...removeClassesWithPrefix(currentClasses, 'py'),
                ...removeClassesWithPrefix(currentClasses, 'pt'),
                ...removeClassesWithPrefix(currentClasses, 'pb'),
              ];
              onUpdate({
                remove: [...new Set(toRemove)],
                add: e.target.value ? [`py-${e.target.value}`] : [],
              });
            }}
          >
            <option value="">—</option>
            {SPACING_SCALE.slice(0, 20).map(s => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>
    </SectionWrapper>
  );
}
