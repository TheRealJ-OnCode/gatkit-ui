import { useGatekitUser } from "../provider/GatekitProvider";

export function IfAuthenticated({ children }: { children: React.ReactNode }) {
  const user = useGatekitUser();
  if (!user) return null;
  return <>{children}</>;
}