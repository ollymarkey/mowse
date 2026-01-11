import { useState, useCallback } from 'react';

export function useElementSelection() {
  const [selectedElement, setSelectedElement] = useState<HTMLElement | null>(null);
  const [hoveredElement, setHoveredElement] = useState<HTMLElement | null>(null);

  const selectElement = useCallback((element: HTMLElement | null) => {
    setSelectedElement(element);
  }, []);

  const hoverElement = useCallback((element: HTMLElement | null) => {
    setHoveredElement(element);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedElement(null);
    setHoveredElement(null);
  }, []);

  return {
    selectedElement,
    hoveredElement,
    selectElement,
    hoverElement,
    clearSelection,
  };
}
