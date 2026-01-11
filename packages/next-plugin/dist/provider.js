"use client";
import "./chunk-3RG5ZIWI.js";

// src/provider.tsx
import { useEffect, useState } from "react";
import { Fragment, jsx } from "react/jsx-runtime";
function MowseProvider({ children, enabled }) {
  const [mounted, setMounted] = useState(false);
  const isEnabled = enabled ?? process.env.NODE_ENV === "development";
  useEffect(() => {
    if (!isEnabled || mounted) return;
    import("@mowse/overlay").then(() => {
      setMounted(true);
      console.log("[mowse] Overlay loaded");
    }).catch((err) => {
      console.error("[mowse] Failed to load overlay:", err);
    });
  }, [isEnabled, mounted]);
  return /* @__PURE__ */ jsx(Fragment, { children });
}
var provider_default = MowseProvider;
export {
  MowseProvider,
  provider_default as default
};
