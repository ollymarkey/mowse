import * as recast from 'recast';
import * as babelParser from '@babel/parser';
import type {
  SourceLocation,
  UpdateClassesPayload,
  ReorderElementPayload,
  ElementInfo,
} from '@mowse/shared';
import path from 'path';
import fs from 'fs';

// Project root directory - can be set via setProjectRoot
let PROJECT_ROOT = process.cwd();

// Cache of resolved file paths: relative path -> absolute path
const resolvedPaths = new Map<string, string>();

// Request counter for debugging
let requestCounter = 0;

/**
 * Set the project root directory for file operations
 */
export function setProjectRoot(root: string): void {
  PROJECT_ROOT = path.resolve(root);
  resolvedPaths.clear(); // Clear cache when root changes
  console.log('[mowse] Project root set to:', PROJECT_ROOT);
}

/**
 * Get the current project root
 */
export function getProjectRoot(): string {
  return PROJECT_ROOT;
}

/**
 * Normalize a file path to the platform's native format
 * Handles forward slashes from babel plugin on Windows
 */
function normalizePath(filePath: string): string {
  // On Windows, convert forward slashes to backslashes for file system operations
  if (process.platform === 'win32') {
    return filePath.replace(/\//g, '\\');
  }
  return filePath;
}

/**
 * Check if a path looks like an absolute path (handles Windows paths with forward slashes)
 */
function isAbsolutePath(filePath: string): boolean {
  // Standard check
  if (path.isAbsolute(filePath)) {
    return true;
  }
  // Windows paths with forward slashes like "C:/Users/..."
  if (/^[A-Za-z]:[\\/]/.test(filePath)) {
    return true;
  }
  return false;
}

/**
 * Find the absolute path for a file path by resolving it properly
 */
function findFile(inputPath: string, requestId: number): string | null {
  console.log(`[mowse] [#${requestId}] findFile called with: "${inputPath}"`);

  // Normalize the path for the current platform
  const normalizedPath = normalizePath(inputPath);
  console.log(`[mowse] [#${requestId}] Normalized for platform: "${normalizedPath}"`);
  console.log(`[mowse] [#${requestId}] Cache size: ${resolvedPaths.size}`);

  // Check cache first (try both original and normalized)
  for (const cacheKey of [inputPath, normalizedPath]) {
    if (resolvedPaths.has(cacheKey)) {
      const cached = resolvedPaths.get(cacheKey)!;
      console.log(`[mowse] [#${requestId}] Cache hit for "${cacheKey}": ${cached}`);
      if (fs.existsSync(cached)) {
        console.log(`[mowse] [#${requestId}] ✓ Cached file exists, returning: ${cached}`);
        return cached;
      }
      // Cache is stale, remove it
      console.log(`[mowse] [#${requestId}] ✗ Cached file no longer exists, clearing cache`);
      resolvedPaths.delete(cacheKey);
    }
  }

  // If it's an absolute path (including Windows paths with forward slashes), use it directly
  if (isAbsolutePath(inputPath)) {
    console.log(`[mowse] [#${requestId}] Path is absolute, checking directly...`);

    // Try the normalized path first
    if (fs.existsSync(normalizedPath)) {
      console.log(`[mowse] [#${requestId}] ✓ Absolute path exists: ${normalizedPath}`);
      resolvedPaths.set(inputPath, normalizedPath);
      resolvedPaths.set(normalizedPath, normalizedPath);
      return normalizedPath;
    }

    // Try the original path as-is (in case the filesystem handles it)
    if (inputPath !== normalizedPath && fs.existsSync(inputPath)) {
      console.log(`[mowse] [#${requestId}] ✓ Original path exists: ${inputPath}`);
      resolvedPaths.set(inputPath, inputPath);
      return inputPath;
    }

    console.log(`[mowse] [#${requestId}] ✗ Absolute path does not exist`);
  }

  // For relative paths, search multiple directories
  const searchDirs = [
    PROJECT_ROOT,
    process.cwd(),
    // Common subdirectories where apps might be
    path.join(PROJECT_ROOT, 'examples', 'vite-app'),
    path.join(PROJECT_ROOT, 'examples', 'nextjs-app'),
    path.join(process.cwd(), '..'),
    path.join(process.cwd(), '..', '..'),
  ];

  // Also search parent directories of PROJECT_ROOT
  let parentDir = PROJECT_ROOT;
  for (let i = 0; i < 5; i++) {
    parentDir = path.dirname(parentDir);
    if (parentDir !== path.dirname(parentDir)) { // Not at root
      searchDirs.push(parentDir);
    }
  }

  // Try each search directory
  console.log(`[mowse] [#${requestId}] Searching ${searchDirs.length} directories for: ${inputPath}`);
  for (const dir of searchDirs) {
    const fullPath = path.resolve(dir, normalizedPath);
    const exists = fs.existsSync(fullPath);
    console.log(`[mowse] [#${requestId}]   ${exists ? '✓' : '✗'} ${fullPath}`);
    if (exists) {
      console.log(`[mowse] [#${requestId}] ✓ Found! Caching: ${inputPath} -> ${fullPath}`);
      resolvedPaths.set(inputPath, fullPath);
      resolvedPaths.set(normalizedPath, fullPath);
      return fullPath;
    }
  }

  console.log(`[mowse] [#${requestId}] ✗ File not found in any location: ${inputPath}`);
  return null;
}

// Custom parser that uses Babel
const parser = {
  parse(source: string) {
    return babelParser.parse(source, {
      sourceType: 'module',
      plugins: ['jsx', 'typescript'],
      tokens: true,
    });
  },
};

/**
 * Get information about an element from its source location
 */
export async function getElementInfo(
  location: SourceLocation
): Promise<ElementInfo> {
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

  let result: ElementInfo = {
    file: location.file,
    line: location.line,
    column: location.column,
    tagName: 'unknown',
    className: null,
    sourceCode: '',
  };

  recast.visit(ast, {
    visitJSXOpeningElement(nodePath) {
      const { loc } = nodePath.node;
      if (
        loc &&
        loc.start.line === location.line &&
        loc.start.column === location.column
      ) {
        const node = nodePath.node;

        // Get tag name
        if (node.name.type === 'JSXIdentifier') {
          result.tagName = node.name.name;
        } else if (node.name.type === 'JSXMemberExpression') {
          result.tagName = recast.print(node.name).code;
        }

        // Get className
        const classNameAttr = node.attributes.find(
          (attr): attr is recast.types.namedTypes.JSXAttribute =>
            attr.type === 'JSXAttribute' &&
            attr.name.type === 'JSXIdentifier' &&
            attr.name.name === 'className'
        );

        if (classNameAttr?.value) {
          if (classNameAttr.value.type === 'StringLiteral') {
            result.className = classNameAttr.value.value;
          } else if (classNameAttr.value.type === 'JSXExpressionContainer') {
            // Handle template literals and function calls
            result.className = extractClassNameFromExpression(
              classNameAttr.value.expression
            );
          }
        }

        // Get source code of the element
        const parent = nodePath.parent;
        if (parent.node.type === 'JSXElement') {
          result.sourceCode = recast.print(parent.node).code;
        } else {
          result.sourceCode = recast.print(nodePath.node).code;
        }

        return false; // Stop traversal
      }
      this.traverse(nodePath);
    },
  });

  return result;
}

/**
 * Update the className of an element at a specific source location
 */
export async function handleUpdateClasses(
  payload: UpdateClassesPayload
): Promise<void> {
  const reqId = ++requestCounter;
  console.log(`[mowse] [#${reqId}] ========================================`);
  console.log(`[mowse] [#${reqId}] === handleUpdateClasses START ===`);
  console.log(`[mowse] [#${reqId}] Payload:`, JSON.stringify(payload, null, 2));
  console.log(`[mowse] [#${reqId}] PROJECT_ROOT: ${PROJECT_ROOT}`);
  console.log(`[mowse] [#${reqId}] process.cwd(): ${process.cwd()}`);

  // Use findFile to locate the file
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

  // Double-check the file exists right before reading
  if (!fs.existsSync(absolutePath)) {
    console.error(`[mowse] [#${reqId}] ERROR: File disappeared between findFile and read!`);
    throw new Error(`File disappeared: ${absolutePath}`);
  }

  console.log(`[mowse] [#${reqId}] Reading file: ${absolutePath}`);
  let content: string;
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
      if (
        loc &&
        loc.start.line === payload.line &&
        loc.start.column === payload.column
      ) {
        console.log(`[mowse] [#${reqId}] ✓ Found element at ${payload.line}:${payload.column}`);
        updateClassNameAttribute(nodePath.node, payload.classes);
        found = true;
        return false; // Stop traversal
      }
      this.traverse(nodePath);
    },
  });

  if (!found) {
    console.error(`[mowse] [#${reqId}] ERROR: Element not found at specified location`);
    throw new Error(
      `Element not found at ${payload.file}:${payload.line}:${payload.column}`
    );
  }

  // Print the AST back to source (preserves formatting)
  console.log(`[mowse] [#${reqId}] Generating output code...`);
  const output = recast.print(ast).code;
  console.log(`[mowse] [#${reqId}] Output code generated (${output.length} chars)`);

  // Write back to file
  console.log(`[mowse] [#${reqId}] Writing to file: ${absolutePath}`);
  try {
    await Bun.write(absolutePath, output);
    console.log(`[mowse] [#${reqId}] ✓ File written successfully`);
  } catch (writeError) {
    console.error(`[mowse] [#${reqId}] ERROR writing file:`, writeError);
    throw writeError;
  }

  console.log(`[mowse] [#${reqId}] === handleUpdateClasses SUCCESS ===`);
  console.log(`[mowse] [#${reqId}] Updated ${payload.file}:${payload.line}`);
}

