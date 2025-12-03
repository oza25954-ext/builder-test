# @pegasus/state

Zustand client state management for Pegasus monorepo.

## Purpose

Client state management package providing:

- Auth state store (user, token, authentication status)
- UI state store (theme, language, currency, sidebar, notifications)
- Automatic localStorage persistence
- Type-safe Zustand stores

## Usage

### Auth Store

```typescript
import { useAuthStore, useIsAuthenticated, useCurrentUser } from "@pegasus/state";

function MyComponent() {
  const { user, token, setCredentials, logout } = useAuthStore();
  const isAuthenticated = useIsAuthenticated();
  const currentUser = useCurrentUser();

  const handleLogin = async () => {
    // After successful login
    setCredentials(
      { id: "1", email: "user@example.com", name: "John Doe" },
      "auth-token-here"
    );
  };

  return (
    <div>
      {isAuthenticated ? (
        <div>Hello {currentUser?.name}</div>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}
    </div>
  );
}
```

### UI Store

```typescript
import {
  useTheme,
  useCurrency,
  useLanguage,
  useUIStore,
  useSidebarOpen,
} from "@pegasus/state";

function SettingsComponent() {
  const theme = useTheme();
  const currency = useCurrency();
  const language = useLanguage();
  const sidebarOpen = useSidebarOpen();
  const { setTheme, setCurrency, setLanguage, toggleSidebar } = useUIStore();

  return (
    <div>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>
      <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>
        <option value="TRY">TRY</option>
        <option value="EUR">EUR</option>
        <option value="USD">USD</option>
      </select>
      <button onClick={toggleSidebar}>
        {sidebarOpen ? "Close" : "Open"} Sidebar
      </button>
    </div>
  );
}
```

### Notifications

```typescript
import { useUIStore, useNotification } from "@pegasus/state";

function NotificationComponent() {
  const notification = useNotification();
  const { showNotification, hideNotification } = useUIStore();

  const handleSuccess = () => {
    showNotification({
      message: "Operation successful!",
      severity: "success",
    });
  };

  return (
    <div>
      {notification && (
        <div>
          {notification.message}
          <button onClick={hideNotification}>Close</button>
        </div>
      )}
    </div>
  );
}
```

## Architecture

```
@pegasus/state/
└── src/
    ├── stores/
    │   ├── authStore.ts    # Authentication state
    │   └── uiStore.ts      # UI preferences and state
    └── index.ts            # Exports
```

## Stores

### Auth Store

- `isAuthenticated`: boolean
- `user`: User | null
- `token`: string | null
- `setCredentials(user, token)`: Set user and token
- `logout()`: Clear authentication
- `clearAuth()`: Clear authentication

**Persistence:** Token and user are persisted to localStorage automatically.

### UI Store

- `sidebarOpen`: boolean
- `theme`: "light" | "dark"
- `selectedCurrency`: "TRY" | "EUR" | "USD" | "GBP"
- `selectedLanguage`: "tr" | "en"
- `globalLoading`: boolean
- `notification`: Notification | null

**Persistence:** Theme, currency, and language are persisted to localStorage automatically.

## Best Practices

1. **Use selectors** - Use convenience selectors like `useTheme()` instead of `useUIStore((state) => state.theme)`
2. **Persistence** - Auth and UI preferences are automatically persisted
3. **Type safety** - All stores are fully typed with TypeScript
4. **Minimal re-renders** - Zustand only re-renders components that use changed state

## DevTools

Zustand DevTools is integrated and enabled in development mode. To use:

1. Install [Redux DevTools Extension](https://github.com/reduxjs/redux-devtools-extension) in your browser
2. Open browser DevTools
3. Navigate to the "Redux" tab
4. You'll see two stores:
   - **AuthStore** - Authentication state
   - **UIStore** - UI preferences and state

You can:

- Inspect current state
- See action history
- Time-travel through state changes
- Dispatch actions manually

DevTools is automatically disabled in production builds.

## Integration with data-access

The auth token from this store can be used with `@pegasus/data-access`:

```typescript
import { useAuthToken } from "@pegasus/state";

// Token is automatically available in localStorage
// data-access baseApi reads from localStorage.getItem("pegasus_auth_token")
```
