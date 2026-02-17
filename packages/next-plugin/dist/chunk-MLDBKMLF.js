var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});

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
  __require,
  MowseProvider,
  provider_default
};
