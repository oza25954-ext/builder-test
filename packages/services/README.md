# @pegasus/services

RTK Query server state management for Pegasus monorepo.

## Purpose

Standalone RTK Query package providing:

- RTK Query baseApi for domain-specific endpoint injection
- Minimal Redux store (RTK Query only, no client state)
- StoreProvider component (required for RTK Query)
- Centralized cache tag management

## Usage

### In Domain Packages

Inject endpoints into baseApi:

````typescript
```typescript
// packages/domains/profile/src/api/profileApi.ts
import { baseApi, CACHE_TAGS } from "@pegasus/services";
import type { ProfileOverall } from "../models/ProfileOverall";

export const profileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfileOverall: builder.query<ProfileOverall, void>({
      query: () => "/profile/overall",
      providesTags: [{ type: CACHE_TAGS.PROFILE, id: "OVERALL" }],
    }),
  }),
});

export const { useGetProfileOverallQuery } = profileApi;
````

````

### In App Layout

Wrap with StoreProvider:

```typescript
import { StoreProvider } from "@pegasus/services/provider";

export default function RootLayout({ children }) {
  return (
    <StoreProvider>
      {children}
    </StoreProvider>
  );
}
````

### Using RTK Query Hooks

```typescript
import { useGetProfileOverallQuery } from "@pegasus/domain-profile";

function MyComponent() {
  const { data: profile, isLoading, error } = useGetProfileOverallQuery();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error occurred</div>;

  return (
    <div>
      {profile?.memberProfileResponse?.member?.name}
    </div>
  );
}
```

## Cross-Domain Communication

### Via RTK Query Hooks

Domains can use each other's queries:

```typescript
// Feature domain using common User data
import { useGetProfileOverallQuery } from "@pegasus/domain-profile";
// import { useGetOtherQuery } from "../../core/api/otherApi";

function ProfileScreen() {
  const { data: profile } = useGetProfileOverallQuery();

  return <div>Hello {profile?.memberProfileResponse?.member?.name}</div>;
}
```

### Via Cache Invalidation

Mutations can invalidate other domain caches:

```typescript
updateProfile: builder.mutation({
  query: (profile) => ({ url: "/profile", method: "PUT", body: profile }),
  invalidatesTags: [
    { type: CACHE_TAGS.PROFILE },
  ],
}),
```

## Architecture

```
@pegasus/services/
├── api/
│   ├── baseApi.ts     # RTK Query base configuration
│   └── tags.ts        # Centralized cache tags
└── store/
    ├── store.ts       # Minimal Redux store (RTK Query only)
    └── provider.tsx   # StoreProvider component
```

## Cache Tags

All available tags defined in `src/api/tags.ts`:

- PROFILE
- USER, FLIGHT, PASSENGER (for future domains)

## Authentication

Token management is handled via localStorage:

- Token is read from `localStorage.getItem("pegasus_auth_token")`
- Automatically included in Authorization header
- On 401 errors, token is automatically cleared

## Language Header

Language preference is read from localStorage:

- Default: `"tr"`
- Can be set via `localStorage.setItem("pegasus_language", "en")`
- Automatically included in Accept-Language header

## Best Practices

1. **One baseApi** - All domains inject into the same baseApi
2. **Cache tags** - Use CACHE_TAGS constants, not hardcoded strings
3. **Optimistic updates** - Use onQueryStarted for better UX
4. **Cross-domain invalidation** - Invalidate related domain tags
5. **Use RTK Query hooks** - Use hooks directly from domain packages (e.g., `useGetProfileOverallQuery`)

## Redux DevTools

In development, store is exposed at `window.__REDUX_STORE__` for debugging.

Install Redux DevTools browser extension to inspect state and actions.
