// src/components/provider/GatekitProvider.tsx
import { createContext, useContext } from "react";
import { jsx } from "react/jsx-runtime";
var GatekitContext = createContext(null);
function GatekitProvider({ user, children }) {
  return /* @__PURE__ */ jsx(GatekitContext.Provider, { value: user, children });
}
function useGatekitUser() {
  const context = useContext(GatekitContext);
  if (!context) throw new Error("useGatekitUser must be used within a GatekitProvider");
  return context;
}

// src/components/guards/Can.tsx
import { Fragment, jsx as jsx2 } from "react/jsx-runtime";
function Can({ permission, children }) {
  const user = useGatekitUser();
  const hasPermission = user?.permissions?.includes(permission);
  if (!hasPermission) return null;
  return /* @__PURE__ */ jsx2(Fragment, { children });
}

// src/components/guards/WithRole.tsx
import { Fragment as Fragment2, jsx as jsx3 } from "react/jsx-runtime";
function WithRole({ role, children }) {
  const user = useGatekitUser();
  const hasRole = user?.roles?.includes(role);
  if (!hasRole) return null;
  return /* @__PURE__ */ jsx3(Fragment2, { children });
}

// src/components/guards/IfAuthenticated.tsx
import { Fragment as Fragment3, jsx as jsx4 } from "react/jsx-runtime";
function IfAuthenticated({ children }) {
  const user = useGatekitUser();
  if (!user) return null;
  return /* @__PURE__ */ jsx4(Fragment3, { children });
}

// src/components/guards/IfNotAuthenticated.tsx
import { Fragment as Fragment4, jsx as jsx5 } from "react/jsx-runtime";
function IfNotAuthenticated({ children }) {
  const user = useGatekitUser();
  if (user) return null;
  return /* @__PURE__ */ jsx5(Fragment4, { children });
}
export {
  Can,
  GatekitProvider,
  IfAuthenticated,
  IfNotAuthenticated,
  WithRole,
  useGatekitUser
};
