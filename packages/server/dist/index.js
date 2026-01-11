#!/usr/bin/env bun

// src/index.ts
import { MOWSE_PORT } from "@mowse/shared";

// src/file-ops.ts
import * as recast from "recast";
import * as babelParser from "@babel/parser";
import path from "path";
import fs from "fs";
var PROJECT_ROOT = process.cwd();
var resolvedPaths = /* @__PURE__ */ new Map();
var requestCounter = 0;
function setProjectRoot(root) {
  PROJECT_ROOT = path.resolve(root);
  resolvedPaths.clear();
  console.log("[mowse] Project root set to:", PROJECT_ROOT);
}
function normalizePath(filePath) {
  if (process.platform === "win32") {
    return filePath.replace(/\//g, "\\");
  }
  return filePath;
}
function isAbsolutePath(filePath) {
  if (path.isAbsolute(filePath)) {
    return true;
  }
  if (/^[A-Za-z]:[\\/]/.test(filePath)) {
    return true;
  }
  return false;
}
function findFile(inputPath, requestId) {
  console.log(`[mowse] [#${requestId}] findFile called with: "${inputPath}"`);
  const normalizedPath = normalizePath(inputPath);
  console.log(`[mowse] [#${requestId}] Normalized for platform: "${normalizedPath}"`);
  console.log(`[mowse] [#${requestId}] Cache size: ${resolvedPaths.size}`);
  for (const cacheKey of [inputPath, normalizedPath]) {
    if (resolvedPaths.has(cacheKey)) {
      const cached = resolvedPaths.get(cacheKey);
      console.log(`[mowse] [#${requestId}] Cache hit for "${cacheKey}": ${cached}`);
      if (fs.existsSync(cached)) {
        console.log(`[mowse] [#${requestId}] \u2713 Cached file exists, returning: ${cached}`);
        return cached;
      }
      console.log(`[mowse] [#${requestId}] \u2717 Cached file no longer exists, clearing cache`);
      resolvedPaths.delete(cacheKey);
    }
  }
  if (isAbsolutePath(inputPath)) {
    console.log(`[mowse] [#${requestId}] Path is absolute, checking directly...`);
    if (fs.existsSync(normalizedPath)) {
      console.log(`[mowse] [#${requestId}] \u2713 Absolute path exists: ${normalizedPath}`);
      resolvedPaths.set(inputPath, normalizedPath);
      resolvedPaths.set(normalizedPath, normalizedPath);
      return normalizedPath;
    }
    if (inputPath !== normalizedPath && fs.existsSync(inputPath)) {
      console.log(`[mowse] [#${requestId}] \u2713 Original path exists: ${inputPath}`);
      resolvedPaths.set(inputPath, inputPath);
      return inputPath;
    }
    console.log(`[mowse] [#${requestId}] \u2717 Absolute path does not exist`);
  }
  const searchDirs = [
    PROJECT_ROOT,
    process.cwd(),
    // Common subdirectories where apps might be
    path.join(PROJECT_ROOT, "examples", "vite-app"),
    path.join(PROJECT_ROOT, "examples", "nextjs-app"),
    path.join(process.cwd(), ".."),
    path.join(process.cwd(), "..", "..")
  ];
  let parentDir = PROJECT_ROOT;
  for (let i = 0; i < 5; i++) {
    parentDir = path.dirname(parentDir);
    if (parentDir !== path.dirname(parentDir)) {
      searchDirs.push(parentDir);
    }
  }
  console.log(`[mowse] [#${requestId}] Searching ${searchDirs.length} directories for: ${inputPath}`);
  for (const dir of searchDirs) {
    const fullPath = path.resolve(dir, normalizedPath);
    const exists = fs.existsSync(fullPath);
    console.log(`[mowse] [#${requestId}]   ${exists ? "\u2713" : "\u2717"} ${fullPath}`);
    if (exists) {
      console.log(`[mowse] [#${requestId}] \u2713 Found! Caching: ${inputPath} -> ${fullPath}`);
      resolvedPaths.set(inputPath, fullPath);
      resolvedPaths.set(normalizedPath, fullPath);
      return fullPath;
    }
  }
  console.log(`[mowse] [#${requestId}] \u2717 File not found in any location: ${inputPath}`);
  return null;
}
var parser = {
  parse(source) {
    return babelParser.parse(source, {
      sourceType: "module",
      plugins: ["jsx", "typescript"],
      tokens: true
    });
  }
};
async function getElementInfo(location) {
  const reqId = ++requestCounter;
  console.log(`[mowse] [#${reqId}] === getElementInfo ===`);
  console.log(`[mowse] [#${reqId}] Location:`, JSON.stringify(location));
  const absolutePath = findFile(location.file, reqId);
  if (!absolutePath) {
    throw new Error(`File not found: ${location.file}`);
  }
  console.log(`[mowse] [#${reqId}] Reading file: ${absolutePath}`);
  const content = await Bun.file(absolutePath).text();
  console.log(`[mowse] [#${reqId}] File read successfully (${content.length} chars)`);
  const ast = recast.parse(content, { parser });
  let result = {
    file: location.file,
    line: location.line,
    column: location.column,
    tagName: "unknown",
    className: null,
    sourceCode: ""
  };
  recast.visit(ast, {
    visitJSXOpeningElement(nodePath) {
      const { loc } = nodePath.node;
      if (loc && loc.start.line === location.line && loc.start.column === location.column) {
        const node = nodePath.node;
        if (node.name.type === "JSXIdentifier") {
          result.tagName = node.name.name;
        } else if (node.name.type === "JSXMemberExpression") {
          result.tagName = recast.print(node.name).code;
        }
        const classNameAttr = node.attributes.find(
          (attr) => attr.type === "JSXAttribute" && attr.name.type === "JSXIdentifier" && attr.name.name === "className"
        );
        if (classNameAttr?.value) {
          if (classNameAttr.value.type === "StringLiteral") {
            result.className = classNameAttr.value.value;
          } else if (classNameAttr.value.type === "JSXExpressionContainer") {
            result.className = extractClassNameFromExpression(
              classNameAttr.value.expression
            );
          }
        }
        const parent = nodePath.parent;
        if (parent.node.type === "JSXElement") {
          result.sourceCode = recast.print(parent.node).code;
        } else {
          result.sourceCode = recast.print(nodePath.node).code;
        }
        return false;
      }
      this.traverse(nodePath);
    }
  });
  return result;
}
async function handleUpdateClasses(payload) {
  const reqId = ++requestCounter;
  console.log(`[mowse] [#${reqId}] ========================================`);
  console.log(`[mowse] [#${reqId}] === handleUpdateClasses START ===`);
  console.log(`[mowse] [#${reqId}] Payload:`, JSON.stringify(payload, null, 2));
  console.log(`[mowse] [#${reqId}] PROJECT_ROOT: ${PROJECT_ROOT}`);
  console.log(`[mowse] [#${reqId}] process.cwd(): ${process.cwd()}`);
  const absolutePath = findFile(payload.file, reqId);
  if (!absolutePath) {
    console.error(`[mowse] [#${reqId}] ERROR: File not found`);
    console.error(`[mowse] [#${reqId}] Payload file: ${payload.file}`);
    console.error(`[mowse] [#${reqId}] Searched in: ${PROJECT_ROOT} and parent directories`);
    console.error(`[mowse] [#${reqId}] Hint: Make sure to run the server from your project directory,`);
    console.error(`[mowse] [#${reqId}]       or use: bun run mowse-server --root /path/to/your/project`);
    throw new Error(`File not found: ${payload.file}`);
  }
  console.log(`[mowse] [#${reqId}] Found file at: ${absolutePath}`);
  if (!fs.existsSync(absolutePath)) {
    console.error(`[mowse] [#${reqId}] ERROR: File disappeared between findFile and read!`);
    throw new Error(`File disappeared: ${absolutePath}`);
  }
  console.log(`[mowse] [#${reqId}] Reading file: ${absolutePath}`);
  let content;
  try {
    content = await Bun.file(absolutePath).text();
    console.log(`[mowse] [#${reqId}] File read successfully (${content.length} chars)`);
  } catch (readError) {
    console.error(`[mowse] [#${reqId}] ERROR reading file:`, readError);
    throw readError;
  }
  console.log(`[mowse] [#${reqId}] Parsing AST...`);
  let ast;
  try {
    ast = recast.parse(content, { parser });
    console.log(`[mowse] [#${reqId}] AST parsed successfully`);
  } catch (parseError) {
    console.error(`[mowse] [#${reqId}] ERROR parsing AST:`, parseError);
    throw parseError;
  }
  let found = false;
  console.log(`[mowse] [#${reqId}] Searching for element at line ${payload.line}, column ${payload.column}...`);
  recast.visit(ast, {
    visitJSXOpeningElement(nodePath) {
      const { loc } = nodePath.node;
      if (loc && loc.start.line === payload.line && loc.start.column === payload.column) {
        console.log(`[mowse] [#${reqId}] \u2713 Found element at ${payload.line}:${payload.column}`);
        updateClassNameAttribute(nodePath.node, payload.classes);
        found = true;
        return false;
      }
      this.traverse(nodePath);
    }
  });
  if (!found) {
    console.error(`[mowse] [#${reqId}] ERROR: Element not found at specified location`);
    throw new Error(
      `Element not found at ${payload.file}:${payload.line}:${payload.column}`
    );
  }
  console.log(`[mowse] [#${reqId}] Generating output code...`);
  const output = recast.print(ast).code;
  console.log(`[mowse] [#${reqId}] Output code generated (${output.length} chars)`);
  console.log(`[mowse] [#${reqId}] Writing to file: ${absolutePath}`);
  try {
    await Bun.write(absolutePath, output);
    console.log(`[mowse] [#${reqId}] \u2713 File written successfully`);
  } catch (writeError) {
    console.error(`[mowse] [#${reqId}] ERROR writing file:`, writeError);
    throw writeError;
  }
  console.log(`[mowse] [#${reqId}] === handleUpdateClasses SUCCESS ===`);
  console.log(`[mowse] [#${reqId}] Updated ${payload.file}:${payload.line}`);
}
async function handleReorderElement(payload) {
  const reqId = ++requestCounter;
  console.log(`[mowse] [#${reqId}] ========================================`);
  console.log(`[mowse] [#${reqId}] === handleReorderElement START ===`);
  console.log(`[mowse] [#${reqId}] Payload:`, JSON.stringify(payload, null, 2));
  if (payload.source.file !== payload.target.file) {
    throw new Error("Cannot reorder elements across different files");
  }
  const absolutePath = findFile(payload.source.file, reqId);
  if (!absolutePath) {
    throw new Error(`File not found: ${payload.source.file}`);
  }
  console.log(`[mowse] [#${reqId}] Reading file: ${absolutePath}`);
  const content = await Bun.file(absolutePath).text();
  console.log(`[mowse] [#${reqId}] Parsing AST...`);
  const ast = recast.parse(content, { parser });
  let sourceElement = null;
  let sourceParent = null;
  let sourceIndex = -1;
  let targetElement = null;
  let targetParent = null;
  let targetIndex = -1;
  console.log(`[mowse] [#${reqId}] Searching for source element at ${payload.source.line}:${payload.source.column}`);
  console.log(`[mowse] [#${reqId}] Searching for target element at ${payload.target.line}:${payload.target.column}`);
  recast.visit(ast, {
    visitJSXElement(nodePath) {
      const openingElement = nodePath.node.openingElement;
      const loc = openingElement.loc;
      if (loc) {
        if (loc.start.line === payload.source.line && loc.start.column === payload.source.column) {
          console.log(`[mowse] [#${reqId}] \u2713 Found source element`);
          sourceElement = nodePath.node;
          const parent = nodePath.parent;
          console.log(`[mowse] [#${reqId}]   Parent type: ${parent?.node?.type}`);
          if (parent?.node?.type === "JSXElement") {
            sourceParent = parent.node;
            sourceIndex = sourceParent.children.indexOf(nodePath.node);
            console.log(`[mowse] [#${reqId}]   Source index in parent: ${sourceIndex}`);
            console.log(`[mowse] [#${reqId}]   Parent children count: ${sourceParent.children.length}`);
            console.log(`[mowse] [#${reqId}]   Children types: ${sourceParent.children.map((c) => c.type).join(", ")}`);
          } else if (parent?.node?.type === "JSXFragment") {
            sourceParent = parent.node;
            sourceIndex = sourceParent.children.indexOf(nodePath.node);
            console.log(`[mowse] [#${reqId}]   Source index in fragment: ${sourceIndex}`);
          } else {
            console.log(`[mowse] [#${reqId}]   WARNING: Parent is not JSXElement or JSXFragment`);
          }
        }
        if (loc.start.line === payload.target.line && loc.start.column === payload.target.column) {
          console.log(`[mowse] [#${reqId}] \u2713 Found target element`);
          targetElement = nodePath.node;
          const parent = nodePath.parent;
          console.log(`[mowse] [#${reqId}]   Parent type: ${parent?.node?.type}`);
          if (parent?.node?.type === "JSXElement") {
            targetParent = parent.node;
            targetIndex = targetParent.children.indexOf(nodePath.node);
            console.log(`[mowse] [#${reqId}]   Target index in parent: ${targetIndex}`);
          } else if (parent?.node?.type === "JSXFragment") {
            targetParent = parent.node;
            targetIndex = targetParent.children.indexOf(nodePath.node);
            console.log(`[mowse] [#${reqId}]   Target index in fragment: ${targetIndex}`);
          } else {
            console.log(`[mowse] [#${reqId}]   WARNING: Parent is not JSXElement or JSXFragment`);
          }
        }
      }
      this.traverse(nodePath);
    }
  });
  if (!sourceElement || !targetElement) {
    console.error(`[mowse] [#${reqId}] ERROR: Could not find source or target element`);
    console.error(`[mowse] [#${reqId}]   Source found: ${!!sourceElement}`);
    console.error(`[mowse] [#${reqId}]   Target found: ${!!targetElement}`);
    throw new Error("Could not find source or target element in AST");
  }
  if (sourceParent !== targetParent) {
    console.error(`[mowse] [#${reqId}] ERROR: Source and target have different parents`);
    throw new Error("Source and target elements must have the same parent");
  }
  if (sourceIndex === -1 || targetIndex === -1) {
    console.error(`[mowse] [#${reqId}] ERROR: Could not find elements in parent's children`);
    throw new Error("Could not find elements in parent children array");
  }
  const targetFinalIndex = payload.position === "before" ? targetIndex : targetIndex + 1;
  if (sourceIndex === targetFinalIndex || sourceIndex === targetFinalIndex - 1) {
    if (payload.position === "after" && sourceIndex === targetIndex - 1 || payload.position === "before" && sourceIndex === targetIndex) {
      console.log(`[mowse] [#${reqId}] Element already in desired position, skipping`);
      return;
    }
  }
  console.log(`[mowse] [#${reqId}] Reordering: moving index ${sourceIndex} to ${payload.position} index ${targetIndex}`);
  const children = sourceParent.children;
  children.splice(sourceIndex, 1);
  let newTargetIndex = children.indexOf(targetElement);
  const insertIndex = payload.position === "before" ? newTargetIndex : newTargetIndex + 1;
  console.log(`[mowse] [#${reqId}] Inserting at index ${insertIndex}`);
  children.splice(insertIndex, 0, sourceElement);
  console.log(`[mowse] [#${reqId}] Generating output code...`);
  const output = recast.print(ast).code;
  if (output === content) {
    console.log(`[mowse] [#${reqId}] WARNING: Output is identical to input - no changes made!`);
  } else {
    console.log(`[mowse] [#${reqId}] Content changed: ${content.length} -> ${output.length} bytes`);
  }
  console.log(`[mowse] [#${reqId}] Writing to file: ${absolutePath}`);
  await Bun.write(absolutePath, output);
  const verifyContent = await Bun.file(absolutePath).text();
  if (verifyContent === output) {
    console.log(`[mowse] [#${reqId}] \u2713 File write verified successfully`);
  } else if (verifyContent === content) {
    console.log(`[mowse] [#${reqId}] \u2717 ERROR: File still has original content! Write may have failed.`);
  } else {
    console.log(`[mowse] [#${reqId}] ? File content differs from both input and output`);
  }
  console.log(`[mowse] [#${reqId}] === handleReorderElement SUCCESS ===`);
  console.log(`[mowse] [#${reqId}] Reordered element in ${payload.source.file}`);
}
function updateClassNameAttribute(node, newClasses) {
  const b = recast.types.builders;
  const classNameIndex = node.attributes.findIndex(
    (attr) => attr.type === "JSXAttribute" && attr.name.type === "JSXIdentifier" && attr.name.name === "className"
  );
  if (classNameIndex !== -1) {
    const attr = node.attributes[classNameIndex];
    if (newClasses.trim() === "") {
      node.attributes.splice(classNameIndex, 1);
    } else if (attr.value?.type === "StringLiteral") {
      attr.value = b.stringLiteral(newClasses);
    } else if (attr.value?.type === "JSXExpressionContainer") {
      const expr = attr.value.expression;
      if (expr.type === "TemplateLiteral") {
        attr.value = b.stringLiteral(newClasses);
      } else if (expr.type === "CallExpression") {
        attr.value = b.stringLiteral(newClasses);
      } else {
        attr.value = b.stringLiteral(newClasses);
      }
    } else {
      attr.value = b.stringLiteral(newClasses);
    }
  } else if (newClasses.trim() !== "") {
    const newAttr = b.jsxAttribute(
      b.jsxIdentifier("className"),
      b.stringLiteral(newClasses)
    );
    const firstNonSpread = node.attributes.findIndex(
      (attr) => attr.type !== "JSXSpreadAttribute"
    );
    if (firstNonSpread === -1) {
      node.attributes.push(newAttr);
    } else {
      node.attributes.splice(firstNonSpread, 0, newAttr);
    }
  }
}
function extractClassNameFromExpression(expr) {
  if (!expr) return null;
  switch (expr.type) {
    case "StringLiteral":
      return expr.value;
    case "TemplateLiteral":
      return expr.quasis.map((q) => q.value.raw).join(" ").trim();
    case "CallExpression":
      if (expr.arguments) {
        const stringArgs = expr.arguments.filter((arg) => arg.type === "StringLiteral").map((arg) => arg.value);
        return stringArgs.join(" ").trim() || null;
      }
      return null;
    case "ConditionalExpression":
      if (expr.consequent?.type === "StringLiteral") {
        return expr.consequent.value;
      }
      return null;
    default:
      return null;
  }
}

// src/index.ts
var args = process.argv.slice(2);
var projectRoot = process.cwd();
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--root" || args[i] === "-r") {
    projectRoot = args[i + 1] || process.cwd();
    i++;
  } else if (args[i] && !args[i].startsWith("-")) {
    projectRoot = args[i];
  }
}
setProjectRoot(projectRoot);
var clients = /* @__PURE__ */ new Set();
var server = Bun.serve({
  port: MOWSE_PORT,
  fetch(req, server2) {
    const url = new URL(req.url);
    if (url.pathname === "/health") {
      return new Response("OK", { status: 200 });
    }
    const success = server2.upgrade(req, {
      data: { id: crypto.randomUUID() }
    });
    if (success) {
      return void 0;
    }
    return new Response("Mowse Server - WebSocket endpoint", {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*"
      }
    });
  },
  websocket: {
    open(ws) {
      clients.add(ws);
      console.log(`[mowse] Client connected (${clients.size} total)`);
    },
    close(ws) {
      clients.delete(ws);
      console.log(`[mowse] Client disconnected (${clients.size} total)`);
    },
    async message(ws, message) {
      try {
        const msg = JSON.parse(message.toString());
        await handleMessage(ws, msg);
      } catch (error) {
        console.error("[mowse] Error handling message:", error);
        sendMessage(ws, {
          type: "UPDATE_ERROR",
          payload: { error: String(error) }
        });
      }
    }
  }
});
async function handleMessage(ws, msg) {
  switch (msg.type) {
    case "PING": {
      sendMessage(ws, { type: "PONG" });
      break;
    }
    case "GET_ELEMENT_INFO": {
      const info = await getElementInfo(msg.payload);
      sendMessage(ws, { type: "ELEMENT_INFO", payload: info });
      break;
    }
    case "UPDATE_CLASSES": {
      await handleUpdateClasses(msg.payload);
      sendMessage(ws, {
        type: "UPDATE_SUCCESS",
        payload: { file: msg.payload.file }
      });
      broadcast({
        type: "FILE_CHANGED",
        payload: { file: msg.payload.file }
      });
      break;
    }
    case "REORDER_ELEMENT": {
      await handleReorderElement(msg.payload);
      sendMessage(ws, {
        type: "UPDATE_SUCCESS",
        payload: { file: msg.payload.source.file }
      });
      broadcast({
        type: "FILE_CHANGED",
        payload: { file: msg.payload.source.file }
      });
      break;
    }
  }
}
function sendMessage(ws, msg) {
  ws.send(JSON.stringify(msg));
}
function broadcast(msg) {
  const data = JSON.stringify(msg);
  for (const client of clients) {
    client.send(data);
  }
}
console.log(`
\u2554\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2557
\u2551                                                       \u2551
\u2551   Mowse Server running on port ${MOWSE_PORT}                  \u2551
\u2551                                                       \u2551
\u2551   WebSocket: ws://localhost:${MOWSE_PORT}                     \u2551
\u2551   Health:    http://localhost:${MOWSE_PORT}/health             \u2551
\u2551   Project:   ${projectRoot.padEnd(40)}\u2551
\u2551                                                       \u2551
\u255A\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u255D
`);
export {
  server
};
