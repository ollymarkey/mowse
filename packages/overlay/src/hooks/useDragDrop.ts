import { useState, useCallback, useRef, useEffect } from 'react';
import { hasMowseAttributes, getSourceLocation, type SourceLocation } from '@mowse/shared';

export interface DropTarget {
  element: HTMLElement;
  position: 'before' | 'after';
}

interface DragDropState {
  isDragging: boolean;
  draggedElement: HTMLElement | null;
  dropTarget: DropTarget | null;
  siblings: HTMLElement[];
}

export function useDragDrop() {
  const [state, setState] = useState<DragDropState>({
    isDragging: false,
    draggedElement: null,
    dropTarget: null,
    siblings: [],
  });

  // Store siblings in a ref to avoid stale closure issues
  const siblingsRef = useRef<HTMLElement[]>([]);

  /**
   * Find all sibling elements that have mowse attributes
   */
  const findSiblings = useCallback((element: HTMLElement): HTMLElement[] => {
    const parent = element.parentElement;
    if (!parent) return [];

    const siblings: HTMLElement[] = [];
    for (let i = 0; i < parent.children.length; i++) {
      const child = parent.children[i] as HTMLElement;
      // Include siblings with mowse attributes (but not the element itself for display purposes)
      if (hasMowseAttributes(child)) {
        siblings.push(child);
      }
    }
    return siblings;
  }, []);

  /**
   * Start a drag operation
   */
  const startDrag = useCallback((element: HTMLElement) => {
    const siblings = findSiblings(element);
    siblingsRef.current = siblings;

    console.log('[mowse] Starting drag', {
      element: element.tagName,
      siblingsCount: siblings.length,
    });

    setState({
      isDragging: true,
      draggedElement: element,
      dropTarget: null,
      siblings,
    });
  }, [findSiblings]);

  /**
   * Update the drop target based on mouse position
   */
  const updateDropTarget = useCallback((clientY: number, clientX: number) => {
    const siblings = siblingsRef.current;
    const draggedElement = state.draggedElement;

    if (!draggedElement || siblings.length < 2) {
      return;
    }

    let closestSibling: HTMLElement | null = null;
    let closestPosition: 'before' | 'after' = 'after';
    let closestDistance = Infinity;

    for (const sibling of siblings) {
      // Skip the dragged element itself
      if (sibling === draggedElement) continue;

      const rect = sibling.getBoundingClientRect();
      const midY = rect.top + rect.height / 2;

      // Calculate distance to the midpoint
      const distance = Math.abs(clientY - midY);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestSibling = sibling;
        // If mouse is above midpoint, insert before; otherwise after
        closestPosition = clientY < midY ? 'before' : 'after';
      }
    }

    if (closestSibling) {
      setState(prev => ({
        ...prev,
        dropTarget: {
          element: closestSibling!,
          position: closestPosition,
        },
      }));
    }
  }, [state.draggedElement]);

  /**
   * End the drag operation and return the result
   */
  const endDrag = useCallback((): {
    source: SourceLocation;
    target: SourceLocation;
    position: 'before' | 'after';
  } | null => {
    const { draggedElement, dropTarget } = state;

    if (!draggedElement || !dropTarget) {
      console.log('[mowse] No valid drop target');
      return null;
    }

    // Check if we're dropping on ourselves (no-op)
    if (dropTarget.element === draggedElement) {
      console.log('[mowse] Dropping on self, ignoring');
      return null;
    }

    const sourceLocation = getSourceLocation(draggedElement);
    const targetLocation = getSourceLocation(dropTarget.element);

    if (!sourceLocation || !targetLocation) {
      console.log('[mowse] Missing source locations');
      return null;
    }

    // Check if already in the correct position
    const parent = draggedElement.parentElement;
    if (parent) {
      const children = Array.from(parent.children);
      const sourceIndex = children.indexOf(draggedElement);
      const targetIndex = children.indexOf(dropTarget.element);

      // If moving before and already right before target, or after and already right after
      if (
        (dropTarget.position === 'before' && sourceIndex === targetIndex - 1) ||
        (dropTarget.position === 'after' && sourceIndex === targetIndex + 1)
      ) {
        console.log('[mowse] Already in correct position');
        return null;
      }
    }

    console.log('[mowse] End drag', {
      source: sourceLocation,
      target: targetLocation,
      position: dropTarget.position,
    });

    return {
      source: sourceLocation,
      target: targetLocation,
      position: dropTarget.position,
    };
  }, [state.draggedElement, state.dropTarget]);

  /**
   * Cancel the drag operation
   */
  const cancelDrag = useCallback(() => {
    console.log('[mowse] Canceling drag');
    siblingsRef.current = [];
    setState({
      isDragging: false,
      draggedElement: null,
      dropTarget: null,
      siblings: [],
    });
  }, []);

  /**
   * Reset state after a completed drag
   */
  const resetDrag = useCallback(() => {
    siblingsRef.current = [];
    setState({
      isDragging: false,
      draggedElement: null,
      dropTarget: null,
      siblings: [],
    });
  }, []);

  return {
    isDragging: state.isDragging,
    draggedElement: state.draggedElement,
    dropTarget: state.dropTarget,
    siblings: state.siblings,
    startDrag,
    updateDropTarget,
    endDrag,
    cancelDrag,
    resetDrag,
  };
}