/**
 * Reorder an element among its siblings in the JSX tree
 */
export async function handleReorderElement(
  payload: ReorderElementPayload
): Promise<void> {
  const reqId = ++requestCounter;
  console.log(`[mowse] [#${reqId}] ========================================`);
  console.log(`[mowse] [#${reqId}] === handleReorderElement START ===`);
  console.log(`[mowse] [#${reqId}] Payload:`, JSON.stringify(payload, null, 2));

  // Verify both elements are in the same file
  if (payload.source.file !== payload.target.file) {
    throw new Error('Cannot reorder elements across different files');
  }

  const absolutePath = findFile(payload.source.file, reqId);
  if (!absolutePath) {
    throw new Error(`File not found: ${payload.source.file}`);
  }

  console.log(`[mowse] [#${reqId}] Reading file: ${absolutePath}`);
  const content = await Bun.file(absolutePath).text();

  console.log(`[mowse] [#${reqId}] Parsing AST...`);
  const ast = recast.parse(content, { parser });

  // We need to find:
  // 1. The source JSXElement node
  // 2. The target JSXElement node
  // 3. Their shared parent
  let sourceElement: any = null;
  let sourceParent: any = null;
  let sourceIndex: number = -1;

  let targetElement: any = null;
  let targetParent: any = null;
  let targetIndex: number = -1;

  console.log(`[mowse] [#${reqId}] Searching for source element at ${payload.source.line}:${payload.source.column}`);
  console.log(`[mowse] [#${reqId}] Searching for target element at ${payload.target.line}:${payload.target.column}`);

  recast.visit(ast, {
    visitJSXElement(nodePath) {
      const openingElement = nodePath.node.openingElement;
      const loc = openingElement.loc;

      if (loc) {
        // Check if this is the source element
        if (
          loc.start.line === payload.source.line &&
          loc.start.column === payload.source.column
        ) {
          console.log(`[mowse] [#${reqId}] ✓ Found source element`);
          sourceElement = nodePath.node;

          // Get the parent - it should be another JSXElement
          const parent = nodePath.parent;
          console.log(`[mowse] [#${reqId}]   Parent type: ${parent?.node?.type}`);

          if (parent?.node?.type === 'JSXElement') {
            sourceParent = parent.node;
            sourceIndex = sourceParent.children.indexOf(nodePath.node);
            console.log(`[mowse] [#${reqId}]   Source index in parent: ${sourceIndex}`);
            console.log(`[mowse] [#${reqId}]   Parent children count: ${sourceParent.children.length}`);
            console.log(`[mowse] [#${reqId}]   Children types: ${sourceParent.children.map((c: any) => c.type).join(', ')}`);
          } else if (parent?.node?.type === 'JSXFragment') {
            sourceParent = parent.node;
            sourceIndex = sourceParent.children.indexOf(nodePath.node);
            console.log(`[mowse] [#${reqId}]   Source index in fragment: ${sourceIndex}`);
          } else {
            console.log(`[mowse] [#${reqId}]   WARNING: Parent is not JSXElement or JSXFragment`);
          }
        }

        // Check if this is the target element
        if (
          loc.start.line === payload.target.line &&
          loc.start.column === payload.target.column
        ) {
          console.log(`[mowse] [#${reqId}] ✓ Found target element`);
          targetElement = nodePath.node;

          // Get the parent
          const parent = nodePath.parent;
          console.log(`[mowse] [#${reqId}]   Parent type: ${parent?.node?.type}`);

          if (parent?.node?.type === 'JSXElement') {
            targetParent = parent.node;
            targetIndex = targetParent.children.indexOf(nodePath.node);
            console.log(`[mowse] [#${reqId}]   Target index in parent: ${targetIndex}`);
          } else if (parent?.node?.type === 'JSXFragment') {
            targetParent = parent.node;
            targetIndex = targetParent.children.indexOf(nodePath.node);
            console.log(`[mowse] [#${reqId}]   Target index in fragment: ${targetIndex}`);
          } else {
            console.log(`[mowse] [#${reqId}]   WARNING: Parent is not JSXElement or JSXFragment`);
          }
        }
      }

      this.traverse(nodePath);
    },
  });

  // Validate findings
  if (!sourceElement || !targetElement) {
    console.error(`[mowse] [#${reqId}] ERROR: Could not find source or target element`);
    console.error(`[mowse] [#${reqId}]   Source found: ${!!sourceElement}`);
    console.error(`[mowse] [#${reqId}]   Target found: ${!!targetElement}`);
    throw new Error('Could not find source or target element in AST');
  }

  if (sourceParent !== targetParent) {
    console.error(`[mowse] [#${reqId}] ERROR: Source and target have different parents`);
    throw new Error('Source and target elements must have the same parent');
  }

  if (sourceIndex === -1 || targetIndex === -1) {
    console.error(`[mowse] [#${reqId}] ERROR: Could not find elements in parent's children`);
    throw new Error('Could not find elements in parent children array');
  }

  // Check if it's already in the desired position
  const targetFinalIndex = payload.position === 'before' ? targetIndex : targetIndex + 1;
  if (sourceIndex === targetFinalIndex || sourceIndex === targetFinalIndex - 1) {
    // If moving to "after" and source is right before target, or moving to "before" and already there
    if (
      (payload.position === 'after' && sourceIndex === targetIndex - 1) ||
      (payload.position === 'before' && sourceIndex === targetIndex)
    ) {
      console.log(`[mowse] [#${reqId}] Element already in desired position, skipping`);
      return;
    }
  }

  console.log(`[mowse] [#${reqId}] Reordering: moving index ${sourceIndex} to ${payload.position} index ${targetIndex}`);

  // Perform the reorder
  const children = sourceParent.children;

  // Remove source from current position
  children.splice(sourceIndex, 1);

  // Recalculate target index after removal (it may have shifted)
  let newTargetIndex = children.indexOf(targetElement);

  // Insert at new position
  const insertIndex = payload.position === 'before'
    ? newTargetIndex
    : newTargetIndex + 1;

  console.log(`[mowse] [#${reqId}] Inserting at index ${insertIndex}`);
  children.splice(insertIndex, 0, sourceElement);

  // Write back
  console.log(`[mowse] [#${reqId}] Generating output code...`);
  const output = recast.print(ast).code;

  // Check if content actually changed
  if (output === content) {
    console.log(`[mowse] [#${reqId}] WARNING: Output is identical to input - no changes made!`);
  } else {
    console.log(`[mowse] [#${reqId}] Content changed: ${content.length} -> ${output.length} bytes`);
  }

  console.log(`[mowse] [#${reqId}] Writing to file: ${absolutePath}`);
  await Bun.write(absolutePath, output);

  // Verify the write by reading back
  const verifyContent = await Bun.file(absolutePath).text();
  if (verifyContent === output) {
    console.log(`[mowse] [#${reqId}] ✓ File write verified successfully`);
  } else if (verifyContent === content) {
    console.log(`[mowse] [#${reqId}] ✗ ERROR: File still has original content! Write may have failed.`);
  } else {
    console.log(`[mowse] [#${reqId}] ? File content differs from both input and output`);
  }

  console.log(`[mowse] [#${reqId}] === handleReorderElement SUCCESS ===`);
  console.log(`[mowse] [#${reqId}] Reordered element in ${payload.source.file}`);
}

