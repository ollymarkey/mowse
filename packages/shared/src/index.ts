// Mowse Shared Types and Protocol

export const MOWSE_PORT = 4567;
export const MOWSE_WS_URL = `ws://localhost:${MOWSE_PORT}`;

// Data attributes injected by Babel plugin
export const MOWSE_ATTR_FILE = 'data-mowse-file';
export const MOWSE_ATTR_LINE = 'data-mowse-line';
export const MOWSE_ATTR_COLUMN = 'data-mowse-column';

// Element location in source code
export interface SourceLocation {
  file: string;
  line: number;
  column: number;
}

// Client -> Server messages
export type ClientMessage =
  | { type: 'GET_ELEMENT_INFO'; payload: SourceLocation }
  | { type: 'UPDATE_CLASSES'; payload: UpdateClassesPayload }
  | { type: 'REORDER_ELEMENT'; payload: ReorderElementPayload }
  | { type: 'PING' };

export interface UpdateClassesPayload extends SourceLocation {
  classes: string;
}

// Payload for reordering elements among siblings
export interface ReorderElementPayload {
  source: SourceLocation;       // Element being moved
  target: SourceLocation;       // Sibling to position relative to
  position: 'before' | 'after'; // Insert before or after target
}

// Server -> Client messages
export type ServerMessage =
  | { type: 'ELEMENT_INFO'; payload: ElementInfo }
  | { type: 'UPDATE_SUCCESS'; payload: { file: string } }
  | { type: 'UPDATE_ERROR'; payload: { error: string } }
  | { type: 'FILE_CHANGED'; payload: { file: string } }
  | { type: 'PONG' };

export interface ElementInfo {
  file: string;
  line: number;
  column: number;
  tagName: string;
  className: string | null;
  sourceCode: string;
}

// Helper to check if an element has mowse attributes
export function hasMowseAttributes(element: Element): boolean {
  return (
    element.hasAttribute(MOWSE_ATTR_FILE) &&
    element.hasAttribute(MOWSE_ATTR_LINE) &&
    element.hasAttribute(MOWSE_ATTR_COLUMN)
  );
}

// Helper to get source location from element
export function getSourceLocation(element: Element): SourceLocation | null {
  const file = element.getAttribute(MOWSE_ATTR_FILE);
  const line = element.getAttribute(MOWSE_ATTR_LINE);
  const column = element.getAttribute(MOWSE_ATTR_COLUMN);

  if (!file || !line || !column) {
    return null;
  }

  return {
    file,
    line: parseInt(line, 10),
    column: parseInt(column, 10),
  };
}
