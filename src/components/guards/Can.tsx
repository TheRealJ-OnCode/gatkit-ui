import { useGatekitUser } from "../provider/GatekitProvider";

type CanProps = {
  permission: string;
  children: React.ReactNode;
};

export function Can({ permission, children }: CanProps) {
  const user = useGatekitUser();
  const hasPermission = user?.permissions?.includes(permission);
  if (!hasPermission) return null;
  return <>{children}</>;
}
