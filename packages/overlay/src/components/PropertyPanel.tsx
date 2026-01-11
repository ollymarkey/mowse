import React, { useState, useMemo, useCallback } from 'react';
import { parseClasses, updateClasses } from '../utils/tailwind';
import { SpacingSection } from './panels/SpacingSection';
import { SizeSection } from './panels/SizeSection';
import { LayoutSection } from './panels/LayoutSection';
import { TypographySection } from './panels/TypographySection';
import { BackgroundSection } from './panels/BackgroundSection';
import { BorderSection } from './panels/BorderSection';
import { EffectsSection } from './panels/EffectsSection';

interface PropertyPanelProps {
  element: HTMLElement;
  onClassChange: (newClasses: string) => void;
  onClose: () => void;
}

type TabId = 'layout' | 'spacing' | 'size' | 'typography' | 'style';

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'layout', label: 'Layout', icon: '⊞' },
  { id: 'spacing', label: 'Spacing', icon: '☐' },
  { id: 'size', label: 'Size', icon: '↔' },
  { id: 'typography', label: 'Type', icon: 'T' },
  { id: 'style', label: 'Style', icon: '◐' },
];

export function PropertyPanel({ element, onClassChange, onClose }: PropertyPanelProps) {
  const [activeTab, setActiveTab] = useState<TabId>('layout');
  const [showRawClasses, setShowRawClasses] = useState(false);
  const [rawInput, setRawInput] = useState('');

  const currentClasses = element.className || '';
  const computedStyle = useMemo(() => window.getComputedStyle(element), [element]);

  const handleUpdateClasses = useCallback(
    (updates: { add?: string[]; remove?: string[] }) => {
      const newClasses = updateClasses(currentClasses, updates);
      onClassChange(newClasses);
    },
    [currentClasses, onClassChange]
  );

  const handleRawAdd = useCallback(() => {
    if (rawInput.trim()) {
      handleUpdateClasses({ add: rawInput.trim().split(/\s+/) });
      setRawInput('');
    }
  }, [rawInput, handleUpdateClasses]);

  const tagName = element.tagName.toLowerCase();
  const file = element.getAttribute('data-mowse-file') || '';
  const line = element.getAttribute('data-mowse-line') || '';

  return (
    <div className="mowse-panel" onClick={(e) => e.stopPropagation()}>
      {/* Header */}
      <div className="mowse-panel-header">
        <div>
          <div className="mowse-panel-title">&lt;{tagName}&gt;</div>
          <div className="mowse-panel-subtitle">{file}:{line}</div>
        </div>
        <button className="mowse-panel-close" onClick={onClose}>✕</button>
      </div>

      {/* Tabs */}
      <div className="mowse-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`mowse-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            title={tab.label}
          >
            <span className="mowse-tab-icon">{tab.icon}</span>
            <span className="mowse-tab-label">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="mowse-panel-content">
        {activeTab === 'layout' && (
          <LayoutSection
            currentClasses={currentClasses}
            computedStyle={computedStyle}
            onUpdate={handleUpdateClasses}
          />
        )}

        {activeTab === 'spacing' && (
          <SpacingSection
            currentClasses={currentClasses}
            computedStyle={computedStyle}
            onUpdate={handleUpdateClasses}
          />
        )}

        {activeTab === 'size' && (
          <SizeSection
            currentClasses={currentClasses}
            computedStyle={computedStyle}
            onUpdate={handleUpdateClasses}
          />
        )}

        {activeTab === 'typography' && (
          <TypographySection
            currentClasses={currentClasses}
            computedStyle={computedStyle}
            onUpdate={handleUpdateClasses}
          />
        )}

        {activeTab === 'style' && (
          <>
            <BackgroundSection
              currentClasses={currentClasses}
              computedStyle={computedStyle}
              onUpdate={handleUpdateClasses}
            />
            <BorderSection
              currentClasses={currentClasses}
              computedStyle={computedStyle}
              onUpdate={handleUpdateClasses}
            />
            <EffectsSection
              currentClasses={currentClasses}
              computedStyle={computedStyle}
              onUpdate={handleUpdateClasses}
            />
          </>
        )}
      </div>

      {/* Raw class toggle */}
      <div className="mowse-panel-footer">
        <button
          className="mowse-raw-toggle"
          onClick={() => setShowRawClasses(!showRawClasses)}
        >
          {showRawClasses ? '▼' : '▶'} Raw Classes
        </button>

        {showRawClasses && (
          <div className="mowse-raw-section">
            <div className="mowse-raw-classes">
              {currentClasses.split(/\s+/).filter(Boolean).map((cls, i) => (
                <span key={i} className="mowse-class-tag">
                  {cls}
                  <button
                    className="mowse-class-remove"
                    onClick={() => handleUpdateClasses({ remove: [cls] })}
                  >×</button>
                </span>
              ))}
            </div>
            <div className="mowse-raw-input-row">
              <input
                type="text"
                className="mowse-class-input"
                placeholder="Add class..."
                value={rawInput}
                onChange={(e) => setRawInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleRawAdd()}
              />
              <button className="mowse-add-btn" onClick={handleRawAdd}>+</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
