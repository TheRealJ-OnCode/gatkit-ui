"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Can: () => Can,
  GatekitProvider: () => GatekitProvider,
  IfAuthenticated: () => IfAuthenticated,
  IfNotAuthenticated: () => IfNotAuthenticated,
  WithRole: () => WithRole,
  useGatekitUser: () => useGatekitUser
});
module.exports = __toCommonJS(index_exports);

// src/components/provider/GatekitProvider.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var GatekitContext = (0, import_react.createContext)(null);
function GatekitProvider({ user, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GatekitContext.Provider, { value: user, children });
}
function useGatekitUser() {
  const context = (0, import_react.useContext)(GatekitContext);
  if (!context) throw new Error("useGatekitUser must be used within a GatekitProvider");
  return context;
}

// src/components/guards/Can.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function Can({ permission, children }) {
  const user = useGatekitUser();
  const hasPermission = user?.permissions?.includes(permission);
  if (!hasPermission) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_jsx_runtime2.Fragment, { children });
}

// src/components/guards/WithRole.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function WithRole({ role, children }) {
  const user = useGatekitUser();
  const hasRole = user?.roles?.includes(role);
  if (!hasRole) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_jsx_runtime3.Fragment, { children });
}

// src/components/guards/IfAuthenticated.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function IfAuthenticated({ children }) {
  const user = useGatekitUser();
  if (!user) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children });
}

// src/components/guards/IfNotAuthenticated.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function IfNotAuthenticated({ children }) {
  const user = useGatekitUser();
  if (user) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_jsx_runtime5.Fragment, { children });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Can,
  GatekitProvider,
  IfAuthenticated,
  IfNotAuthenticated,
  WithRole,
  useGatekitUser
});
