import React, { useEffect, useState, useCallback } from 'react';

interface SelectionBoxProps {
  element: HTMLElement;
  type: 'hover' | 'selected';
  onDragStart?: (element: HTMLElement) => void;
  isDragging?: boolean;
}

export function SelectionBox({ element, type, onDragStart, isDragging }: SelectionBoxProps) {
  const [rect, setRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    const updateRect = () => {
      setRect(element.getBoundingClientRect());
    };

    updateRect();

    // Update on scroll and resize
    window.addEventListener('scroll', updateRect, true);
    window.addEventListener('resize', updateRect);

    // ResizeObserver for element size changes
    const resizeObserver = new ResizeObserver(updateRect);
    resizeObserver.observe(element);

    // MutationObserver for style/class changes
    const mutationObserver = new MutationObserver(updateRect);
    mutationObserver.observe(element, {
      attributes: true,
      attributeFilter: ['class', 'style'],
    });

    return () => {
      window.removeEventListener('scroll', updateRect, true);
      window.removeEventListener('resize', updateRect);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [element]);

  const handleDragHandleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onDragStart) {
      onDragStart(element);
    }
  }, [element, onDragStart]);

  if (!rect) return null;

  const isSelected = type === 'selected';
  const tagName = element.tagName.toLowerCase();
  const file = element.getAttribute('data-mowse-file') || '';
  const shortFile = file.split('/').pop() || file;

  // Check if element has siblings (for showing drag handle)
  const hasSiblings = element.parentElement && element.parentElement.children.length > 1;

  return (
    <>
      {/* Selection box */}
      <div
        className={`mowse-selection-box ${type} ${isDragging ? 'dragging' : ''}`}
        style={{
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
        }}
      >
        {/* Drag handle - only show for selected elements with siblings */}
        {isSelected && hasSiblings && onDragStart && (
          <div
            className={`mowse-drag-handle ${isDragging ? 'dragging' : ''}`}
            onMouseDown={handleDragHandleMouseDown}
            title="Drag to reorder"
          >
            <div className="mowse-drag-handle-icon">
              <span /><span />
              <span /><span />
              <span /><span />
            </div>
          </div>
        )}
      </div>

      {/* Element label */}
      <div
        className={`mowse-element-label ${type}`}
        style={{
          left: rect.left,
          top: Math.max(0, rect.top - 22),
        }}
      >
        {tagName}
        {isSelected && ` · ${shortFile}`}
      </div>
    </>
  );
}