/**
 * Update or add className attribute to a JSX element
 */
function updateClassNameAttribute(
  node: recast.types.namedTypes.JSXOpeningElement,
  newClasses: string
): void {
  const b = recast.types.builders;

  // Find existing className attribute
  const classNameIndex = node.attributes.findIndex(
    (attr): attr is recast.types.namedTypes.JSXAttribute =>
      attr.type === 'JSXAttribute' &&
      attr.name.type === 'JSXIdentifier' &&
      attr.name.name === 'className'
  );

  if (classNameIndex !== -1) {
    const attr = node.attributes[classNameIndex] as recast.types.namedTypes.JSXAttribute;

    if (newClasses.trim() === '') {
      // Remove className if empty
      node.attributes.splice(classNameIndex, 1);
    } else if (attr.value?.type === 'StringLiteral') {
      // Simple string literal - just replace
      attr.value = b.stringLiteral(newClasses);
    } else if (attr.value?.type === 'JSXExpressionContainer') {
      // Handle expression containers (template literals, clsx, cn, etc.)
      const expr = attr.value.expression;

      if (expr.type === 'TemplateLiteral') {
        // Replace template literal with simple string
        attr.value = b.stringLiteral(newClasses);
      } else if (expr.type === 'CallExpression') {
        // For clsx/cn/twMerge calls, replace the first string argument
        // or replace the entire call with a simple string
        attr.value = b.stringLiteral(newClasses);
      } else {
        // For other expressions, replace with simple string
        attr.value = b.stringLiteral(newClasses);
      }
    } else {
      // Unknown value type, replace with string
      attr.value = b.stringLiteral(newClasses);
    }
  } else if (newClasses.trim() !== '') {
    // Add new className attribute
    const newAttr = b.jsxAttribute(
      b.jsxIdentifier('className'),
      b.stringLiteral(newClasses)
    );

    // Insert at the beginning of attributes (after spreading, if any)
    const firstNonSpread = node.attributes.findIndex(
      (attr) => attr.type !== 'JSXSpreadAttribute'
    );

    if (firstNonSpread === -1) {
      node.attributes.push(newAttr);
    } else {
      node.attributes.splice(firstNonSpread, 0, newAttr);
    }
  }
}

/**
 * Extract className value from JSX expression
 */
function extractClassNameFromExpression(expr: any): string | null {
  if (!expr) return null;

  switch (expr.type) {
    case 'StringLiteral':
      return expr.value;

    case 'TemplateLiteral':
      // Extract static parts from template
      return expr.quasis.map((q: any) => q.value.raw).join(' ').trim();

    case 'CallExpression':
      // For clsx, cn, twMerge, etc. - extract string arguments
      if (expr.arguments) {
        const stringArgs = expr.arguments
          .filter((arg: any) => arg.type === 'StringLiteral')
          .map((arg: any) => arg.value);
        return stringArgs.join(' ').trim() || null;
      }
      return null;

    case 'ConditionalExpression':
      // For ternary: return the consequent value if it's a string
      if (expr.consequent?.type === 'StringLiteral') {
        return expr.consequent.value;
      }
      return null;

    default:
      return null;
  }
}
