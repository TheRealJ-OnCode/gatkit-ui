import { useGatekitUser } from "../provider/GatekitProvider";

type WithRoleProps = {
  role: string;
  children: React.ReactNode;
};

export function WithRole({ role, children }: WithRoleProps) {
  const user = useGatekitUser();
  const hasRole = user?.roles?.includes(role);
  if (!hasRole) return null;
  return <>{children}</>;
}
