import React, { useState, useEffect, useCallback } from 'react';
import { SelectionBox } from './SelectionBox';
import { PropertyPanel } from './PropertyPanel';
import { DropIndicator } from './DropIndicator';
import { useElementSelection } from '../hooks/useElementSelection';
import { useWebSocket } from '../hooks/useWebSocket';
import { useDragDrop } from '../hooks/useDragDrop';
import { MOWSE_WS_URL } from '@mowse/shared';

export function Overlay() {
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const {
    selectedElement,
    hoveredElement,
    selectElement,
    hoverElement,
    clearSelection,
  } = useElementSelection();

  const { send, lastMessage, isConnected } = useWebSocket(MOWSE_WS_URL);

  const {
    isDragging,
    draggedElement,
    dropTarget,
    startDrag,
    updateDropTarget,
    endDrag,
    cancelDrag,
    resetDrag,
  } = useDragDrop();

  // Toggle overlay with keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+Shift+E (Mac) or Ctrl+Shift+E (Windows)
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        setIsActive((prev) => !prev);
      }

      // Escape to cancel drag, deselect, or deactivate
      if (e.key === 'Escape') {
        if (isDragging) {
          cancelDrag();
        } else if (selectedElement) {
          clearSelection();
        } else if (isActive) {
          setIsActive(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, selectedElement, isDragging, clearSelection, cancelDrag]);

  // Handle server messages
  useEffect(() => {
    if (!lastMessage) return;

    switch (lastMessage.type) {
      case 'UPDATE_SUCCESS':
        showStatus('Classes updated', 'success');
        break;
      case 'UPDATE_ERROR':
        showStatus(lastMessage.payload.error, 'error');
        break;
    }
  }, [lastMessage]);

  const showStatus = useCallback((message: string, type: 'success' | 'error') => {
    setStatus({ message, type });
    setTimeout(() => setStatus(null), 2000);
  }, []);

  const handleClassChange = useCallback(
    (newClasses: string) => {
      if (!selectedElement) return;

      const file = selectedElement.getAttribute('data-mowse-file');
      const line = selectedElement.getAttribute('data-mowse-line');
      const column = selectedElement.getAttribute('data-mowse-column');

      if (!file || !line || !column) return;

      // Update DOM immediately for instant feedback
      selectedElement.className = newClasses;

      // Send to server to persist
      send({
        type: 'UPDATE_CLASSES',
        payload: {
          file,
          line: parseInt(line, 10),
          column: parseInt(column, 10),
          classes: newClasses,
        },
      });
    },
    [selectedElement, send]
  );

  // Handle drag start from SelectionBox
  const handleDragStart = useCallback((element: HTMLElement) => {
    startDrag(element);
  }, [startDrag]);

  // Handle mouse move during drag
  const handleDragMove = useCallback((e: React.MouseEvent) => {
    if (isDragging) {
      updateDropTarget(e.clientY, e.clientX);
    }
  }, [isDragging, updateDropTarget]);

  // Handle drop to complete reorder
  const handleDrop = useCallback(() => {
    if (!isDragging) return;

    const result = endDrag();

    if (result) {
      // Send reorder message to server
      send({
        type: 'REORDER_ELEMENT',
        payload: {
          source: result.source,
          target: result.target,
          position: result.position,
        },
      });
      showStatus('Element reordered', 'success');
    }

    resetDrag();
  }, [isDragging, endDrag, send, resetDrag, showStatus]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isActive) return;

      // Get element under cursor, excluding our overlay elements
      const elements = document.elementsFromPoint(e.clientX, e.clientY);
      const target = elements.find(
        (el) =>
          el.hasAttribute('data-mowse-file') &&
          !el.closest('#mowse-overlay-root')
      ) as HTMLElement | undefined;

      hoverElement(target || null);
    },
    [isActive, hoverElement]
  );

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      if (!isActive) return;

      e.preventDefault();
      e.stopPropagation();

      const elements = document.elementsFromPoint(e.clientX, e.clientY);
      const target = elements.find(
        (el) =>
          el.hasAttribute('data-mowse-file') &&
          !el.closest('#mowse-overlay-root')
      ) as HTMLElement | undefined;

      if (target) {
        selectElement(target);
      }
    },
    [isActive, selectElement]
  );

  return (
    <div className={`mowse-overlay ${isActive ? 'active' : ''}`}>
      {/* Click capture layer */}
      {isActive && (
        <div
          className="mowse-click-capture"
          onMouseMove={handleMouseMove}
          onClick={handleClick}
        />
      )}

      {/* Hover highlight */}
      {isActive && hoveredElement && hoveredElement !== selectedElement && !isDragging && (
        <SelectionBox element={hoveredElement} type="hover" />
      )}

      {/* Selection highlight with drag handle */}
      {selectedElement && (
        <SelectionBox
          element={selectedElement}
          type="selected"
          onDragStart={handleDragStart}
          isDragging={isDragging && draggedElement === selectedElement}
        />
      )}

      {/* Drop indicator showing where element will be placed */}
      {isDragging && dropTarget && (
        <DropIndicator
          targetElement={dropTarget.element}
          position={dropTarget.position}
        />
      )}

      {/* Drag layer - captures mouse events during drag */}
      {isDragging && (
        <div
          className="mowse-drag-layer"
          onMouseMove={handleDragMove}
          onMouseUp={handleDrop}
        />
      )}

      {/* Property panel */}
      {selectedElement && (
        <PropertyPanel
          element={selectedElement}
          onClassChange={handleClassChange}
          onClose={clearSelection}
        />
      )}

      {/* Status toast */}
      {status && (
        <div className={`mowse-status visible ${status.type}`}>
          {status.message}
        </div>
      )}

      {/* Toggle hint */}
      {!isActive && (
        <div className="mowse-toggle-hint" onClick={() => setIsActive(true)}>
          Mowse {isConnected ? '●' : '○'}
          <span className="mowse-kbd">⌘⇧E</span>
        </div>
      )}
    </div>
  );
}
