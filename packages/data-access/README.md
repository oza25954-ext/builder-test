# @pegasus/data-access

RTK Query server state management for Pegasus monorepo.

## Purpose

Standalone RTK Query package providing:

- RTK Query baseApi for domain-specific endpoint injection
- Redux store configuration (RTK Query only, no client state)
- Type-safe hooks
- Centralized cache tag management

## Usage

### In Domain Packages

Inject endpoints into baseApi:

```typescript
// packages/domains/booking/src/core/api/bookingApi.ts
import { baseApi, CACHE_TAGS } from "@pegasus/data-access";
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
import { StoreProvider } from "@pegasus/data-access/provider";

export default function RootLayout({ children }) {
  return (
    <StoreProvider>
      {children}
    </StoreProvider>
  );
}
```

### Using RTK Query Hooks

```typescript
import { useGetBookingsQuery } from "@pegasus/domain-booking";

function MyComponent() {
  const { data: bookings, isLoading, error } = useGetBookingsQuery();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error occurred</div>;

  return (
    <div>
      {bookings?.map((booking) => (
        <div key={booking.id}>{booking.id}</div>
      ))}
    </div>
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

## Architecture

```
@pegasus/data-access/
├── api/
│   ├── baseApi.ts     # RTK Query base configuration
│   └── tags.ts        # Centralized cache tags
├── store/
│   ├── store.ts       # Redux store factory (RTK Query only)
│   ├── hooks.ts       # Typed hooks
│   └── provider.tsx   # StoreProvider component
└── utils/
    ├── env.ts         # Environment utilities
    └── logger.ts      # Logging utilities
```

## Cache Tags

All available tags defined in `src/api/tags.ts`:

- BOOKING, BOOKING_LIST, BOOKING_DETAIL
- PROFILE, PROFILE_SETTINGS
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
5. **Type safety** - Always use typed hooks from RTK Query

## Redux DevTools

In development, store is exposed at `window.__REDUX_STORE__` for debugging.

Install Redux DevTools browser extension to inspect state and actions.
