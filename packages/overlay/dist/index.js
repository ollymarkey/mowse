// src/index.tsx
import "react";
import { createRoot } from "react-dom/client";

// src/components/Overlay.tsx
import { useState as useState7, useEffect as useEffect5, useCallback as useCallback6 } from "react";

// src/components/SelectionBox.tsx
import { useEffect, useState, useCallback } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
function SelectionBox({ element, type, onDragStart, isDragging }) {
  const [rect, setRect] = useState(null);
  useEffect(() => {
    const updateRect = () => {
      setRect(element.getBoundingClientRect());
    };
    updateRect();
    window.addEventListener("scroll", updateRect, true);
    window.addEventListener("resize", updateRect);
    const resizeObserver = new ResizeObserver(updateRect);
    resizeObserver.observe(element);
    const mutationObserver = new MutationObserver(updateRect);
    mutationObserver.observe(element, {
      attributes: true,
      attributeFilter: ["class", "style"]
    });
    return () => {
      window.removeEventListener("scroll", updateRect, true);
      window.removeEventListener("resize", updateRect);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [element]);
  const handleDragHandleMouseDown = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onDragStart) {
      onDragStart(element);
    }
  }, [element, onDragStart]);
  if (!rect) return null;
  const isSelected = type === "selected";
  const tagName = element.tagName.toLowerCase();
  const file = element.getAttribute("data-mowse-file") || "";
  const shortFile = file.split("/").pop() || file;
  const hasSiblings = element.parentElement && element.parentElement.children.length > 1;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: `mowse-selection-box ${type} ${isDragging ? "dragging" : ""}`,
        style: {
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height
        },
        children: isSelected && hasSiblings && onDragStart && /* @__PURE__ */ jsx(
          "div",
          {
            className: `mowse-drag-handle ${isDragging ? "dragging" : ""}`,
            onMouseDown: handleDragHandleMouseDown,
            title: "Drag to reorder",
            children: /* @__PURE__ */ jsxs("div", { className: "mowse-drag-handle-icon", children: [
              /* @__PURE__ */ jsx("span", {}),
              /* @__PURE__ */ jsx("span", {}),
              /* @__PURE__ */ jsx("span", {}),
              /* @__PURE__ */ jsx("span", {}),
              /* @__PURE__ */ jsx("span", {}),
              /* @__PURE__ */ jsx("span", {})
            ] })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxs(
      "div",
      {
        className: `mowse-element-label ${type}`,
        style: {
          left: rect.left,
          top: Math.max(0, rect.top - 22)
        },
        children: [
          tagName,
          isSelected && ` \xB7 ${shortFile}`
        ]
      }
    )
  ] });
}

// src/components/PropertyPanel.tsx
import { useState as useState2, useMemo, useCallback as useCallback2 } from "react";

// src/utils/tailwind.ts
import { twMerge } from "tailwind-merge";
function updateClasses(currentClasses, updates) {
  let classes = currentClasses.split(/\s+/).filter(Boolean);
  if (updates.remove) {
    classes = classes.filter((c) => !updates.remove.includes(c));
  }
  if (updates.replace) {
    classes = classes.map((c) => updates.replace[c] || c);
  }
  if (updates.add) {
    classes.push(...updates.add);
  }
  return twMerge(classes.join(" "));
}

// src/components/panels/SpacingSection.tsx
import "react";

// src/components/panels/shared.tsx
import React2 from "react";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function extractClassValue(classes, prefix) {
  const regex = new RegExp(`(?:^|\\s)${prefix}-(\\S+)`, "g");
  const matches = [...classes.matchAll(regex)];
  if (matches.length > 0) {
    return matches[matches.length - 1][1];
  }
  return null;
}
function removeClassesWithPrefix(classes, prefix) {
  const regex = new RegExp(`(?:^|\\s)(${prefix}-\\S+)`, "g");
  const matches = [...classes.matchAll(regex)];
  return matches.map((m) => m[1].trim());
}
function Select({ value, options, onChange }) {
  return /* @__PURE__ */ jsx2(
    "select",
    {
      className: "mowse-select",
      value,
      onChange: (e) => onChange(e.target.value),
      children: options.map((opt) => /* @__PURE__ */ jsx2("option", { value: opt.value, children: opt.label }, opt.value))
    }
  );
}
function ButtonGroup({ value, options, onChange }) {
  return /* @__PURE__ */ jsx2("div", { className: "mowse-button-group", children: options.map((opt) => /* @__PURE__ */ jsx2(
    "button",
    {
      className: `mowse-button-group-btn ${value === opt.value ? "active" : ""}`,
      onClick: () => onChange(opt.value),
      title: opt.label,
      children: opt.icon || opt.label
    },
    opt.value
  )) });
}
function ColorPicker({ value, onChange, colors }) {
  return /* @__PURE__ */ jsx2("div", { className: "mowse-color-picker", children: colors.map((color) => /* @__PURE__ */ jsx2(
    "button",
    {
      className: `mowse-color-swatch ${value === color ? "active" : ""}`,
      style: { backgroundColor: getTailwindColor(color) },
      onClick: () => onChange(color),
      title: color
    },
    color
  )) });
}
function SectionWrapper({ title, children, collapsed = false }) {
  const [isCollapsed, setIsCollapsed] = React2.useState(collapsed);
  return /* @__PURE__ */ jsxs2("div", { className: "mowse-section", children: [
    /* @__PURE__ */ jsxs2(
      "button",
      {
        className: "mowse-section-header",
        onClick: () => setIsCollapsed(!isCollapsed),
        children: [
          /* @__PURE__ */ jsx2("span", { children: title }),
          /* @__PURE__ */ jsx2("span", { className: "mowse-section-toggle", children: isCollapsed ? "\u25B6" : "\u25BC" })
        ]
      }
    ),
    !isCollapsed && /* @__PURE__ */ jsx2("div", { className: "mowse-section-content", children })
  ] });
}
function Row({ label, children }) {
  return /* @__PURE__ */ jsxs2("div", { className: "mowse-row", children: [
    /* @__PURE__ */ jsx2("label", { className: "mowse-row-label", children: label }),
    /* @__PURE__ */ jsx2("div", { className: "mowse-row-content", children })
  ] });
}
function getTailwindColor(colorClass) {
  const colors = {
    "transparent": "transparent",
    "white": "#ffffff",
    "black": "#000000",
    "slate-50": "#f8fafc",
    "slate-100": "#f1f5f9",
    "slate-200": "#e2e8f0",
    "slate-300": "#cbd5e1",
    "slate-400": "#94a3b8",
    "slate-500": "#64748b",
    "slate-600": "#475569",
    "slate-700": "#334155",
    "slate-800": "#1e293b",
    "slate-900": "#0f172a",
    "gray-50": "#f9fafb",
    "gray-100": "#f3f4f6",
    "gray-200": "#e5e7eb",
    "gray-300": "#d1d5db",
    "gray-400": "#9ca3af",
    "gray-500": "#6b7280",
    "gray-600": "#4b5563",
    "gray-700": "#374151",
    "gray-800": "#1f2937",
    "gray-900": "#111827",
    "red-50": "#fef2f2",
    "red-100": "#fee2e2",
    "red-200": "#fecaca",
    "red-300": "#fca5a5",
    "red-400": "#f87171",
    "red-500": "#ef4444",
    "red-600": "#dc2626",
    "red-700": "#b91c1c",
    "red-800": "#991b1b",
    "red-900": "#7f1d1d",
    "orange-50": "#fff7ed",
    "orange-100": "#ffedd5",
    "orange-200": "#fed7aa",
    "orange-300": "#fdba74",
    "orange-400": "#fb923c",
    "orange-500": "#f97316",
    "orange-600": "#ea580c",
    "orange-700": "#c2410c",
    "yellow-50": "#fefce8",
    "yellow-100": "#fef9c3",
    "yellow-200": "#fef08a",
    "yellow-300": "#fde047",
    "yellow-400": "#facc15",
    "yellow-500": "#eab308",
    "yellow-600": "#ca8a04",
    "yellow-700": "#a16207",
    "green-50": "#f0fdf4",
    "green-100": "#dcfce7",
    "green-200": "#bbf7d0",
    "green-300": "#86efac",
    "green-400": "#4ade80",
    "green-500": "#22c55e",
    "green-600": "#16a34a",
    "green-700": "#15803d",
    "green-800": "#166534",
    "green-900": "#14532d",
    "blue-50": "#eff6ff",
    "blue-100": "#dbeafe",
    "blue-200": "#bfdbfe",
    "blue-300": "#93c5fd",
    "blue-400": "#60a5fa",
    "blue-500": "#3b82f6",
    "blue-600": "#2563eb",
    "blue-700": "#1d4ed8",
    "blue-800": "#1e40af",
    "blue-900": "#1e3a8a",
    "indigo-50": "#eef2ff",
    "indigo-100": "#e0e7ff",
    "indigo-200": "#c7d2fe",
    "indigo-300": "#a5b4fc",
    "indigo-400": "#818cf8",
    "indigo-500": "#6366f1",
    "indigo-600": "#4f46e5",
    "indigo-700": "#4338ca",
    "purple-50": "#faf5ff",
    "purple-100": "#f3e8ff",
    "purple-200": "#e9d5ff",
    "purple-300": "#d8b4fe",
    "purple-400": "#c084fc",
    "purple-500": "#a855f7",
    "purple-600": "#9333ea",
    "purple-700": "#7e22ce",
    "pink-50": "#fdf2f8",
    "pink-100": "#fce7f3",
    "pink-200": "#fbcfe8",
    "pink-300": "#f9a8d4",
    "pink-400": "#f472b6",
    "pink-500": "#ec4899",
    "pink-600": "#db2777",
    "pink-700": "#be185d"
  };
  return colors[colorClass] || colorClass;
}
var SPACING_SCALE = [
  { value: "0", label: "0", px: 0 },
  { value: "px", label: "1px", px: 1 },
  { value: "0.5", label: "0.5", px: 2 },
  { value: "1", label: "1", px: 4 },
  { value: "1.5", label: "1.5", px: 6 },
  { value: "2", label: "2", px: 8 },
  { value: "2.5", label: "2.5", px: 10 },
  { value: "3", label: "3", px: 12 },
  { value: "3.5", label: "3.5", px: 14 },
  { value: "4", label: "4", px: 16 },
  { value: "5", label: "5", px: 20 },
  { value: "6", label: "6", px: 24 },
  { value: "7", label: "7", px: 28 },
  { value: "8", label: "8", px: 32 },
  { value: "9", label: "9", px: 36 },
  { value: "10", label: "10", px: 40 },
  { value: "11", label: "11", px: 44 },
  { value: "12", label: "12", px: 48 },
  { value: "14", label: "14", px: 56 },
  { value: "16", label: "16", px: 64 },
  { value: "20", label: "20", px: 80 },
  { value: "24", label: "24", px: 96 },
  { value: "28", label: "28", px: 112 },
  { value: "32", label: "32", px: 128 },
  { value: "36", label: "36", px: 144 },
  { value: "40", label: "40", px: 160 },
  { value: "44", label: "44", px: 176 },
  { value: "48", label: "48", px: 192 },
  { value: "52", label: "52", px: 208 },
  { value: "56", label: "56", px: 224 },
  { value: "60", label: "60", px: 240 },
  { value: "64", label: "64", px: 256 },
  { value: "72", label: "72", px: 288 },
  { value: "80", label: "80", px: 320 },
  { value: "96", label: "96", px: 384 }
];

