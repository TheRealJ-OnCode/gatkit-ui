# 🛡️ Gatekit-UI

Gatekit-UI is a minimal yet powerful UI guard layer for React applications, designed to simplify **role-based** and **permission-based** rendering.

> ✅ Easily hide or show UI elements based on the logged-in user's roles or permissions.

---

## 📦 Features

- 🧩 `GatekitProvider` – share user data across your app
- ✅ `<Can />` – permission-based UI rendering
- 👑 `<WithRole />` – role-based UI rendering
- 🔐 `<IfAuthenticated />`, `<IfNotAuthenticated />`
- 🔄 Lightweight, no external dependencies
- 🎯 Compatible with any auth system (Gatekit-auth, Firebase, Supabase, etc.)

---

## 🚀 Installation

```bash
npm i gatekit-ui-react-demo


Make sure you have React installed (`react`, `react-dom`) – they're marked as peer dependencies.

---

## 🧠 How It Works

You pass your logged-in user data into the `GatekitProvider`.  
Then, you can use guards like `<Can />` or `<WithRole />` to control what should be shown in the UI.

```tsx
import { GatekitProvider } from "gatekit-ui-react-demo";

const user = {
  username: "murad",
  roles: ["admin"],
  permissions: ["can-edit", "can-delete"]
};

function App() {
  return (
    <GatekitProvider user={user}>
      <Dashboard />
    </GatekitProvider>
  );
}
```

---

## 🧩 Usage Examples

### ✅ Permission-based UI: `<Can />`

```tsx
import { Can } from "gatekit-ui-react-demo";

<Can permission="can-delete">
  <button>Delete</button>
</Can>
```

Only renders the `<button>` if `user.permissions` includes `"can-delete"`.

---

### 👑 Role-based UI: `<WithRole />`

```tsx
import { WithRole } from "gatekit-ui-react-demo";

<WithRole role="admin">
  <AdminPanel />
</WithRole>
```

Only renders children if `user.roles` includes `"admin"`.

---

### 🔐 Auth Guards: `<IfAuthenticated />`, `<IfNotAuthenticated />`

```tsx
import { IfAuthenticated, IfNotAuthenticated } from "gatekit-ui-react-demo";

<IfAuthenticated>
  <p>Welcome, {user.username}</p>
</IfAuthenticated>

<IfNotAuthenticated>
  <LoginForm />
</IfNotAuthenticated>
```

---

## 🪝 Hook: `useGatekitUser()`

You can access the current user manually with:

```tsx
import { useGatekitUser } from "gatekit-ui-react-demo";

const user = useGatekitUser();
console.log(user.permissions); // ['can-edit', 'can-delete']
```

---

## 📁 Directory Structure

```bash
src/
├── components/
│   ├── provider/
│   │   └── GatekitProvider.tsx
│   └── guards/
│       ├── Can.tsx
│       ├── WithRole.tsx
│       ├── IfAuthenticated.tsx
│       └── IfNotAuthenticated.tsx
├── index.ts
```

---

## 🧪 Test User Example

```ts
const user = {
  username: "murad",
  roles: ["admin", "moderator"],
  permissions: ["can-view", "can-edit", "can-delete"]
}
```

You can pass this user directly to `<GatekitProvider user={...}>` in any environment.

---

## ❓FAQ

### Does it handle authentication?
**No.** You provide the `user` object manually. Gatekit-UI does not perform login, logout, or token validation.

### What shape does the `user` object require?
```ts
{
  roles: string[];
  permissions: string[];
  ...any other data
}
```

### Can I integrate this with Gatekit-Auth?
Yes! Just pass the authenticated user you get from `/auth/validate` into the `GatekitProvider`.

---

## 🛠️ Build

```bash
npx tsup src/index.ts --dts --format esm,cjs
```

---

## 📜 License

MIT