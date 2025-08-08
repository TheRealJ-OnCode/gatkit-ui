import { useGatekitUser } from "../provider/GatekitProvider";

export function IfNotAuthenticated({ children }: { children: React.ReactNode }) {
  const user = useGatekitUser();
  if (user) return null;
  return <>{children}</>;
}