// src/components/panels/SpacingSection.tsx
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
function SpacingSection({ currentClasses, computedStyle, onUpdate }) {
  const getValue = (prefix) => extractClassValue(currentClasses, prefix) || "";
  const handleSpacingChange = (prefix, value) => {
    const toRemove = removeClassesWithPrefix(currentClasses, prefix);
    onUpdate({
      remove: toRemove,
      add: value && value !== "0" ? [`${prefix}-${value}`] : []
    });
  };
  const SpacingInput = ({ prefix, position }) => {
    const value = getValue(prefix);
    const displayValue = value || "0";
    const cycleValue = (direction) => {
      const currentIndex = SPACING_SCALE.findIndex((s) => s.value === (value || "0"));
      const newIndex = Math.max(0, Math.min(SPACING_SCALE.length - 1, currentIndex + direction));
      handleSpacingChange(prefix, SPACING_SCALE[newIndex].value);
    };
    return /* @__PURE__ */ jsx3("div", { className: `mowse-spacing-input ${position}`, children: /* @__PURE__ */ jsx3(
      "input",
      {
        type: "text",
        value: displayValue,
        onChange: (e) => handleSpacingChange(prefix, e.target.value),
        onWheel: (e) => {
          e.preventDefault();
          cycleValue(e.deltaY > 0 ? -1 : 1);
        },
        title: `${prefix}: ${displayValue}`
      }
    ) });
  };
  return /* @__PURE__ */ jsxs3(SectionWrapper, { title: "Spacing", children: [
    /* @__PURE__ */ jsx3("div", { className: "mowse-box-model", children: /* @__PURE__ */ jsxs3("div", { className: "mowse-box-margin", children: [
      /* @__PURE__ */ jsx3("div", { className: "mowse-box-label margin-label", children: "margin" }),
      /* @__PURE__ */ jsx3(SpacingInput, { prefix: "mt", position: "top" }),
      /* @__PURE__ */ jsx3(SpacingInput, { prefix: "mr", position: "right" }),
      /* @__PURE__ */ jsx3(SpacingInput, { prefix: "mb", position: "bottom" }),
      /* @__PURE__ */ jsx3(SpacingInput, { prefix: "ml", position: "left" }),
      /* @__PURE__ */ jsxs3("div", { className: "mowse-box-padding", children: [
        /* @__PURE__ */ jsx3("div", { className: "mowse-box-label padding-label", children: "padding" }),
        /* @__PURE__ */ jsx3(SpacingInput, { prefix: "pt", position: "top" }),
        /* @__PURE__ */ jsx3(SpacingInput, { prefix: "pr", position: "right" }),
        /* @__PURE__ */ jsx3(SpacingInput, { prefix: "pb", position: "bottom" }),
        /* @__PURE__ */ jsx3(SpacingInput, { prefix: "pl", position: "left" }),
        /* @__PURE__ */ jsx3("div", { className: "mowse-box-content", children: "content" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs3("div", { className: "mowse-spacing-quick", children: [
      /* @__PURE__ */ jsxs3("div", { className: "mowse-spacing-row", children: [
        /* @__PURE__ */ jsx3("label", { children: "All Padding" }),
        /* @__PURE__ */ jsxs3(
          "select",
          {
            value: getValue("p"),
            onChange: (e) => {
              const toRemove = [
                ...removeClassesWithPrefix(currentClasses, "p"),
                ...removeClassesWithPrefix(currentClasses, "px"),
                ...removeClassesWithPrefix(currentClasses, "py"),
                ...removeClassesWithPrefix(currentClasses, "pt"),
                ...removeClassesWithPrefix(currentClasses, "pr"),
                ...removeClassesWithPrefix(currentClasses, "pb"),
                ...removeClassesWithPrefix(currentClasses, "pl")
              ];
              onUpdate({
                remove: [...new Set(toRemove)],
                add: e.target.value ? [`p-${e.target.value}`] : []
              });
            },
            children: [
              /* @__PURE__ */ jsx3("option", { value: "", children: "\u2014" }),
              SPACING_SCALE.slice(0, 20).map((s) => /* @__PURE__ */ jsxs3("option", { value: s.value, children: [
                s.label,
                " (",
                s.px,
                "px)"
              ] }, s.value))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs3("div", { className: "mowse-spacing-row", children: [
        /* @__PURE__ */ jsx3("label", { children: "All Margin" }),
        /* @__PURE__ */ jsxs3(
          "select",
          {
            value: getValue("m"),
            onChange: (e) => {
              const toRemove = [
                ...removeClassesWithPrefix(currentClasses, "m"),
                ...removeClassesWithPrefix(currentClasses, "mx"),
                ...removeClassesWithPrefix(currentClasses, "my"),
                ...removeClassesWithPrefix(currentClasses, "mt"),
                ...removeClassesWithPrefix(currentClasses, "mr"),
                ...removeClassesWithPrefix(currentClasses, "mb"),
                ...removeClassesWithPrefix(currentClasses, "ml")
              ];
              onUpdate({
                remove: [...new Set(toRemove)],
                add: e.target.value ? [`m-${e.target.value}`] : []
              });
            },
            children: [
              /* @__PURE__ */ jsx3("option", { value: "", children: "\u2014" }),
              SPACING_SCALE.slice(0, 20).map((s) => /* @__PURE__ */ jsxs3("option", { value: s.value, children: [
                s.label,
                " (",
                s.px,
                "px)"
              ] }, s.value))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs3("div", { className: "mowse-spacing-row", children: [
        /* @__PURE__ */ jsx3("label", { children: "Padding X" }),
        /* @__PURE__ */ jsxs3(
          "select",
          {
            value: getValue("px"),
            onChange: (e) => {
              const toRemove = [
                ...removeClassesWithPrefix(currentClasses, "px"),
                ...removeClassesWithPrefix(currentClasses, "pl"),
                ...removeClassesWithPrefix(currentClasses, "pr")
              ];
              onUpdate({
                remove: [...new Set(toRemove)],
                add: e.target.value ? [`px-${e.target.value}`] : []
              });
            },
            children: [
              /* @__PURE__ */ jsx3("option", { value: "", children: "\u2014" }),
              SPACING_SCALE.slice(0, 20).map((s) => /* @__PURE__ */ jsx3("option", { value: s.value, children: s.label }, s.value))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs3("div", { className: "mowse-spacing-row", children: [
        /* @__PURE__ */ jsx3("label", { children: "Padding Y" }),
        /* @__PURE__ */ jsxs3(
          "select",
          {
            value: getValue("py"),
            onChange: (e) => {
              const toRemove = [
                ...removeClassesWithPrefix(currentClasses, "py"),
                ...removeClassesWithPrefix(currentClasses, "pt"),
                ...removeClassesWithPrefix(currentClasses, "pb")
              ];
              onUpdate({
                remove: [...new Set(toRemove)],
                add: e.target.value ? [`py-${e.target.value}`] : []
              });
            },
            children: [
              /* @__PURE__ */ jsx3("option", { value: "", children: "\u2014" }),
              SPACING_SCALE.slice(0, 20).map((s) => /* @__PURE__ */ jsx3("option", { value: s.value, children: s.label }, s.value))
            ]
          }
        )
      ] })
    ] })
  ] });
}

// src/components/panels/SizeSection.tsx
import "react";
import { Fragment as Fragment2, jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
var WIDTH_OPTIONS = [
  { value: "", label: "Auto" },
  { value: "full", label: "100%" },
  { value: "1/2", label: "50%" },
  { value: "1/3", label: "33%" },
  { value: "2/3", label: "66%" },
  { value: "1/4", label: "25%" },
  { value: "3/4", label: "75%" },
  { value: "screen", label: "100vw" },
  { value: "min", label: "min-content" },
  { value: "max", label: "max-content" },
  { value: "fit", label: "fit-content" }
];
var HEIGHT_OPTIONS = [
  { value: "", label: "Auto" },
  { value: "full", label: "100%" },
  { value: "screen", label: "100vh" },
  { value: "min", label: "min-content" },
  { value: "max", label: "max-content" },
  { value: "fit", label: "fit-content" }
];
var SIZE_SCALE = [
  { value: "0", label: "0" },
  { value: "1", label: "4px" },
  { value: "2", label: "8px" },
  { value: "3", label: "12px" },
  { value: "4", label: "16px" },
  { value: "5", label: "20px" },
  { value: "6", label: "24px" },
  { value: "8", label: "32px" },
  { value: "10", label: "40px" },
  { value: "12", label: "48px" },
  { value: "16", label: "64px" },
  { value: "20", label: "80px" },
  { value: "24", label: "96px" },
  { value: "32", label: "128px" },
  { value: "40", label: "160px" },
  { value: "48", label: "192px" },
  { value: "56", label: "224px" },
  { value: "64", label: "256px" },
  { value: "72", label: "288px" },
  { value: "80", label: "320px" },
  { value: "96", label: "384px" }
];
var MAX_WIDTH_OPTIONS = [
  { value: "", label: "None" },
  { value: "xs", label: "320px" },
  { value: "sm", label: "384px" },
  { value: "md", label: "448px" },
  { value: "lg", label: "512px" },
  { value: "xl", label: "576px" },
  { value: "2xl", label: "672px" },
  { value: "3xl", label: "768px" },
  { value: "4xl", label: "896px" },
  { value: "5xl", label: "1024px" },
  { value: "6xl", label: "1152px" },
  { value: "7xl", label: "1280px" },
  { value: "full", label: "100%" },
  { value: "prose", label: "65ch" },
  { value: "screen-sm", label: "640px" },
  { value: "screen-md", label: "768px" },
  { value: "screen-lg", label: "1024px" },
  { value: "screen-xl", label: "1280px" },
  { value: "screen-2xl", label: "1536px" }
];
function SizeSection({ currentClasses, computedStyle, onUpdate }) {
  const getValue = (prefix) => extractClassValue(currentClasses, prefix) || "";
  const handleChange = (prefix, value) => {
    const toRemove = removeClassesWithPrefix(currentClasses, prefix);
    onUpdate({
      remove: toRemove,
      add: value ? [`${prefix}-${value}`] : []
    });
  };
  return /* @__PURE__ */ jsxs4(Fragment2, { children: [
    /* @__PURE__ */ jsxs4(SectionWrapper, { title: "Width", children: [
      /* @__PURE__ */ jsx4(Row, { label: "Width", children: /* @__PURE__ */ jsx4(
        Select,
        {
          value: getValue("w"),
          options: WIDTH_OPTIONS,
          onChange: (v) => handleChange("w", v)
        }
      ) }),
      /* @__PURE__ */ jsx4(Row, { label: "Fixed", children: /* @__PURE__ */ jsxs4(
        "select",
        {
          className: "mowse-select",
          value: getValue("w"),
          onChange: (e) => handleChange("w", e.target.value),
          children: [
            /* @__PURE__ */ jsx4("option", { value: "", children: "\u2014" }),
            SIZE_SCALE.map((s) => /* @__PURE__ */ jsx4("option", { value: s.value, children: s.label }, s.value))
          ]
        }
      ) }),
      /* @__PURE__ */ jsx4(Row, { label: "Min Width", children: /* @__PURE__ */ jsx4(
        Select,
        {
          value: getValue("min-w"),
          options: [{ value: "", label: "None" }, ...WIDTH_OPTIONS.slice(1)],
          onChange: (v) => handleChange("min-w", v)
        }
      ) }),
      /* @__PURE__ */ jsx4(Row, { label: "Max Width", children: /* @__PURE__ */ jsx4(
        Select,
        {
          value: getValue("max-w"),
          options: MAX_WIDTH_OPTIONS,
          onChange: (v) => handleChange("max-w", v)
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxs4(SectionWrapper, { title: "Height", children: [
      /* @__PURE__ */ jsx4(Row, { label: "Height", children: /* @__PURE__ */ jsx4(
        Select,
        {
          value: getValue("h"),
          options: HEIGHT_OPTIONS,
          onChange: (v) => handleChange("h", v)
        }
      ) }),
      /* @__PURE__ */ jsx4(Row, { label: "Fixed", children: /* @__PURE__ */ jsxs4(
        "select",
        {
          className: "mowse-select",
          value: getValue("h"),
          onChange: (e) => handleChange("h", e.target.value),
          children: [
            /* @__PURE__ */ jsx4("option", { value: "", children: "\u2014" }),
            SIZE_SCALE.map((s) => /* @__PURE__ */ jsx4("option", { value: s.value, children: s.label }, s.value))
          ]
        }
      ) }),
      /* @__PURE__ */ jsx4(Row, { label: "Min Height", children: /* @__PURE__ */ jsx4(
        Select,
        {
          value: getValue("min-h"),
          options: [{ value: "", label: "None" }, { value: "full", label: "100%" }, { value: "screen", label: "100vh" }],
          onChange: (v) => handleChange("min-h", v)
        }
      ) }),
      /* @__PURE__ */ jsx4(Row, { label: "Max Height", children: /* @__PURE__ */ jsx4(
        Select,
        {
          value: getValue("max-h"),
          options: [{ value: "", label: "None" }, { value: "full", label: "100%" }, { value: "screen", label: "100vh" }],
          onChange: (v) => handleChange("max-h", v)
        }
      ) })
    ] }),
    /* @__PURE__ */ jsx4(SectionWrapper, { title: "Overflow", children: /* @__PURE__ */ jsx4(Row, { label: "Overflow", children: /* @__PURE__ */ jsx4(
      Select,
      {
        value: getValue("overflow") || "visible",
        options: [
          { value: "", label: "Visible" },
          { value: "hidden", label: "Hidden" },
          { value: "scroll", label: "Scroll" },
          { value: "auto", label: "Auto" }
        ],
        onChange: (v) => handleChange("overflow", v)
      }
    ) }) })
  ] });
}

// src/components/panels/LayoutSection.tsx
import "react";
import { Fragment as Fragment3, jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
var DISPLAY_OPTIONS = [
  { value: "block", label: "Block", icon: "\u25AD" },
  { value: "flex", label: "Flex", icon: "\u229F" },
  { value: "grid", label: "Grid", icon: "\u229E" },
  { value: "inline", label: "Inline", icon: "\u2014" },
  { value: "inline-block", label: "I-Block", icon: "\u25AB" },
  { value: "hidden", label: "Hidden", icon: "\u2715" }
];
var FLEX_DIRECTION_OPTIONS = [
  { value: "flex-row", label: "Row", icon: "\u2192" },
  { value: "flex-row-reverse", label: "Row Rev", icon: "\u2190" },
  { value: "flex-col", label: "Column", icon: "\u2193" },
  { value: "flex-col-reverse", label: "Col Rev", icon: "\u2191" }
];
var JUSTIFY_OPTIONS = [
  { value: "justify-start", label: "Start", icon: "\u22A2" },
  { value: "justify-center", label: "Center", icon: "\u22A1" },
  { value: "justify-end", label: "End", icon: "\u22A3" },
  { value: "justify-between", label: "Between", icon: "\u22A2\u22A3" },
  { value: "justify-around", label: "Around", icon: "\u22EF" },
  { value: "justify-evenly", label: "Evenly", icon: "\u2261" }
];
var ALIGN_OPTIONS = [
  { value: "items-start", label: "Start", icon: "\u22A4" },
  { value: "items-center", label: "Center", icon: "\u22A1" },
  { value: "items-end", label: "End", icon: "\u22A5" },
  { value: "items-stretch", label: "Stretch", icon: "\u2195" },
  { value: "items-baseline", label: "Baseline", icon: "\u2014" }
];
var FLEX_WRAP_OPTIONS = [
  { value: "flex-nowrap", label: "No Wrap", icon: "\u2192" },
  { value: "flex-wrap", label: "Wrap", icon: "\u21A9" },
  { value: "flex-wrap-reverse", label: "Wrap Rev", icon: "\u21AA" }
];
var GAP_OPTIONS = [
  { value: "0", label: "0" },
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "4", label: "4" },
  { value: "5", label: "5" },
  { value: "6", label: "6" },
  { value: "8", label: "8" },
  { value: "10", label: "10" },
  { value: "12", label: "12" },
  { value: "16", label: "16" }
];
function LayoutSection({ currentClasses, computedStyle, onUpdate }) {
  const getDisplay = () => {
    if (currentClasses.includes("hidden")) return "hidden";
    if (currentClasses.includes("inline-block")) return "inline-block";
    if (currentClasses.includes("inline-flex")) return "inline-flex";
    if (currentClasses.includes("inline-grid")) return "inline-grid";
    if (currentClasses.includes("inline")) return "inline";
    if (currentClasses.includes("flex")) return "flex";
    if (currentClasses.includes("grid")) return "grid";
    if (currentClasses.includes("block")) return "block";
    return "";
  };
  const getCurrentValue = (prefixes) => {
    for (const prefix of prefixes) {
      const classes = currentClasses.split(/\s+/);
      const match = classes.find((c) => c.startsWith(prefix) || c === prefix);
      if (match) return match;
    }
    return "";
  };
  const handleDisplayChange = (value) => {
    const toRemove = ["block", "flex", "grid", "inline", "inline-block", "inline-flex", "inline-grid", "hidden"];
    onUpdate({
      remove: toRemove,
      add: value ? [value] : []
    });
  };
  const handleFlexDirectionChange = (value) => {
    const toRemove = removeClassesWithPrefix(currentClasses, "flex-row").concat(
      removeClassesWithPrefix(currentClasses, "flex-col")
    );
    onUpdate({
      remove: [...new Set(toRemove)],
      add: value ? [value] : []
    });
  };
  const handleJustifyChange = (value) => {
    const toRemove = removeClassesWithPrefix(currentClasses, "justify");
    onUpdate({
      remove: toRemove,
      add: value ? [value] : []
    });
  };
  const handleAlignChange = (value) => {
    const toRemove = removeClassesWithPrefix(currentClasses, "items");
    onUpdate({
      remove: toRemove,
      add: value ? [value] : []
    });
  };
  const handleWrapChange = (value) => {
    const toRemove = removeClassesWithPrefix(currentClasses, "flex-wrap").concat(
      removeClassesWithPrefix(currentClasses, "flex-nowrap")
    );
    onUpdate({
      remove: [...new Set(toRemove)],
      add: value ? [value] : []
    });
  };
  const handleGapChange = (value) => {
    const toRemove = removeClassesWithPrefix(currentClasses, "gap");
    onUpdate({
      remove: toRemove,
      add: value && value !== "0" ? [`gap-${value}`] : []
    });
  };
  const display = getDisplay();
  const isFlex = display === "flex" || display === "inline-flex";
  const isGrid = display === "grid" || display === "inline-grid";
  return /* @__PURE__ */ jsxs5(Fragment3, { children: [
    /* @__PURE__ */ jsx5(SectionWrapper, { title: "Display", children: /* @__PURE__ */ jsx5(Row, { label: "Display", children: /* @__PURE__ */ jsx5(
      ButtonGroup,
      {
        value: display,
        options: DISPLAY_OPTIONS,
        onChange: handleDisplayChange
      }
    ) }) }),
    isFlex && /* @__PURE__ */ jsxs5(SectionWrapper, { title: "Flexbox", children: [
      /* @__PURE__ */ jsx5(Row, { label: "Direction", children: /* @__PURE__ */ jsx5(
        ButtonGroup,
        {
          value: getCurrentValue(["flex-row", "flex-col", "flex-row-reverse", "flex-col-reverse"]),
          options: FLEX_DIRECTION_OPTIONS,
          onChange: handleFlexDirectionChange
        }
      ) }),
      /* @__PURE__ */ jsx5(Row, { label: "Justify", children: /* @__PURE__ */ jsx5(
        ButtonGroup,
        {
          value: getCurrentValue(["justify-start", "justify-center", "justify-end", "justify-between", "justify-around", "justify-evenly"]),
          options: JUSTIFY_OPTIONS,
          onChange: handleJustifyChange
        }
      ) }),
      /* @__PURE__ */ jsx5(Row, { label: "Align", children: /* @__PURE__ */ jsx5(
        ButtonGroup,
        {
          value: getCurrentValue(["items-start", "items-center", "items-end", "items-stretch", "items-baseline"]),
          options: ALIGN_OPTIONS,
          onChange: handleAlignChange
        }
      ) }),
      /* @__PURE__ */ jsx5(Row, { label: "Wrap", children: /* @__PURE__ */ jsx5(
        ButtonGroup,
        {
          value: getCurrentValue(["flex-nowrap", "flex-wrap", "flex-wrap-reverse"]),
          options: FLEX_WRAP_OPTIONS,
          onChange: handleWrapChange
        }
      ) }),
      /* @__PURE__ */ jsx5(Row, { label: "Gap", children: /* @__PURE__ */ jsx5(
        Select,
        {
          value: extractClassValue(currentClasses, "gap") || "0",
          options: GAP_OPTIONS.map((o) => ({ value: o.value, label: o.label })),
          onChange: handleGapChange
        }
      ) })
    ] }),
    isGrid && /* @__PURE__ */ jsx5(SectionWrapper, { title: "Grid", children: /* @__PURE__ */ jsx5(Row, { label: "Gap", children: /* @__PURE__ */ jsx5(
      Select,
      {
        value: extractClassValue(currentClasses, "gap") || "0",
        options: GAP_OPTIONS.map((o) => ({ value: o.value, label: o.label })),
        onChange: handleGapChange
      }
    ) }) })
  ] });
}

// src/components/panels/TypographySection.tsx
import "react";
import { Fragment as Fragment4, jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
var FONT_SIZE_OPTIONS = [
  { value: "xs", label: "XS (12px)" },
  { value: "sm", label: "SM (14px)" },
  { value: "base", label: "Base (16px)" },
  { value: "lg", label: "LG (18px)" },
  { value: "xl", label: "XL (20px)" },
  { value: "2xl", label: "2XL (24px)" },
  { value: "3xl", label: "3XL (30px)" },
  { value: "4xl", label: "4XL (36px)" },
  { value: "5xl", label: "5XL (48px)" },
  { value: "6xl", label: "6XL (60px)" },
  { value: "7xl", label: "7XL (72px)" },
  { value: "8xl", label: "8XL (96px)" },
  { value: "9xl", label: "9XL (128px)" }
];
var FONT_WEIGHT_OPTIONS = [
  { value: "thin", label: "100" },
  { value: "extralight", label: "200" },
  { value: "light", label: "300" },
  { value: "normal", label: "400" },
  { value: "medium", label: "500" },
  { value: "semibold", label: "600" },
  { value: "bold", label: "700" },
  { value: "extrabold", label: "800" },
  { value: "black", label: "900" }
];
var TEXT_ALIGN_OPTIONS = [
  { value: "text-left", label: "Left", icon: "\u22A2" },
  { value: "text-center", label: "Center", icon: "\u22A1" },
  { value: "text-right", label: "Right", icon: "\u22A3" },
  { value: "text-justify", label: "Justify", icon: "\u2261" }
];
var LINE_HEIGHT_OPTIONS = [
  { value: "none", label: "1" },
  { value: "tight", label: "1.25" },
  { value: "snug", label: "1.375" },
  { value: "normal", label: "1.5" },
  { value: "relaxed", label: "1.625" },
  { value: "loose", label: "2" }
];
var LETTER_SPACING_OPTIONS = [
  { value: "tighter", label: "Tighter" },
  { value: "tight", label: "Tight" },
  { value: "normal", label: "Normal" },
  { value: "wide", label: "Wide" },
  { value: "wider", label: "Wider" },
  { value: "widest", label: "Widest" }
];
var TEXT_COLORS = [
  "white",
  "black",
  "gray-100",
  "gray-200",
  "gray-300",
  "gray-400",
  "gray-500",
  "gray-600",
  "gray-700",
  "gray-800",
  "gray-900",
  "red-500",
  "red-600",
  "red-700",
  "orange-500",
  "orange-600",
  "yellow-500",
  "yellow-600",
  "green-500",
  "green-600",
  "green-700",
  "blue-500",
  "blue-600",
  "blue-700",
  "indigo-500",
  "indigo-600",
  "purple-500",
  "purple-600",
  "pink-500",
  "pink-600"
];
function TypographySection({ currentClasses, computedStyle, onUpdate }) {
  const getValue = (prefix) => extractClassValue(currentClasses, prefix) || "";
  const handleChange = (prefix, value) => {
    const toRemove = removeClassesWithPrefix(currentClasses, prefix);
    onUpdate({
      remove: toRemove,
      add: value ? [`${prefix}-${value}`] : []
    });
  };
  const handleTextAlignChange = (value) => {
    const toRemove = ["text-left", "text-center", "text-right", "text-justify"].filter(
      (c) => currentClasses.includes(c)
    );
    onUpdate({
      remove: toRemove,
      add: value ? [value] : []
    });
  };
  const getTextAlign = () => {
    if (currentClasses.includes("text-left")) return "text-left";
    if (currentClasses.includes("text-center")) return "text-center";
    if (currentClasses.includes("text-right")) return "text-right";
    if (currentClasses.includes("text-justify")) return "text-justify";
    return "";
  };
  const getTextColor = () => {
    const classes = currentClasses.split(/\s+/);
    for (const cls of classes) {
      if (cls.startsWith("text-") && !FONT_SIZE_OPTIONS.some((o) => cls === `text-${o.value}`)) {
        return cls.replace("text-", "");
      }
    }
    return "";
  };
  const handleTextColorChange = (color) => {
    const classes = currentClasses.split(/\s+/);
    const toRemove = classes.filter((cls) => {
      if (!cls.startsWith("text-")) return false;
      return !FONT_SIZE_OPTIONS.some((o) => cls === `text-${o.value}`);
    });
    onUpdate({
      remove: toRemove,
      add: color ? [`text-${color}`] : []
    });
  };
  return /* @__PURE__ */ jsxs6(Fragment4, { children: [
    /* @__PURE__ */ jsxs6(SectionWrapper, { title: "Font", children: [
      /* @__PURE__ */ jsx6(Row, { label: "Size", children: /* @__PURE__ */ jsx6(
        Select,
        {
          value: getValue("text"),
          options: [{ value: "", label: "Default" }, ...FONT_SIZE_OPTIONS],
          onChange: (v) => handleChange("text", v)
        }
      ) }),
      /* @__PURE__ */ jsx6(Row, { label: "Weight", children: /* @__PURE__ */ jsx6(
        Select,
        {
          value: getValue("font"),
          options: [{ value: "", label: "Default" }, ...FONT_WEIGHT_OPTIONS],
          onChange: (v) => handleChange("font", v)
        }
      ) }),
      /* @__PURE__ */ jsx6(Row, { label: "Color", children: /* @__PURE__ */ jsx6(
        ColorPicker,
        {
          value: getTextColor(),
          onChange: handleTextColorChange,
          colors: TEXT_COLORS
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxs6(SectionWrapper, { title: "Text", children: [
      /* @__PURE__ */ jsx6(Row, { label: "Align", children: /* @__PURE__ */ jsx6(
        ButtonGroup,
        {
          value: getTextAlign(),
          options: TEXT_ALIGN_OPTIONS,
          onChange: handleTextAlignChange
        }
      ) }),
      /* @__PURE__ */ jsx6(Row, { label: "Line Height", children: /* @__PURE__ */ jsx6(
        Select,
        {
          value: getValue("leading"),
          options: [{ value: "", label: "Default" }, ...LINE_HEIGHT_OPTIONS],
          onChange: (v) => handleChange("leading", v)
        }
      ) }),
      /* @__PURE__ */ jsx6(Row, { label: "Letter Spacing", children: /* @__PURE__ */ jsx6(
        Select,
        {
          value: getValue("tracking"),
          options: [{ value: "", label: "Default" }, ...LETTER_SPACING_OPTIONS],
          onChange: (v) => handleChange("tracking", v)
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxs6(SectionWrapper, { title: "Decoration", children: [
      /* @__PURE__ */ jsx6(Row, { label: "Style", children: /* @__PURE__ */ jsx6(
        ButtonGroup,
        {
          value: currentClasses.includes("underline") ? "underline" : currentClasses.includes("line-through") ? "line-through" : currentClasses.includes("no-underline") ? "no-underline" : "",
          options: [
            { value: "", label: "None", icon: "Aa" },
            { value: "underline", label: "Underline", icon: "U\u0332" },
            { value: "line-through", label: "Strike", icon: "S\u0336" }
          ],
          onChange: (value) => {
            onUpdate({
              remove: ["underline", "line-through", "no-underline"],
              add: value ? [value] : []
            });
          }
        }
      ) }),
      /* @__PURE__ */ jsx6(Row, { label: "Transform", children: /* @__PURE__ */ jsx6(
        ButtonGroup,
        {
          value: currentClasses.includes("uppercase") ? "uppercase" : currentClasses.includes("lowercase") ? "lowercase" : currentClasses.includes("capitalize") ? "capitalize" : "",
          options: [
            { value: "", label: "None", icon: "Aa" },
            { value: "uppercase", label: "Upper", icon: "AA" },
            { value: "lowercase", label: "Lower", icon: "aa" },
            { value: "capitalize", label: "Title", icon: "Aa" }
          ],
          onChange: (value) => {
            onUpdate({
              remove: ["uppercase", "lowercase", "capitalize", "normal-case"],
              add: value ? [value] : []
            });
          }
        }
      ) })
    ] })
  ] });
}

// src/components/panels/BackgroundSection.tsx
import "react";
import { jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
var BG_COLORS = [
  "transparent",
  "white",
  "black",
  "slate-50",
  "slate-100",
  "slate-200",
  "slate-300",
  "slate-400",
  "slate-500",
  "slate-600",
  "slate-700",
  "slate-800",
  "slate-900",
  "gray-50",
  "gray-100",
  "gray-200",
  "gray-300",
  "gray-400",
  "gray-500",
  "gray-600",
  "gray-700",
  "gray-800",
  "gray-900",
  "red-50",
  "red-100",
  "red-200",
  "red-300",
  "red-400",
  "red-500",
  "red-600",
  "red-700",
  "red-800",
  "red-900",
  "orange-50",
  "orange-100",
  "orange-200",
  "orange-300",
  "orange-400",
  "orange-500",
  "orange-600",
  "orange-700",
  "yellow-50",
  "yellow-100",
  "yellow-200",
  "yellow-300",
  "yellow-400",
  "yellow-500",
  "yellow-600",
  "yellow-700",
  "green-50",
  "green-100",
  "green-200",
  "green-300",
  "green-400",
  "green-500",
  "green-600",
  "green-700",
  "green-800",
  "green-900",
  "blue-50",
  "blue-100",
  "blue-200",
  "blue-300",
  "blue-400",
  "blue-500",
  "blue-600",
  "blue-700",
  "blue-800",
  "blue-900",
  "indigo-50",
  "indigo-100",
  "indigo-200",
  "indigo-300",
  "indigo-400",
  "indigo-500",
  "indigo-600",
  "indigo-700",
  "purple-50",
  "purple-100",
  "purple-200",
  "purple-300",
  "purple-400",
  "purple-500",
  "purple-600",
  "purple-700",
  "pink-50",
  "pink-100",
  "pink-200",
  "pink-300",
  "pink-400",
  "pink-500",
  "pink-600",
  "pink-700"
];
var OPACITY_OPTIONS = [
  { value: "0", label: "0%" },
  { value: "5", label: "5%" },
  { value: "10", label: "10%" },
  { value: "20", label: "20%" },
  { value: "25", label: "25%" },
  { value: "30", label: "30%" },
  { value: "40", label: "40%" },
  { value: "50", label: "50%" },
  { value: "60", label: "60%" },
  { value: "70", label: "70%" },
  { value: "75", label: "75%" },
  { value: "80", label: "80%" },
  { value: "90", label: "90%" },
  { value: "95", label: "95%" },
  { value: "100", label: "100%" }
];
function BackgroundSection({ currentClasses, computedStyle, onUpdate }) {
  const getBgColor = () => {
    const classes = currentClasses.split(/\s+/);
    for (const cls of classes) {
      if (cls.startsWith("bg-") && !cls.startsWith("bg-gradient") && !cls.startsWith("bg-opacity")) {
        return cls.replace("bg-", "");
      }
    }
    return "";
  };
  const handleBgColorChange = (color) => {
    const classes = currentClasses.split(/\s+/);
    const toRemove = classes.filter(
      (cls) => cls.startsWith("bg-") && !cls.startsWith("bg-gradient") && !cls.startsWith("bg-opacity")
    );
    onUpdate({
      remove: toRemove,
      add: color ? [`bg-${color}`] : []
    });
  };
  const getValue = (prefix) => extractClassValue(currentClasses, prefix) || "";
  const handleChange = (prefix, value) => {
    const toRemove = removeClassesWithPrefix(currentClasses, prefix);
    onUpdate({
      remove: toRemove,
      add: value ? [`${prefix}-${value}`] : []
    });
  };
  const currentBgColor = getBgColor();
  return /* @__PURE__ */ jsxs7(SectionWrapper, { title: "Background", children: [
    /* @__PURE__ */ jsx7(Row, { label: "Color", children: /* @__PURE__ */ jsxs7("div", { className: "mowse-color-preview-row", children: [
      /* @__PURE__ */ jsx7(
        "div",
        {
          className: "mowse-color-preview",
          style: { backgroundColor: getTailwindColor(currentBgColor) }
        }
      ),
      /* @__PURE__ */ jsx7("span", { className: "mowse-color-name", children: currentBgColor || "None" })
    ] }) }),
    /* @__PURE__ */ jsx7("div", { className: "mowse-color-grid", children: /* @__PURE__ */ jsx7(
      ColorPicker,
      {
        value: currentBgColor,
        onChange: handleBgColorChange,
        colors: BG_COLORS
      }
    ) }),
    /* @__PURE__ */ jsx7(Row, { label: "Opacity", children: /* @__PURE__ */ jsx7(
      "select",
      {
        className: "mowse-select",
        value: getValue("bg-opacity") || "100",
        onChange: (e) => handleChange("bg-opacity", e.target.value === "100" ? "" : e.target.value),
        children: OPACITY_OPTIONS.map((o) => /* @__PURE__ */ jsx7("option", { value: o.value, children: o.label }, o.value))
      }
    ) })
  ] });
}

// src/components/panels/BorderSection.tsx
import "react";
import { jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
var BORDER_COLORS = [
  "transparent",
  "white",
  "black",
  "gray-200",
  "gray-300",
  "gray-400",
  "gray-500",
  "gray-600",
  "gray-700",
  "red-300",
  "red-400",
  "red-500",
  "red-600",
  "orange-300",
  "orange-400",
  "orange-500",
  "yellow-300",
  "yellow-400",
  "yellow-500",
  "green-300",
  "green-400",
  "green-500",
  "green-600",
  "blue-300",
  "blue-400",
  "blue-500",
  "blue-600",
  "indigo-300",
  "indigo-400",
  "indigo-500",
  "purple-300",
  "purple-400",
  "purple-500",
  "pink-300",
  "pink-400",
  "pink-500"
];
function BorderSection({ currentClasses, computedStyle, onUpdate }) {
  const hasBorder = () => {
    return currentClasses.split(/\s+/).some(
      (c) => c === "border" || c.startsWith("border-") && !c.startsWith("border-t-") && !c.startsWith("border-r-") && !c.startsWith("border-b-") && !c.startsWith("border-l-")
    );
  };
  const getBorderWidth = () => {
    if (currentClasses.includes("border-0")) return "0";
    if (currentClasses.includes("border-2")) return "2";
    if (currentClasses.includes("border-4")) return "4";
    if (currentClasses.includes("border-8")) return "8";
    if (currentClasses.includes("border")) return "border";
    return "";
  };
  const getBorderColor = () => {
    const classes = currentClasses.split(/\s+/);
    for (const cls of classes) {
      if (cls.startsWith("border-") && !["0", "2", "4", "8", "t", "r", "b", "l", "x", "y"].some((w) => cls === `border-${w}` || cls.startsWith(`border-${w}-`))) {
        const color = cls.replace("border-", "");
        if (BORDER_COLORS.includes(color) || color.includes("-")) {
          return color;
        }
      }
    }
    return "";
  };
  const getBorderRadius = () => {
    if (currentClasses.includes("rounded-none")) return "none";
    if (currentClasses.includes("rounded-sm")) return "sm";
    if (currentClasses.includes("rounded-md")) return "md";
    if (currentClasses.includes("rounded-lg")) return "lg";
    if (currentClasses.includes("rounded-xl")) return "xl";
    if (currentClasses.includes("rounded-2xl")) return "2xl";
    if (currentClasses.includes("rounded-3xl")) return "3xl";
    if (currentClasses.includes("rounded-full")) return "full";
    if (currentClasses.includes("rounded")) return "rounded";
    return "";
  };
  const handleBorderWidthChange = (value) => {
    const toRemove = ["border", "border-0", "border-2", "border-4", "border-8"];
    let add = [];
    if (value === "border") {
      add = ["border"];
    } else if (value) {
      add = [`border-${value}`];
    }
    onUpdate({ remove: toRemove, add });
  };
  const handleBorderColorChange = (color) => {
    const classes = currentClasses.split(/\s+/);
    const toRemove = classes.filter((cls) => {
      if (!cls.startsWith("border-")) return false;
      const rest = cls.replace("border-", "");
      return BORDER_COLORS.includes(rest) || rest.includes("-");
    });
    onUpdate({
      remove: toRemove,
      add: color ? [`border-${color}`] : []
    });
  };
  const handleBorderRadiusChange = (value) => {
    const toRemove = ["rounded", "rounded-none", "rounded-sm", "rounded-md", "rounded-lg", "rounded-xl", "rounded-2xl", "rounded-3xl", "rounded-full"];
    let add = [];
    if (value === "rounded") {
      add = ["rounded"];
    } else if (value) {
      add = [`rounded-${value}`];
    }
    onUpdate({ remove: toRemove, add });
  };
  return /* @__PURE__ */ jsxs8(SectionWrapper, { title: "Border", children: [
    /* @__PURE__ */ jsx8(Row, { label: "Width", children: /* @__PURE__ */ jsx8(
      ButtonGroup,
      {
        value: getBorderWidth(),
        options: [
          { value: "", label: "None", icon: "\u25CB" },
          { value: "border", label: "1", icon: "1" },
          { value: "2", label: "2", icon: "2" },
          { value: "4", label: "4", icon: "4" }
        ],
        onChange: handleBorderWidthChange
      }
    ) }),
    /* @__PURE__ */ jsx8(Row, { label: "Color", children: /* @__PURE__ */ jsx8(
      ColorPicker,
      {
        value: getBorderColor(),
        onChange: handleBorderColorChange,
        colors: BORDER_COLORS
      }
    ) }),
    /* @__PURE__ */ jsx8(Row, { label: "Radius", children: /* @__PURE__ */ jsx8(
      ButtonGroup,
      {
        value: getBorderRadius(),
        options: [
          { value: "", label: "None", icon: "\u25A1" },
          { value: "rounded", label: "SM", icon: "\u25A2" },
          { value: "md", label: "MD", icon: "\u25FB" },
          { value: "lg", label: "LG", icon: "\u25CB" },
          { value: "full", label: "Full", icon: "\u25CF" }
        ],
        onChange: handleBorderRadiusChange
      }
    ) })
  ] });
}

// src/components/panels/EffectsSection.tsx
import "react";
import { jsx as jsx9, jsxs as jsxs9 } from "react/jsx-runtime";
var OPACITY_OPTIONS2 = [
  { value: "0", label: "0%" },
  { value: "5", label: "5%" },
  { value: "10", label: "10%" },
  { value: "20", label: "20%" },
  { value: "25", label: "25%" },
  { value: "30", label: "30%" },
  { value: "40", label: "40%" },
  { value: "50", label: "50%" },
  { value: "60", label: "60%" },
  { value: "70", label: "70%" },
  { value: "75", label: "75%" },
  { value: "80", label: "80%" },
  { value: "90", label: "90%" },
  { value: "95", label: "95%" },
  { value: "100", label: "100%" }
];
function EffectsSection({ currentClasses, computedStyle, onUpdate }) {
  const getShadow = () => {
    if (currentClasses.includes("shadow-none")) return "none";
    if (currentClasses.includes("shadow-inner")) return "inner";
    if (currentClasses.includes("shadow-2xl")) return "2xl";
    if (currentClasses.includes("shadow-xl")) return "xl";
    if (currentClasses.includes("shadow-lg")) return "lg";
    if (currentClasses.includes("shadow-md")) return "md";
    if (currentClasses.includes("shadow-sm")) return "sm";
    if (currentClasses.includes("shadow")) return "shadow";
    return "";
  };
  const handleShadowChange = (value) => {
    const toRemove = ["shadow", "shadow-sm", "shadow-md", "shadow-lg", "shadow-xl", "shadow-2xl", "shadow-inner", "shadow-none"];
    let add = [];
    if (value === "shadow") {
      add = ["shadow"];
    } else if (value) {
      add = [`shadow-${value}`];
    }
    onUpdate({ remove: toRemove, add });
  };
  const getValue = (prefix) => extractClassValue(currentClasses, prefix) || "";
  const handleChange = (prefix, value) => {
    const toRemove = removeClassesWithPrefix(currentClasses, prefix);
    onUpdate({
      remove: toRemove,
      add: value ? [`${prefix}-${value}`] : []
    });
  };
  return /* @__PURE__ */ jsxs9(SectionWrapper, { title: "Effects", children: [
    /* @__PURE__ */ jsx9(Row, { label: "Shadow", children: /* @__PURE__ */ jsx9(
      ButtonGroup,
      {
        value: getShadow(),
        options: [
          { value: "", label: "None", icon: "\u25CB" },
          { value: "sm", label: "SM", icon: "\u25D4" },
          { value: "shadow", label: "MD", icon: "\u25D1" },
          { value: "lg", label: "LG", icon: "\u25D5" },
          { value: "xl", label: "XL", icon: "\u25CF" }
        ],
        onChange: handleShadowChange
      }
    ) }),
    /* @__PURE__ */ jsx9(Row, { label: "Opacity", children: /* @__PURE__ */ jsx9(
      "select",
      {
        className: "mowse-select",
        value: getValue("opacity") || "100",
        onChange: (e) => handleChange("opacity", e.target.value === "100" ? "" : e.target.value),
        children: OPACITY_OPTIONS2.map((o) => /* @__PURE__ */ jsx9("option", { value: o.value, children: o.label }, o.value))
      }
    ) }),
    /* @__PURE__ */ jsx9(Row, { label: "Cursor", children: /* @__PURE__ */ jsx9(
      Select,
      {
        value: getValue("cursor"),
        options: [
          { value: "", label: "Default" },
          { value: "pointer", label: "Pointer" },
          { value: "wait", label: "Wait" },
          { value: "text", label: "Text" },
          { value: "move", label: "Move" },
          { value: "not-allowed", label: "Not Allowed" },
          { value: "grab", label: "Grab" }
        ],
        onChange: (v) => handleChange("cursor", v)
      }
    ) }),
    /* @__PURE__ */ jsx9(Row, { label: "Pointer Events", children: /* @__PURE__ */ jsx9(
      ButtonGroup,
      {
        value: currentClasses.includes("pointer-events-none") ? "none" : currentClasses.includes("pointer-events-auto") ? "auto" : "",
        options: [
          { value: "", label: "Default", icon: "\u25CC" },
          { value: "auto", label: "Auto", icon: "\u2713" },
          { value: "none", label: "None", icon: "\u2715" }
        ],
        onChange: (value) => {
          onUpdate({
            remove: ["pointer-events-none", "pointer-events-auto"],
            add: value ? [`pointer-events-${value}`] : []
          });
        }
      }
    ) })
  ] });
}

// src/components/PropertyPanel.tsx
import { Fragment as Fragment5, jsx as jsx10, jsxs as jsxs10 } from "react/jsx-runtime";
var TABS = [
  { id: "layout", label: "Layout", icon: "\u229E" },
  { id: "spacing", label: "Spacing", icon: "\u2610" },
  { id: "size", label: "Size", icon: "\u2194" },
  { id: "typography", label: "Type", icon: "T" },
  { id: "style", label: "Style", icon: "\u25D0" }
];
function PropertyPanel({ element, onClassChange, onClose }) {
  const [activeTab, setActiveTab] = useState2("layout");
  const [showRawClasses, setShowRawClasses] = useState2(false);
  const [rawInput, setRawInput] = useState2("");
  const currentClasses = element.className || "";
  const computedStyle = useMemo(() => window.getComputedStyle(element), [element]);
  const handleUpdateClasses = useCallback2(
    (updates) => {
      const newClasses = updateClasses(currentClasses, updates);
      onClassChange(newClasses);
    },
    [currentClasses, onClassChange]
  );
  const handleRawAdd = useCallback2(() => {
    if (rawInput.trim()) {
      handleUpdateClasses({ add: rawInput.trim().split(/\s+/) });
      setRawInput("");
    }
  }, [rawInput, handleUpdateClasses]);
  const tagName = element.tagName.toLowerCase();
  const file = element.getAttribute("data-mowse-file") || "";
  const line = element.getAttribute("data-mowse-line") || "";
  return /* @__PURE__ */ jsxs10("div", { className: "mowse-panel", onClick: (e) => e.stopPropagation(), children: [
    /* @__PURE__ */ jsxs10("div", { className: "mowse-panel-header", children: [
      /* @__PURE__ */ jsxs10("div", { children: [
        /* @__PURE__ */ jsxs10("div", { className: "mowse-panel-title", children: [
          "<",
          tagName,
          ">"
        ] }),
        /* @__PURE__ */ jsxs10("div", { className: "mowse-panel-subtitle", children: [
          file,
          ":",
          line
        ] })
      ] }),
      /* @__PURE__ */ jsx10("button", { className: "mowse-panel-close", onClick: onClose, children: "\u2715" })
    ] }),
    /* @__PURE__ */ jsx10("div", { className: "mowse-tabs", children: TABS.map((tab) => /* @__PURE__ */ jsxs10(
      "button",
      {
        className: `mowse-tab ${activeTab === tab.id ? "active" : ""}`,
        onClick: () => setActiveTab(tab.id),
        title: tab.label,
        children: [
          /* @__PURE__ */ jsx10("span", { className: "mowse-tab-icon", children: tab.icon }),
          /* @__PURE__ */ jsx10("span", { className: "mowse-tab-label", children: tab.label })
        ]
      },
      tab.id
    )) }),
    /* @__PURE__ */ jsxs10("div", { className: "mowse-panel-content", children: [
      activeTab === "layout" && /* @__PURE__ */ jsx10(
        LayoutSection,
        {
          currentClasses,
          computedStyle,
          onUpdate: handleUpdateClasses
        }
      ),
      activeTab === "spacing" && /* @__PURE__ */ jsx10(
        SpacingSection,
        {
          currentClasses,
          computedStyle,
          onUpdate: handleUpdateClasses
        }
      ),
      activeTab === "size" && /* @__PURE__ */ jsx10(
        SizeSection,
        {
          currentClasses,
          computedStyle,
          onUpdate: handleUpdateClasses
        }
      ),
      activeTab === "typography" && /* @__PURE__ */ jsx10(
        TypographySection,
        {
          currentClasses,
          computedStyle,
          onUpdate: handleUpdateClasses
        }
      ),
      activeTab === "style" && /* @__PURE__ */ jsxs10(Fragment5, { children: [
        /* @__PURE__ */ jsx10(
          BackgroundSection,
          {
            currentClasses,
            computedStyle,
            onUpdate: handleUpdateClasses
          }
        ),
        /* @__PURE__ */ jsx10(
          BorderSection,
          {
            currentClasses,
            computedStyle,
            onUpdate: handleUpdateClasses
          }
        ),
        /* @__PURE__ */ jsx10(
          EffectsSection,
          {
            currentClasses,
            computedStyle,
            onUpdate: handleUpdateClasses
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs10("div", { className: "mowse-panel-footer", children: [
      /* @__PURE__ */ jsxs10(
        "button",
        {
          className: "mowse-raw-toggle",
          onClick: () => setShowRawClasses(!showRawClasses),
          children: [
            showRawClasses ? "\u25BC" : "\u25B6",
            " Raw Classes"
          ]
        }
      ),
      showRawClasses && /* @__PURE__ */ jsxs10("div", { className: "mowse-raw-section", children: [
        /* @__PURE__ */ jsx10("div", { className: "mowse-raw-classes", children: currentClasses.split(/\s+/).filter(Boolean).map((cls, i) => /* @__PURE__ */ jsxs10("span", { className: "mowse-class-tag", children: [
          cls,
          /* @__PURE__ */ jsx10(
            "button",
            {
              className: "mowse-class-remove",
              onClick: () => handleUpdateClasses({ remove: [cls] }),
              children: "\xD7"
            }
          )
        ] }, i)) }),
        /* @__PURE__ */ jsxs10("div", { className: "mowse-raw-input-row", children: [
          /* @__PURE__ */ jsx10(
            "input",
            {
              type: "text",
              className: "mowse-class-input",
              placeholder: "Add class...",
              value: rawInput,
              onChange: (e) => setRawInput(e.target.value),
              onKeyDown: (e) => e.key === "Enter" && handleRawAdd()
            }
          ),
          /* @__PURE__ */ jsx10("button", { className: "mowse-add-btn", onClick: handleRawAdd, children: "+" })
        ] })
      ] })
    ] })
  ] });
}

// src/components/DropIndicator.tsx
import { useState as useState3, useEffect as useEffect2 } from "react";
import { jsx as jsx11 } from "react/jsx-runtime";
function DropIndicator({ targetElement, position }) {
  const [bounds, setBounds] = useState3(null);
  useEffect2(() => {
    const updateBounds = () => {
      setBounds(targetElement.getBoundingClientRect());
    };
    updateBounds();
    window.addEventListener("scroll", updateBounds, true);
    window.addEventListener("resize", updateBounds);
    return () => {
      window.removeEventListener("scroll", updateBounds, true);
      window.removeEventListener("resize", updateBounds);
    };
  }, [targetElement]);
  if (!bounds) return null;
  const indicatorY = position === "before" ? bounds.top : bounds.bottom;
  const padding = 8;
  return /* @__PURE__ */ jsx11(
    "div",
    {
      className: "mowse-drop-indicator",
      style: {
        left: bounds.left - padding,
        top: indicatorY - 1.5,
        // Center the 3px line
        width: bounds.width + padding * 2
      }
    }
  );
}

// src/hooks/useElementSelection.ts
import { useState as useState4, useCallback as useCallback3 } from "react";
function useElementSelection() {
  const [selectedElement, setSelectedElement] = useState4(null);
  const [hoveredElement, setHoveredElement] = useState4(null);
  const selectElement = useCallback3((element) => {
    setSelectedElement(element);
  }, []);
  const hoverElement = useCallback3((element) => {
    setHoveredElement(element);
  }, []);
  const clearSelection = useCallback3(() => {
    setSelectedElement(null);
    setHoveredElement(null);
  }, []);
  return {
    selectedElement,
    hoveredElement,
    selectElement,
    hoverElement,
    clearSelection
  };
}

// src/hooks/useWebSocket.ts
import { useEffect as useEffect3, useRef, useState as useState5, useCallback as useCallback4 } from "react";
function useWebSocket(url) {
  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  const [isConnected, setIsConnected] = useState5(false);
  const [lastMessage, setLastMessage] = useState5(null);
  useEffect3(() => {
    const connect = () => {
      try {
        const ws = new WebSocket(url);
        ws.onopen = () => {
          setIsConnected(true);
          console.log("[mowse] Connected to server");
          ws.send(JSON.stringify({ type: "PING" }));
        };
        ws.onclose = () => {
          setIsConnected(false);
          console.log("[mowse] Disconnected from server");
          reconnectTimeoutRef.current = window.setTimeout(() => {
            console.log("[mowse] Attempting to reconnect...");
            connect();
          }, 2e3);
        };
        ws.onerror = (error) => {
          console.error("[mowse] WebSocket error:", error);
        };
        ws.onmessage = (event) => {
          try {
            const message = JSON.parse(event.data);
            setLastMessage(message);
          } catch (e) {
            console.error("[mowse] Failed to parse message:", e);
          }
        };
        wsRef.current = ws;
      } catch (error) {
        console.error("[mowse] Failed to connect:", error);
        reconnectTimeoutRef.current = window.setTimeout(connect, 2e3);
      }
    };
    connect();
    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [url]);
  const send = useCallback4((message) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(message));
    } else {
      console.warn("[mowse] WebSocket not connected, message not sent");
    }
  }, []);
  return { send, lastMessage, isConnected };
}

// src/hooks/useDragDrop.ts
import { useState as useState6, useCallback as useCallback5, useRef as useRef2 } from "react";
import { hasMowseAttributes, getSourceLocation } from "@mowse/shared";
function useDragDrop() {
  const [state, setState] = useState6({
    isDragging: false,
    draggedElement: null,
    dropTarget: null,
    siblings: []
  });
  const siblingsRef = useRef2([]);
  const findSiblings = useCallback5((element) => {
    const parent = element.parentElement;
    if (!parent) return [];
    const siblings = [];
    for (let i = 0; i < parent.children.length; i++) {
      const child = parent.children[i];
      if (hasMowseAttributes(child)) {
        siblings.push(child);
      }
    }
    return siblings;
  }, []);
  const startDrag = useCallback5((element) => {
    const siblings = findSiblings(element);
    siblingsRef.current = siblings;
    console.log("[mowse] Starting drag", {
      element: element.tagName,
      siblingsCount: siblings.length
    });
    setState({
      isDragging: true,
      draggedElement: element,
      dropTarget: null,
      siblings
    });
  }, [findSiblings]);
  const updateDropTarget = useCallback5((clientY, clientX) => {
    const siblings = siblingsRef.current;
    const draggedElement = state.draggedElement;
    if (!draggedElement || siblings.length < 2) {
      return;
    }
    let closestSibling = null;
    let closestPosition = "after";
    let closestDistance = Infinity;
    for (const sibling of siblings) {
      if (sibling === draggedElement) continue;
      const rect = sibling.getBoundingClientRect();
      const midY = rect.top + rect.height / 2;
      const distance = Math.abs(clientY - midY);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestSibling = sibling;
        closestPosition = clientY < midY ? "before" : "after";
      }
    }
    if (closestSibling) {
      setState((prev) => ({
        ...prev,
        dropTarget: {
          element: closestSibling,
          position: closestPosition
        }
      }));
    }
  }, [state.draggedElement]);
  const endDrag = useCallback5(() => {
    const { draggedElement, dropTarget } = state;
    if (!draggedElement || !dropTarget) {
      console.log("[mowse] No valid drop target");
      return null;
    }
    if (dropTarget.element === draggedElement) {
      console.log("[mowse] Dropping on self, ignoring");
      return null;
    }
    const sourceLocation = getSourceLocation(draggedElement);
    const targetLocation = getSourceLocation(dropTarget.element);
    if (!sourceLocation || !targetLocation) {
      console.log("[mowse] Missing source locations");
      return null;
    }
    const parent = draggedElement.parentElement;
    if (parent) {
      const children = Array.from(parent.children);
      const sourceIndex = children.indexOf(draggedElement);
      const targetIndex = children.indexOf(dropTarget.element);
      if (dropTarget.position === "before" && sourceIndex === targetIndex - 1 || dropTarget.position === "after" && sourceIndex === targetIndex + 1) {
        console.log("[mowse] Already in correct position");
        return null;
      }
    }
    console.log("[mowse] End drag", {
      source: sourceLocation,
      target: targetLocation,
      position: dropTarget.position
    });
    return {
      source: sourceLocation,
      target: targetLocation,
      position: dropTarget.position
    };
  }, [state.draggedElement, state.dropTarget]);
  const cancelDrag = useCallback5(() => {
    console.log("[mowse] Canceling drag");
    siblingsRef.current = [];
    setState({
      isDragging: false,
      draggedElement: null,
      dropTarget: null,
      siblings: []
    });
  }, []);
  const resetDrag = useCallback5(() => {
    siblingsRef.current = [];
    setState({
      isDragging: false,
      draggedElement: null,
      dropTarget: null,
      siblings: []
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
    resetDrag
  };
}

// src/components/Overlay.tsx
import { MOWSE_WS_URL } from "@mowse/shared";
import { jsx as jsx12, jsxs as jsxs11 } from "react/jsx-runtime";
function Overlay() {
  const [isActive, setIsActive] = useState7(false);
  const [status, setStatus] = useState7(null);
  const {
    selectedElement,
    hoveredElement,
    selectElement,
    hoverElement,
    clearSelection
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
    resetDrag
  } = useDragDrop();
  useEffect5(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "e") {
        e.preventDefault();
        setIsActive((prev) => !prev);
      }
      if (e.key === "Escape") {
        if (isDragging) {
          cancelDrag();
        } else if (selectedElement) {
          clearSelection();
        } else if (isActive) {
          setIsActive(false);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isActive, selectedElement, isDragging, clearSelection, cancelDrag]);
  useEffect5(() => {
    if (!lastMessage) return;
    switch (lastMessage.type) {
      case "UPDATE_SUCCESS":
        showStatus("Classes updated", "success");
        break;
      case "UPDATE_ERROR":
        showStatus(lastMessage.payload.error, "error");
        break;
    }
  }, [lastMessage]);
  const showStatus = useCallback6((message, type) => {
    setStatus({ message, type });
    setTimeout(() => setStatus(null), 2e3);
  }, []);
  const handleClassChange = useCallback6(
    (newClasses) => {
      if (!selectedElement) return;
      const file = selectedElement.getAttribute("data-mowse-file");
      const line = selectedElement.getAttribute("data-mowse-line");
      const column = selectedElement.getAttribute("data-mowse-column");
      if (!file || !line || !column) return;
      selectedElement.className = newClasses;
      send({
        type: "UPDATE_CLASSES",
        payload: {
          file,
          line: parseInt(line, 10),
          column: parseInt(column, 10),
          classes: newClasses
        }
      });
    },
    [selectedElement, send]
  );
  const handleDragStart = useCallback6((element) => {
    startDrag(element);
  }, [startDrag]);
  const handleDragMove = useCallback6((e) => {
    if (isDragging) {
      updateDropTarget(e.clientY, e.clientX);
    }
  }, [isDragging, updateDropTarget]);
  const handleDrop = useCallback6(() => {
    if (!isDragging) return;
    const result = endDrag();
    if (result) {
      send({
        type: "REORDER_ELEMENT",
        payload: {
          source: result.source,
          target: result.target,
          position: result.position
        }
      });
      showStatus("Element reordered", "success");
    }
    resetDrag();
  }, [isDragging, endDrag, send, resetDrag, showStatus]);
  const handleMouseMove = useCallback6(
    (e) => {
      if (!isActive) return;
      const elements = document.elementsFromPoint(e.clientX, e.clientY);
      const target = elements.find(
        (el) => el.hasAttribute("data-mowse-file") && !el.closest("#mowse-overlay-root")
      );
      hoverElement(target || null);
    },
    [isActive, hoverElement]
  );
  const handleClick = useCallback6(
    (e) => {
      if (!isActive) return;
      e.preventDefault();
      e.stopPropagation();
      const elements = document.elementsFromPoint(e.clientX, e.clientY);
      const target = elements.find(
        (el) => el.hasAttribute("data-mowse-file") && !el.closest("#mowse-overlay-root")
      );
      if (target) {
        selectElement(target);
      }
    },
    [isActive, selectElement]
  );
  return /* @__PURE__ */ jsxs11("div", { className: `mowse-overlay ${isActive ? "active" : ""}`, children: [
    isActive && /* @__PURE__ */ jsx12(
      "div",
      {
        className: "mowse-click-capture",
        onMouseMove: handleMouseMove,
        onClick: handleClick
      }
    ),
    isActive && hoveredElement && hoveredElement !== selectedElement && !isDragging && /* @__PURE__ */ jsx12(SelectionBox, { element: hoveredElement, type: "hover" }),
    selectedElement && /* @__PURE__ */ jsx12(
      SelectionBox,
      {
        element: selectedElement,
        type: "selected",
        onDragStart: handleDragStart,
        isDragging: isDragging && draggedElement === selectedElement
      }
    ),
    isDragging && dropTarget && /* @__PURE__ */ jsx12(
      DropIndicator,
      {
        targetElement: dropTarget.element,
        position: dropTarget.position
      }
    ),
    isDragging && /* @__PURE__ */ jsx12(
      "div",
      {
        className: "mowse-drag-layer",
        onMouseMove: handleDragMove,
        onMouseUp: handleDrop
      }
    ),
    selectedElement && /* @__PURE__ */ jsx12(
      PropertyPanel,
      {
        element: selectedElement,
        onClassChange: handleClassChange,
        onClose: clearSelection
      }
    ),
    status && /* @__PURE__ */ jsx12("div", { className: `mowse-status visible ${status.type}`, children: status.message }),
    !isActive && /* @__PURE__ */ jsxs11("div", { className: "mowse-toggle-hint", onClick: () => setIsActive(true), children: [
      "Mowse ",
      isConnected ? "\u25CF" : "\u25CB",
      /* @__PURE__ */ jsx12("span", { className: "mowse-kbd", children: "\u2318\u21E7E" })
    ] })
  ] });
}

// src/styles.ts
var OVERLAY_STYLES = `
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .mowse-overlay {
    position: fixed;
    inset: 0;
    pointer-events: none;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
    font-size: 12px;
    line-height: 1.4;
    color: #1f2937;
  }

  .mowse-overlay.active {
    pointer-events: auto;
  }

  .mowse-click-capture {
    position: fixed;
    inset: 0;
    cursor: crosshair;
    background: transparent;
  }

  /* Selection Box */
  .mowse-selection-box {
    position: fixed;
    pointer-events: none;
    border: 2px solid #3b82f6;
    background: rgba(59, 130, 246, 0.1);
    z-index: 10000;
  }

  .mowse-selection-box.hover {
    border-color: #93c5fd;
    background: transparent;
  }

  .mowse-element-label {
    position: fixed;
    background: #3b82f6;
    color: white;
    font-size: 11px;
    font-weight: 500;
    padding: 2px 6px;
    border-radius: 2px;
    z-index: 10001;
    pointer-events: none;
    white-space: nowrap;
  }

  .mowse-element-label.hover {
    background: #60a5fa;
  }

  /* Panel */
  .mowse-panel {
    position: fixed;
    right: 16px;
    top: 16px;
    width: 300px;
    max-height: calc(100vh - 32px);
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.05);
    overflow: hidden;
    z-index: 10003;
    pointer-events: auto;
    display: flex;
    flex-direction: column;
  }

  .mowse-panel-header {
    padding: 12px 16px;
    border-bottom: 1px solid #e5e7eb;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #fafafa;
  }

  .mowse-panel-title {
    font-weight: 600;
    font-size: 13px;
    color: #111827;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
  }

  .mowse-panel-subtitle {
    font-size: 10px;
    color: #9ca3af;
    margin-top: 2px;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
  }

  .mowse-panel-close {
    background: none;
    border: none;
    cursor: pointer;
    color: #9ca3af;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 14px;
  }

  .mowse-panel-close:hover {
    background: #f3f4f6;
    color: #374151;
  }

  /* Tabs */
  .mowse-tabs {
    display: flex;
    border-bottom: 1px solid #e5e7eb;
    background: #fafafa;
    padding: 0 8px;
  }

  .mowse-tab {
    flex: 1;
    padding: 8px 4px;
    background: none;
    border: none;
    cursor: pointer;
    color: #6b7280;
    font-size: 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    border-bottom: 2px solid transparent;
    margin-bottom: -1px;
    transition: all 0.15s;
  }

  .mowse-tab:hover {
    color: #374151;
    background: #f3f4f6;
  }

  .mowse-tab.active {
    color: #3b82f6;
    border-bottom-color: #3b82f6;
  }

  .mowse-tab-icon {
    font-size: 14px;
  }

  .mowse-tab-label {
    font-size: 9px;
    font-weight: 500;
  }

  /* Panel Content */
  .mowse-panel-content {
    flex: 1;
    overflow-y: auto;
    padding: 8px 0;
  }

  /* Section */
  .mowse-section {
    border-bottom: 1px solid #f3f4f6;
  }

  .mowse-section:last-child {
    border-bottom: none;
  }

  .mowse-section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 16px;
    background: none;
    border: none;
    width: 100%;
    cursor: pointer;
    font-size: 11px;
    font-weight: 600;
    color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .mowse-section-header:hover {
    background: #f9fafb;
  }

  .mowse-section-toggle {
    font-size: 10px;
    color: #9ca3af;
  }

  .mowse-section-content {
    padding: 4px 16px 12px;
  }

  /* Row */
  .mowse-row {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
  }

  .mowse-row:last-child {
    margin-bottom: 0;
  }

  .mowse-row-label {
    width: 70px;
    font-size: 11px;
    color: #6b7280;
    flex-shrink: 0;
  }

  .mowse-row-content {
    flex: 1;
    min-width: 0;
  }

  /* Button Group */
  .mowse-button-group {
    display: flex;
    background: #f3f4f6;
    border-radius: 6px;
    padding: 2px;
  }

  .mowse-button-group-btn {
    flex: 1;
    padding: 4px 6px;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 11px;
    color: #6b7280;
    border-radius: 4px;
    transition: all 0.15s;
  }

  .mowse-button-group-btn:hover {
    color: #374151;
  }

  .mowse-button-group-btn.active {
    background: white;
    color: #111827;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }

  /* Select */
  .mowse-select {
    width: 100%;
    padding: 6px 8px;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    font-size: 11px;
    color: #374151;
    background: white;
    cursor: pointer;
  }

  .mowse-select:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
  }

  /* Number Input */
  .mowse-number-input {
    display: flex;
    align-items: center;
    background: #f3f4f6;
    border-radius: 6px;
    overflow: hidden;
  }

  .mowse-number-input input {
    width: 40px;
    padding: 4px;
    border: none;
    background: none;
    text-align: center;
    font-size: 11px;
    color: #374151;
  }

  .mowse-number-input input:focus {
    outline: none;
  }

  .mowse-number-btn {
    padding: 4px 8px;
    background: none;
    border: none;
    cursor: pointer;
    color: #6b7280;
    font-size: 12px;
  }

  .mowse-number-btn:hover {
    background: #e5e7eb;
    color: #374151;
  }

  .mowse-number-unit {
    padding-right: 6px;
    font-size: 10px;
    color: #9ca3af;
  }

  /* Color Picker */
  .mowse-color-picker {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    max-height: 120px;
    overflow-y: auto;
    padding: 4px 0;
  }

  .mowse-color-swatch {
    width: 20px;
    height: 20px;
    border-radius: 4px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    cursor: pointer;
    transition: transform 0.1s;
  }

  .mowse-color-swatch:hover {
    transform: scale(1.15);
    z-index: 1;
  }

  .mowse-color-swatch.active {
    box-shadow: 0 0 0 2px #3b82f6;
  }

  .mowse-color-preview-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .mowse-color-preview {
    width: 24px;
    height: 24px;
    border-radius: 6px;
    border: 1px solid rgba(0, 0, 0, 0.1);
  }

  .mowse-color-name {
    font-size: 11px;
    color: #6b7280;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
  }

  .mowse-color-grid {
    padding: 0 16px 8px;
  }

  /* Box Model (Spacing) */
  .mowse-box-model {
    padding: 8px;
  }

  .mowse-box-margin {
    position: relative;
    background: #fef3c7;
    border: 1px dashed #f59e0b;
    border-radius: 8px;
    padding: 20px;
    min-height: 140px;
  }

  .mowse-box-padding {
    position: relative;
    background: #d1fae5;
    border: 1px dashed #10b981;
    border-radius: 6px;
    padding: 20px;
    min-height: 80px;
  }

  .mowse-box-content {
    background: #dbeafe;
    border: 1px dashed #3b82f6;
    border-radius: 4px;
    padding: 12px;
    text-align: center;
    font-size: 10px;
    color: #3b82f6;
    font-weight: 500;
  }

  .mowse-box-label {
    position: absolute;
    font-size: 9px;
    font-weight: 500;
    text-transform: uppercase;
  }

  .mowse-box-label.margin-label {
    top: 4px;
    left: 8px;
    color: #b45309;
  }

  .mowse-box-label.padding-label {
    top: 4px;
    left: 8px;
    color: #059669;
  }

  .mowse-spacing-input {
    position: absolute;
  }

  .mowse-spacing-input.top {
    top: 2px;
    left: 50%;
    transform: translateX(-50%);
  }

  .mowse-spacing-input.right {
    right: 2px;
    top: 50%;
    transform: translateY(-50%);
  }

  .mowse-spacing-input.bottom {
    bottom: 2px;
    left: 50%;
    transform: translateX(-50%);
  }

  .mowse-spacing-input.left {
    left: 2px;
    top: 50%;
    transform: translateY(-50%);
  }

  .mowse-spacing-input input {
    width: 28px;
    height: 18px;
    padding: 0 2px;
    border: 1px solid transparent;
    border-radius: 3px;
    background: rgba(255, 255, 255, 0.8);
    text-align: center;
    font-size: 10px;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
    color: #374151;
  }

  .mowse-spacing-input input:hover {
    border-color: rgba(0, 0, 0, 0.2);
  }

  .mowse-spacing-input input:focus {
    outline: none;
    border-color: #3b82f6;
    background: white;
  }

  /* Quick Spacing Controls */
  .mowse-spacing-quick {
    padding-top: 12px;
    border-top: 1px solid #e5e7eb;
    margin-top: 8px;
  }

  .mowse-spacing-row {
    display: flex;
    align-items: center;
    margin-bottom: 6px;
  }

  .mowse-spacing-row label {
    width: 80px;
    font-size: 11px;
    color: #6b7280;
  }

  .mowse-spacing-row select {
    flex: 1;
    padding: 4px 8px;
    border: 1px solid #e5e7eb;
    border-radius: 4px;
    font-size: 11px;
    background: white;
  }

  /* Panel Footer */
  .mowse-panel-footer {
    border-top: 1px solid #e5e7eb;
    padding: 8px 16px;
    background: #fafafa;
  }

  .mowse-raw-toggle {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 11px;
    color: #6b7280;
    padding: 4px 0;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .mowse-raw-toggle:hover {
    color: #374151;
  }

  .mowse-raw-section {
    margin-top: 8px;
  }

  .mowse-raw-classes {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-bottom: 8px;
  }

  .mowse-class-tag {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 6px;
    background: #e5e7eb;
    border-radius: 4px;
    font-size: 10px;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
    color: #374151;
  }

  .mowse-class-remove {
    background: none;
    border: none;
    cursor: pointer;
    color: #9ca3af;
    padding: 0;
    font-size: 12px;
    line-height: 1;
  }

  .mowse-class-remove:hover {
    color: #ef4444;
  }

  .mowse-raw-input-row {
    display: flex;
    gap: 4px;
  }

  .mowse-class-input {
    flex: 1;
    padding: 6px 8px;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    font-size: 11px;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
  }

  .mowse-class-input:focus {
    outline: none;
    border-color: #3b82f6;
  }

  .mowse-add-btn {
    padding: 6px 12px;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 600;
  }

  .mowse-add-btn:hover {
    background: #2563eb;
  }

  /* Status Toast */
  .mowse-status {
    position: fixed;
    bottom: 16px;
    left: 50%;
    transform: translateX(-50%);
    background: #1f2937;
    color: white;
    padding: 8px 16px;
    border-radius: 6px;
    font-size: 12px;
    z-index: 10004;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.2s;
  }

  .mowse-status.visible {
    opacity: 1;
  }

  .mowse-status.success {
    background: #059669;
  }

  .mowse-status.error {
    background: #dc2626;
  }

  /* Toggle Hint */
  .mowse-toggle-hint {
    position: fixed;
    bottom: 16px;
    right: 16px;
    background: #1f2937;
    color: white;
    padding: 8px 12px;
    border-radius: 6px;
    font-size: 11px;
    z-index: 10004;
    pointer-events: auto;
    cursor: pointer;
    opacity: 0.8;
    transition: opacity 0.2s;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .mowse-toggle-hint:hover {
    opacity: 1;
  }

  .mowse-kbd {
    display: inline-block;
    padding: 2px 6px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
    font-family: 'SF Mono', Monaco, Consolas, monospace;
    font-size: 10px;
  }

  /* Scrollbar */
  .mowse-panel-content::-webkit-scrollbar {
    width: 6px;
  }

  .mowse-panel-content::-webkit-scrollbar-track {
    background: transparent;
  }

  .mowse-panel-content::-webkit-scrollbar-thumb {
    background: #d1d5db;
    border-radius: 3px;
  }

  .mowse-panel-content::-webkit-scrollbar-thumb:hover {
    background: #9ca3af;
  }

  /* Drag Handle */
  .mowse-drag-handle {
    position: absolute;
    left: -28px;
    top: 50%;
    transform: translateY(-50%);
    width: 22px;
    height: 22px;
    background: #3b82f6;
    border-radius: 4px;
    cursor: grab;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: auto;
    opacity: 0.9;
    transition: all 0.15s;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .mowse-drag-handle:hover {
    opacity: 1;
    background: #2563eb;
    transform: translateY(-50%) scale(1.05);
  }

  .mowse-drag-handle:active,
  .mowse-drag-handle.dragging {
    cursor: grabbing;
    background: #1d4ed8;
    transform: translateY(-50%) scale(0.95);
  }

  .mowse-drag-handle-icon {
    display: grid;
    grid-template-columns: repeat(2, 4px);
    gap: 2px;
    pointer-events: none;
  }

  .mowse-drag-handle-icon span {
    width: 4px;
    height: 4px;
    background: white;
    border-radius: 50%;
    opacity: 0.9;
  }

  /* Drop Indicator */
  .mowse-drop-indicator {
    position: fixed;
    height: 3px;
    background: #3b82f6;
    border-radius: 2px;
    z-index: 10002;
    pointer-events: none;
    box-shadow: 0 0 8px rgba(59, 130, 246, 0.6);
  }

  .mowse-drop-indicator::before,
  .mowse-drop-indicator::after {
    content: '';
    position: absolute;
    width: 10px;
    height: 10px;
    background: #3b82f6;
    border-radius: 50%;
    top: 50%;
    transform: translateY(-50%);
    box-shadow: 0 0 4px rgba(59, 130, 246, 0.4);
  }

  .mowse-drop-indicator::before {
    left: -5px;
  }

  .mowse-drop-indicator::after {
    right: -5px;
  }

  /* Drag Layer - captures mouse events during drag */
  .mowse-drag-layer {
    position: fixed;
    inset: 0;
    z-index: 10001;
    cursor: grabbing;
  }

  /* Dragging state for selection box */
  .mowse-selection-box.dragging {
    opacity: 0.5;
    border-style: dashed;
  }

  /* Sibling highlight during drag */
  .mowse-sibling-highlight {
    position: fixed;
    pointer-events: none;
    border: 1px dashed #94a3b8;
    background: rgba(148, 163, 184, 0.05);
    border-radius: 4px;
    z-index: 9999;
  }
`;

// src/index.tsx
import { jsx as jsx13 } from "react/jsx-runtime";
if (typeof window !== "undefined" && !window.__MOWSE_INITIALIZED__) {
  window.__MOWSE_INITIALIZED__ = true;
  const init = () => {
    const container = document.createElement("div");
    container.id = "mowse-overlay-root";
    container.style.cssText = "position: fixed; inset: 0; pointer-events: none; z-index: 99999;";
    document.body.appendChild(container);
    const shadow = container.attachShadow({ mode: "open" });
    const styleSheet = document.createElement("style");
    styleSheet.textContent = OVERLAY_STYLES;
    shadow.appendChild(styleSheet);
    const reactRoot = document.createElement("div");
    reactRoot.id = "mowse-react-root";
    shadow.appendChild(reactRoot);
    const root = createRoot(reactRoot);
    root.render(/* @__PURE__ */ jsx13(Overlay, {}));
    console.log("[mowse] Overlay initialized. Press Cmd+Shift+E (Mac) or Ctrl+Shift+E (Windows) to toggle.");
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}
export {
  Overlay
};
