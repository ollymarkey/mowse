import { twMerge } from 'tailwind-merge';

// Categories of Tailwind utilities
const TAILWIND_PATTERNS: Record<string, RegExp> = {
  layout: /^(flex|grid|block|inline|hidden|contents|flow-root|inline-flex|inline-grid|inline-block|table|inline-table|table-caption|table-cell|table-column|table-column-group|table-footer-group|table-header-group|table-row-group|table-row|list-item)/,
  positioning: /^(relative|absolute|fixed|sticky|static|inset|top|right|bottom|left|z-)/,
  sizing: /^(w-|h-|min-w-|min-h-|max-w-|max-h-|size-)/,
  spacing: /^(p-|px-|py-|pt-|pr-|pb-|pl-|m-|mx-|my-|mt-|mr-|mb-|ml-|space-|gap-)/,
  typography: /^(text-|font-|leading-|tracking-|truncate|uppercase|lowercase|capitalize|normal-case|italic|not-italic|underline|overline|line-through|no-underline|antialiased|subpixel-antialiased)/,
  colors: /^(bg-|text-(?!xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)|border-(?!0|2|4|8|x|y|t|r|b|l|s|e)|ring-(?!0|1|2|4|8|inset)|outline-|accent-|caret-|fill-|stroke-)/,
  borders: /^(border|rounded|divide|ring-(?:0|1|2|4|8|inset)|outline(?:-0|-1|-2|-4|-8)?$)/,
  effects: /^(shadow|opacity-|blur|brightness|contrast|drop-shadow|grayscale|hue-rotate|invert|saturate|sepia|backdrop-)/,
  transforms: /^(scale-|rotate-|translate-|skew-|origin-|transform)/,
};

export interface ParsedClass {
  original: string;
  category: keyof typeof TAILWIND_PATTERNS | 'other';
  variant: string | null;
  utility: string;
}

/**
 * Parse a className string into structured class objects
 */
export function parseClasses(className: string): ParsedClass[] {
  if (!className) return [];

  return className
    .split(/\s+/)
    .filter(Boolean)
    .map(parseClass);
}

/**
 * Parse a single class into a structured object
 */
export function parseClass(cls: string): ParsedClass {
  const parts = cls.split(':');
  const utility = parts.pop()!;
  const variant = parts.length > 0 ? parts.join(':') : null;

  let category: ParsedClass['category'] = 'other';

  for (const [cat, regex] of Object.entries(TAILWIND_PATTERNS)) {
    if (regex.test(utility)) {
      category = cat as keyof typeof TAILWIND_PATTERNS;
      break;
    }
  }

  return {
    original: cls,
    category,
    variant,
    utility,
  };
}

/**
 * Update classes with add/remove/replace operations
 */
export function updateClasses(
  currentClasses: string,
  updates: {
    add?: string[];
    remove?: string[];
    replace?: Record<string, string>;
  }
): string {
  let classes = currentClasses.split(/\s+/).filter(Boolean);

  // Remove classes
  if (updates.remove) {
    classes = classes.filter((c) => !updates.remove!.includes(c));
  }

  // Replace classes
  if (updates.replace) {
    classes = classes.map((c) => updates.replace![c] || c);
  }

  // Add classes
  if (updates.add) {
    classes.push(...updates.add);
  }

  // Use tailwind-merge to resolve conflicts
  return twMerge(classes.join(' '));
}

/**
 * Convert CSS property value to Tailwind class
 */
export function cssToTailwind(property: string, value: string): string | null {
  const pxToTailwind = (px: number): string => {
    // Tailwind spacing scale: 4px = 1 unit
    const unit = Math.round(px / 4);
    if (unit <= 0) return '0';
    if (unit <= 96) return String(unit);
    return `[${px}px]`;
  };

  const mappings: Record<string, (v: string) => string | null> = {
    padding: (v) => {
      const px = parseInt(v);
      if (isNaN(px)) return null;
      return `p-${pxToTailwind(px)}`;
    },
    'padding-top': (v) => {
      const px = parseInt(v);
      if (isNaN(px)) return null;
      return `pt-${pxToTailwind(px)}`;
    },
    'padding-right': (v) => {
      const px = parseInt(v);
      if (isNaN(px)) return null;
      return `pr-${pxToTailwind(px)}`;
    },
    'padding-bottom': (v) => {
      const px = parseInt(v);
      if (isNaN(px)) return null;
      return `pb-${pxToTailwind(px)}`;
    },
    'padding-left': (v) => {
      const px = parseInt(v);
      if (isNaN(px)) return null;
      return `pl-${pxToTailwind(px)}`;
    },
    margin: (v) => {
      const px = parseInt(v);
      if (isNaN(px)) return null;
      return `m-${pxToTailwind(px)}`;
    },
    width: (v) => {
      if (v === '100%') return 'w-full';
      if (v === 'auto') return 'w-auto';
      if (v === 'fit-content') return 'w-fit';
      if (v === 'min-content') return 'w-min';
      if (v === 'max-content') return 'w-max';
      const px = parseInt(v);
      if (isNaN(px)) return `w-[${v}]`;
      return `w-[${px}px]`;
    },
    height: (v) => {
      if (v === '100%') return 'h-full';
      if (v === 'auto') return 'h-auto';
      if (v === 'fit-content') return 'h-fit';
      if (v === 'min-content') return 'h-min';
      if (v === 'max-content') return 'h-max';
      const px = parseInt(v);
      if (isNaN(px)) return `h-[${v}]`;
      return `h-[${px}px]`;
    },
    display: (v) => {
      const map: Record<string, string> = {
        flex: 'flex',
        grid: 'grid',
        block: 'block',
        inline: 'inline',
        'inline-block': 'inline-block',
        'inline-flex': 'inline-flex',
        'inline-grid': 'inline-grid',
        none: 'hidden',
        contents: 'contents',
      };
      return map[v] || null;
    },
    'flex-direction': (v) => {
      const map: Record<string, string> = {
        row: 'flex-row',
        'row-reverse': 'flex-row-reverse',
        column: 'flex-col',
        'column-reverse': 'flex-col-reverse',
      };
      return map[v] || null;
    },
    'justify-content': (v) => {
      const map: Record<string, string> = {
        'flex-start': 'justify-start',
        'flex-end': 'justify-end',
        center: 'justify-center',
        'space-between': 'justify-between',
        'space-around': 'justify-around',
        'space-evenly': 'justify-evenly',
      };
      return map[v] || null;
    },
    'align-items': (v) => {
      const map: Record<string, string> = {
        'flex-start': 'items-start',
        'flex-end': 'items-end',
        center: 'items-center',
        baseline: 'items-baseline',
        stretch: 'items-stretch',
      };
      return map[v] || null;
    },
  };

  const mapper = mappings[property];
  return mapper ? mapper(value) : null;
}
