# @pegasus/data-infra

Redux Toolkit and RTK Query infrastructure for Pegasus monorepo.

## Purpose

Central data layer providing:

- RTK Query baseApi for domain-specific endpoint injection
- Redux store configuration
- Global state slices (auth, UI)
- Type-safe hooks

## Usage

### In Domain Packages

Inject endpoints into baseApi:

```typescript
// packages/domains/booking/src/core/api/bookingApi.ts
import { baseApi, CACHE_TAGS } from "@pegasus/data-infra";
import type { Booking } from "../models/Booking";

export const bookingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBookings: builder.query<Booking[], void>({
      query: () => "/bookings",
      providesTags: [{ type: CACHE_TAGS.BOOKING_LIST, id: "LIST" }],
    }),
  }),
});

export const { useGetBookingsQuery } = bookingApi;
```

### In App Layout

Wrap with StoreProvider:

```typescript
import { StoreProvider } from "@pegasus/data-infra/provider";

export default function RootLayout({ children }) {
  return (
    <StoreProvider>
      {children}
    </StoreProvider>
  );
}
```

### Using Typed Hooks

```typescript
import { useAppSelector, useAppDispatch } from "@pegasus/data-infra/hooks";
import { selectCurrency, setCurrency } from "@pegasus/data-infra";

function MyComponent() {
  const currency = useAppSelector(selectCurrency);
  const dispatch = useAppDispatch();

  return (
    <button onClick={() => dispatch(setCurrency("EUR"))}>
      Current: {currency}
    </button>
  );
}
```

## Cross-Domain Communication

### Via RTK Query Hooks

Domains can use each other's queries:

```typescript
// Booking domain using Profile data
import { useGetProfileQuery } from "@pegasus/domain-profile";
import { useGetBookingsQuery } from "../../core/api/bookingApi";

function BookingScreen() {
  const { data: profile } = useGetProfileQuery();
  const { data: bookings } = useGetBookingsQuery();

  return <div>Hello {profile?.firstName}</div>;
}
```

### Via Cache Invalidation

Mutations can invalidate other domain caches:

```typescript
createBooking: builder.mutation({
  query: (booking) => ({ url: "/bookings", method: "POST", body: booking }),
  invalidatesTags: [
    { type: CACHE_TAGS.BOOKING_LIST },
    { type: CACHE_TAGS.PROFILE },  // Invalidate profile cache!
  ],
}),
```

### Via Global State

Shared state across all domains:

```typescript
// Any domain can read/write global UI state
import { useAppSelector } from "@pegasus/data-infra/hooks";
import { selectLanguage } from "@pegasus/data-infra";

const language = useAppSelector(selectLanguage);
```

## Architecture

```
@pegasus/data-infra/
├── api/
│   ├── baseApi.ts     # RTK Query base configuration
│   └── tags.ts        # Centralized cache tags
├── store/
│   ├── store.ts       # Redux store factory
│   ├── hooks.ts       # Typed hooks
│   └── provider.tsx   # StoreProvider component
└── slices/
    ├── authSlice.ts   # Global auth state
    └── uiSlice.ts     # Global UI state
```

## Cache Tags

All available tags defined in `src/api/tags.ts`:

- BOOKING, BOOKING_LIST, BOOKING_DETAIL
- PROFILE, PROFILE_SETTINGS
- USER, FLIGHT, PASSENGER (for future domains)

## Global State Slices

### Auth Slice

```typescript
import { setCredentials, logout, selectCurrentUser } from "@pegasus/data-infra";
```

### UI Slice

```typescript
import {
  setCurrency,
  setLanguage,
  setTheme,
  selectCurrency,
} from "@pegasus/data-infra";
```

## Best Practices

1. **One baseApi** - All domains inject into the same baseApi
2. **Cache tags** - Use CACHE_TAGS constants, not hardcoded strings
3. **Optimistic updates** - Use onQueryStarted for better UX
4. **Cross-domain invalidation** - Invalidate related domain tags
5. **Type safety** - Always use typed hooks (useAppSelector, not useSelector)

## Redux DevTools

In development, store is exposed at `window.__REDUX_STORE__` for debugging.

Install Redux DevTools browser extension to inspect state and actions.
