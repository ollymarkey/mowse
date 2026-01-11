export const OVERLAY_STYLES = `
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .mowse-overlay {
    position: fixed;
    inset: 0;
    pointer-events: none;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
    font-size: 12px;
    line-height: 1.4;
    color: #1f2937;
  }

  .mowse-overlay.active {
    pointer-events: auto;
  }

  .mowse-click-capture {
    position: fixed;
    inset: 0;
    cursor: crosshair;
    background: transparent;
  }

  /* Selection Box */
  .mowse-selection-box {
    position: fixed;
    pointer-events: none;
    border: 2px solid #3b82f6;
    background: rgba(59, 130, 246, 0.1);
    z-index: 10000;
  }

  .mowse-selection-box.hover {
    border-color: #93c5fd;
    background: transparent;
  }

  .mowse-element-label {
    position: fixed;
    background: #3b82f6;
    color: white;
    font-size: 11px;
    font-weight: 500;
    padding: 2px 6px;
    border-radius: 2px;
    z-index: 10001;
    pointer-events: none;
    white-space: nowrap;
  }

  .mowse-element-label.hover {
    background: #60a5fa;
  }

  /* Panel */
  .mowse-panel {
    position: fixed;
    right: 16px;
    top: 16px;
    width: 300px;
    max-height: calc(100vh - 32px);
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.05);
    overflow: hidden;
    z-index: 10003;
    pointer-events: auto;
    display: flex;
    flex-direction: column;
  }

  .mowse-panel-header {
    padding: 12px 16px;
    border-bottom: 1px solid #e5e7eb;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #fafafa;
  }

  .mowse-panel-title {
    font-weight: 600;
    font-size: 13px;
    color: #111827;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
  }

  .mowse-panel-subtitle {
    font-size: 10px;
    color: #9ca3af;
    margin-top: 2px;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
  }

  .mowse-panel-close {
    background: none;
    border: none;
    cursor: pointer;
    color: #9ca3af;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 14px;
  }

  .mowse-panel-close:hover {
    background: #f3f4f6;
    color: #374151;
  }

  /* Tabs */
  .mowse-tabs {
    display: flex;
    border-bottom: 1px solid #e5e7eb;
    background: #fafafa;
    padding: 0 8px;
  }

  .mowse-tab {
    flex: 1;
    padding: 8px 4px;
    background: none;
    border: none;
    cursor: pointer;
    color: #6b7280;
    font-size: 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
    transition: all 0.15s;
  }

  .mowse-tab:hover {
    color: #374151;
    background: #f3f4f6;
  }

  .mowse-tab.active {
    color: #3b82f6;
    border-bottom-color: #3b82f6;
  }

  .mowse-tab-icon {
    font-size: 14px;
  }

  .mowse-tab-label {
    font-size: 9px;
    font-weight: 500;
  }

  /* Panel Content */
  .mowse-panel-content {
    flex: 1;
    overflow-y: auto;
    padding: 8px 0;
  }

  /* Section */
  .mowse-section {
    border-bottom: 1px solid #f3f4f6;
  }

  .mowse-section:last-child {
    border-bottom: none;
  }

  .mowse-section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 16px;
    background: none;
    border: none;
    width: 100%;
    cursor: pointer;
    font-size: 11px;
    font-weight: 600;
    color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .mowse-section-header:hover {
    background: #f9fafb;
  }

  .mowse-section-toggle {
    font-size: 10px;
    color: #9ca3af;
  }

  .mowse-section-content {
    padding: 4px 16px 12px;
  }

  /* Row */
  .mowse-row {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
  }

  .mowse-row:last-child {
    margin-bottom: 0;
  }

  .mowse-row-label {
    width: 70px;
    font-size: 11px;
    color: #6b7280;
    flex-shrink: 0;
  }

  .mowse-row-content {
    flex: 1;
    min-width: 0;
  }

  /* Button Group */
  .mowse-button-group {
    display: flex;
    background: #f3f4f6;
    border-radius: 6px;
    padding: 2px;
  }

  .mowse-button-group-btn {
    flex: 1;
    padding: 4px 6px;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 11px;
    color: #6b7280;
    border-radius: 4px;
    transition: all 0.15s;
  }

  .mowse-button-group-btn:hover {
    color: #374151;
  }

  .mowse-button-group-btn.active {
    background: white;
    color: #111827;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }

  /* Select */
  .mowse-select {
    width: 100%;
    padding: 6px 8px;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    font-size: 11px;
    color: #374151;
    background: white;
    cursor: pointer;
  }

  .mowse-select:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
  }

  /* Number Input */
  .mowse-number-input {
    display: flex;
    align-items: center;
    background: #f3f4f6;
    border-radius: 6px;
    overflow: hidden;
  }

  .mowse-number-input input {
    width: 40px;
    padding: 4px;
    border: none;
    background: none;
    text-align: center;
    font-size: 11px;
    color: #374151;
  }

  .mowse-number-input input:focus {
    outline: none;
  }

  .mowse-number-btn {
    padding: 4px 8px;
    background: none;
    border: none;
    cursor: pointer;
    color: #6b7280;
    font-size: 12px;
  }

  .mowse-number-btn:hover {
    background: #e5e7eb;
    color: #374151;
  }

  .mowse-number-unit {
    padding-right: 6px;
    font-size: 10px;
    color: #9ca3af;
  }

  /* Color Picker */
  .mowse-color-picker {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    max-height: 120px;
    overflow-y: auto;
    padding: 4px 0;
  }

  .mowse-color-swatch {
    width: 20px;
    height: 20px;
    border-radius: 4px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    cursor: pointer;
    transition: transform 0.1s;
  }

  .mowse-color-swatch:hover {
    transform: scale(1.15);
    z-index: 1;
  }

  .mowse-color-swatch.active {
    box-shadow: 0 0 0 2px #3b82f6;
  }

  .mowse-color-preview-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .mowse-color-preview {
    width: 24px;
    height: 24px;
    border-radius: 6px;
    border: 1px solid rgba(0, 0, 0, 0.1);
  }

  .mowse-color-name {
    font-size: 11px;
    color: #6b7280;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
  }

  .mowse-color-grid {
    padding: 0 16px 8px;
  }

  /* Box Model (Spacing) */
  .mowse-box-model {
    padding: 8px;
  }

  .mowse-box-margin {
    position: relative;
    background: #fef3c7;
    border: 1px dashed #f59e0b;
    border-radius: 8px;
    padding: 20px;
    min-height: 140px;
  }

  .mowse-box-padding {
    position: relative;
    background: #d1fae5;
    border: 1px dashed #10b981;
    border-radius: 6px;
    padding: 20px;
    min-height: 80px;
  }

  .mowse-box-content {
    background: #dbeafe;
    border: 1px dashed #3b82f6;
    border-radius: 4px;
    padding: 12px;
    text-align: center;
    font-size: 10px;
    color: #3b82f6;
    font-weight: 500;
  }

  .mowse-box-label {
    position: absolute;
    font-size: 9px;
    font-weight: 500;
    text-transform: uppercase;
  }

  .mowse-box-label.margin-label {
    top: 4px;
    left: 8px;
    color: #b45309;
  }

  .mowse-box-label.padding-label {
    top: 4px;
    left: 8px;
    color: #059669;
  }

  .mowse-spacing-input {
    position: absolute;
  }

  .mowse-spacing-input.top {
    top: 2px;
    left: 50%;
    transform: translateX(-50%);
  }

  .mowse-spacing-input.right {
    right: 2px;
    top: 50%;
    transform: translateY(-50%);
  }

  .mowse-spacing-input.bottom {
    bottom: 2px;
    left: 50%;
    transform: translateX(-50%);
  }

  .mowse-spacing-input.left {
    left: 2px;
    top: 50%;
    transform: translateY(-50%);
  }

  .mowse-spacing-input input {
    width: 28px;
    height: 18px;
    padding: 0 2px;
    border: 1px solid transparent;
    border-radius: 3px;
    background: rgba(255, 255, 255, 0.8);
    text-align: center;
    font-size: 10px;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
    color: #374151;
  }

  .mowse-spacing-input input:hover {
    border-color: rgba(0, 0, 0, 0.2);
  }

  .mowse-spacing-input input:focus {
    outline: none;
    border-color: #3b82f6;
    background: white;
  }

  /* Quick Spacing Controls */
  .mowse-spacing-quick {
    padding-top: 12px;
    border-top: 1px solid #e5e7eb;
    margin-top: 8px;
  }

  .mowse-spacing-row {
    display: flex;
    align-items: center;
    margin-bottom: 6px;
  }

  .mowse-spacing-row label {
    width: 80px;
    font-size: 11px;
    color: #6b7280;
  }

  .mowse-spacing-row select {
    flex: 1;
    padding: 4px 8px;
    border: 1px solid #e5e7eb;
    border-radius: 4px;
    font-size: 11px;
    background: white;
  }

  /* Panel Footer */
  .mowse-panel-footer {
    border-top: 1px solid #e5e7eb;
    padding: 8px 16px;
    background: #fafafa;
  }

  .mowse-raw-toggle {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 11px;
    color: #6b7280;
    padding: 4px 0;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .mowse-raw-toggle:hover {
    color: #374151;
  }

  .mowse-raw-section {
    margin-top: 8px;
  }

  .mowse-raw-classes {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-bottom: 8px;
  }

  .mowse-class-tag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 6px;
    background: #e5e7eb;
    border-radius: 4px;
    font-size: 10px;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
    color: #374151;
  }

  .mowse-class-remove {
    background: none;
    border: none;
    cursor: pointer;
    color: #9ca3af;
    padding: 0;
    font-size: 12px;
    line-height: 1;
  }

  .mowse-class-remove:hover {
    color: #ef4444;
  }

  .mowse-raw-input-row {
    display: flex;
    gap: 4px;
  }

  .mowse-class-input {
    flex: 1;
    padding: 6px 8px;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    font-size: 11px;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
  }

  .mowse-class-input:focus {
    outline: none;
    border-color: #3b82f6;
  }

  .mowse-add-btn {
    padding: 6px 12px;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 600;
  }

  .mowse-add-btn:hover {
    background: #2563eb;
  }

  /* Status Toast */
  .mowse-status {
    position: fixed;
    bottom: 16px;
    left: 50%;
    transform: translateX(-50%);
    background: #1f2937;
    color: white;
    padding: 8px 16px;
    border-radius: 6px;
    font-size: 12px;
    z-index: 10004;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.2s;
  }

  .mowse-status.visible {
    opacity: 1;
  }

  .mowse-status.success {
    background: #059669;
  }

  .mowse-status.error {
    background: #dc2626;
  }

  /* Toggle Hint */
  .mowse-toggle-hint {
    position: fixed;
    bottom: 16px;
    right: 16px;
    background: #1f2937;
    color: white;
    padding: 8px 12px;
    border-radius: 6px;
    font-size: 11px;
    z-index: 10004;
    pointer-events: auto;
    cursor: pointer;
    opacity: 0.8;
    transition: opacity 0.2s;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .mowse-toggle-hint:hover {
    opacity: 1;
  }

  .mowse-kbd {
    display: inline-block;
    padding: 2px 6px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
    font-size: 10px;
  }

  /* Scrollbar */
  .mowse-panel-content::-webkit-scrollbar {
    width: 6px;
  }

  .mowse-panel-content::-webkit-scrollbar-track {
    background: transparent;
  }

  .mowse-panel-content::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 3px;
  }

  .mowse-panel-content::-webkit-scrollbar-thumb:hover {
    background: #9ca3af;
  }

  /* Drag Handle */
  .mowse-drag-handle {
    position: absolute;
    left: -28px;
    top: 50%;
    transform: translateY(-50%);
    width: 22px;
    height: 22px;
    background: #3b82f6;
    border-radius: 4px;
    cursor: grab;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: auto;
    opacity: 0.9;
    transition: all 0.15s;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .mowse-drag-handle:hover {
    opacity: 1;
    background: #2563eb;
    transform: translateY(-50%) scale(1.05);
  }

  .mowse-drag-handle:active,
  .mowse-drag-handle.dragging {
    cursor: grabbing;
    background: #1d4ed8;
    transform: translateY(-50%) scale(0.95);
  }

  .mowse-drag-handle-icon {
    display: grid;
    grid-template-columns: repeat(2, 4px);
    gap: 2px;
    pointer-events: none;
  }

  .mowse-drag-handle-icon span {
    width: 4px;
    height: 4px;
    background: white;
    border-radius: 50%;
    opacity: 0.9;
  }

  /* Drop Indicator */
  .mowse-drop-indicator {
    position: fixed;
    height: 3px;
    background: #3b82f6;
    border-radius: 2px;
    z-index: 10002;
    pointer-events: none;
    box-shadow: 0 0 8px rgba(59, 130, 246, 0.6);
  }

  .mowse-drop-indicator::before,
  .mowse-drop-indicator::after {
    content: '';
    position: absolute;
    width: 10px;
    height: 10px;
    background: #3b82f6;
    border-radius: 50%;
    top: 50%;
    transform: translateY(-50%);
    box-shadow: 0 0 4px rgba(59, 130, 246, 0.4);
  }

  .mowse-drop-indicator::before {
    left: -5px;
  }

  .mowse-drop-indicator::after {
    right: -5px;
  }

  /* Drag Layer - captures mouse events during drag */
  .mowse-drag-layer {
    position: fixed;
    inset: 0;
    z-index: 10001;
    cursor: grabbing;
  }

  /* Dragging state for selection box */
  .mowse-selection-box.dragging {
    opacity: 0.5;
    border-style: dashed;
  }

  /* Sibling highlight during drag */
  .mowse-sibling-highlight {
    position: fixed;
    pointer-events: none;
    border: 1px dashed #94a3b8;
    background: rgba(148, 163, 184, 0.05);
    border-radius: 4px;
    z-index: 9999;
  }
`;
