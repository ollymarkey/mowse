declare const MOWSE_PORT = 4567;
declare const MOWSE_WS_URL = "ws://localhost:4567";
declare const MOWSE_ATTR_FILE = "data-mowse-file";
declare const MOWSE_ATTR_LINE = "data-mowse-line";
declare const MOWSE_ATTR_COLUMN = "data-mowse-column";
interface SourceLocation {
    file: string;
    line: number;
    column: number;
}
type ClientMessage = {
    type: 'GET_ELEMENT_INFO';
    payload: SourceLocation;
} | {
    type: 'UPDATE_CLASSES';
    payload: UpdateClassesPayload;
} | {
    type: 'REORDER_ELEMENT';
    payload: ReorderElementPayload;
} | {
    type: 'PING';
};
interface UpdateClassesPayload extends SourceLocation {
    classes: string;
}
interface ReorderElementPayload {
    source: SourceLocation;
    target: SourceLocation;
    position: 'before' | 'after';
}
type ServerMessage = {
    type: 'ELEMENT_INFO';
    payload: ElementInfo;
} | {
    type: 'UPDATE_SUCCESS';
    payload: {
        file: string;
    };
} | {
    type: 'UPDATE_ERROR';
    payload: {
        error: string;
    };
} | {
    type: 'FILE_CHANGED';
    payload: {
        file: string;
    };
} | {
    type: 'PONG';
};
interface ElementInfo {
    file: string;
    line: number;
    column: number;
    tagName: string;
    className: string | null;
    sourceCode: string;
}
declare function hasMowseAttributes(element: Element): boolean;
declare function getSourceLocation(element: Element): SourceLocation | null;

export { type ClientMessage, type ElementInfo, MOWSE_ATTR_COLUMN, MOWSE_ATTR_FILE, MOWSE_ATTR_LINE, MOWSE_PORT, MOWSE_WS_URL, type ReorderElementPayload, type ServerMessage, type SourceLocation, type UpdateClassesPayload, getSourceLocation, hasMowseAttributes };
