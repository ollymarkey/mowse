// src/index.ts
var MOWSE_PORT = 4567;
var MOWSE_WS_URL = `ws://localhost:${MOWSE_PORT}`;
var MOWSE_ATTR_FILE = "data-mowse-file";
var MOWSE_ATTR_LINE = "data-mowse-line";
var MOWSE_ATTR_COLUMN = "data-mowse-column";
function hasMowseAttributes(element) {
  return element.hasAttribute(MOWSE_ATTR_FILE) && element.hasAttribute(MOWSE_ATTR_LINE) && element.hasAttribute(MOWSE_ATTR_COLUMN);
}
function getSourceLocation(element) {
  const file = element.getAttribute(MOWSE_ATTR_FILE);
  const line = element.getAttribute(MOWSE_ATTR_LINE);
  const column = element.getAttribute(MOWSE_ATTR_COLUMN);
  if (!file || !line || !column) {
    return null;
  }
  return {
    file,
    line: parseInt(line, 10),
    column: parseInt(column, 10)
  };
}
export {
  MOWSE_ATTR_COLUMN,
  MOWSE_ATTR_FILE,
  MOWSE_ATTR_LINE,
  MOWSE_PORT,
  MOWSE_WS_URL,
  getSourceLocation,
  hasMowseAttributes
};
