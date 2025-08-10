import * as react_jsx_runtime from 'react/jsx-runtime';

declare function GatekitProvider({ user, children }: {
    user: any;
    children: React.ReactNode;
}): react_jsx_runtime.JSX.Element;
declare function useGatekitUser(): any;

type CanProps = {
    permission: string;
    children: React.ReactNode;
};
declare function Can({ permission, children }: CanProps): react_jsx_runtime.JSX.Element | null;

type WithRoleProps = {
    role: string;
    children: React.ReactNode;
};
declare function WithRole({ role, children }: WithRoleProps): react_jsx_runtime.JSX.Element | null;

declare function IfAuthenticated({ children }: {
    children: React.ReactNode;
}): react_jsx_runtime.JSX.Element | null;

declare function IfNotAuthenticated({ children }: {
    children: React.ReactNode;
}): react_jsx_runtime.JSX.Element | null;

export { Can, GatekitProvider, IfAuthenticated, IfNotAuthenticated, WithRole, useGatekitUser };
