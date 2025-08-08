import { createContext, useContext } from "react";

const GatekitContext = createContext<any>(null);

export function GatekitProvider({ user, children }: { user: any; children: React.ReactNode }) {
  return <GatekitContext.Provider value={user}>{children}</GatekitContext.Provider>;
}

export function useGatekitUser() {
  const context = useContext(GatekitContext);
  if (!context) throw new Error("useGatekitUser must be used within a GatekitProvider");
  return context;
}

