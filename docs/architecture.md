---
layout: default
title: Architecture
---

# Mimari & Domain-Driven Design

[← Ana Sayfa](./index.html)

## 🏗️ Genel Mimari

Pegasus Web Next, **Domain-Driven Design (DDD)** prensiplerine göre yapılandırılmış bir monorepo projesidir.

## Domain Yapısı

Her domain kendi package'ında bağımsız geliştirilir:

```
packages/domains/{domain}/
├── core/
│   ├── models/         # TypeScript types
│   └── api/            # RTK Query endpoints (baseApi.injectEndpoints)
└── ui/
    ├── components/     # UI bileşenleri
    ├── hooks/          # React hooks (RTK Query wrappers)
    └── screens/        # Page components
```

### Core Layer (Pure TypeScript)

**İçerik:**

- Models (Type definitions)
- API endpoints (RTK Query)
- Validation schemas
- Value objects

**Özellikler:**

- React/MUI'ye bağımlı değil
- Pure TypeScript/JavaScript
- Diğer ortamlarda (Node.js, React Native) kullanılabilir

### UI Layer (React Components)

**İçerik:**

- Screens (Page components)
- Components (Reusable UI)
- Hooks (Business logic)

**Özellikler:**

- React ve MUI kullanır
- Core layer'ı kullanır
- Web uygulamasına özel

## Mevcut Domain'ler

### 1. Booking Domain

Rezervasyon işlemleri:

- `Booking`, `BookingDetail` modelleri
- `bookingApi` - RTK Query endpoints
- `BookingScreen`, `BookingCard` - UI components
- `useBooking`, `useBookingDetail` - React hooks

### 2. Profile Domain

Kullanıcı profil yönetimi:

- `UserProfile`, `ProfileSettings` modelleri
- `profileApi` - RTK Query endpoints
- `ProfileScreen`, `ProfileCard` - UI components
- `useProfile`, `useProfileSettings` - React hooks

## State Management

### RTK Query

Server state management için RTK Query kullanılır:

```typescript
// Domain'den endpoint inject edilir
import { baseApi } from "@pegasus/services";

export const bookingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBookings: builder.query<Booking[], void>({
      query: () => "/bookings",
      providesTags: [{ type: CACHE_TAGS.BOOKING_LIST }],
    }),
  }),
});

export const { useGetBookingsQuery } = bookingApi;
```

**Özellikler:**

- Otomatik caching ve invalidation
- Optimistic updates
- Domain'ler arası veri paylaşımı
- Type-safe hooks

## Paketler

### @pegasus/design-system

Material UI v7 tabanlı design system:

- UI bileşenleri (Button, TextField, Card, etc.)
- Pegasus tema ve marka renkleri
- PegasusThemeProvider

### @pegasus/services

RTK Query server state management:

- baseApi configuration
- Cache tag yönetimi
- StoreProvider component
- Minimal Redux store (sadece RTK Query)

### @pegasus/domains/\*

Domain-specific packages:

- Booking domain
- Profile domain
- (Gelecekte daha fazla)

## Cross-Domain Communication

### Query Hooks ile

Domain'ler birbirlerinin query'lerini kullanabilir:

```typescript
import { useGetProfileQuery } from "@pegasus/domain-profile";
import { useGetBookingsQuery } from "@pegasus/domain-booking";

function MyComponent() {
  const { data: profile } = useGetProfileQuery();
  const { data: bookings } = useGetBookingsQuery();

  return <div>Merhaba {profile?.firstName}</div>;
}
```

### Cache Invalidation ile

Mutation'lar diğer domain cache'lerini invalidate edebilir:

```typescript
updateProfile: builder.mutation({
  invalidatesTags: [
    { type: CACHE_TAGS.PROFILE },
    { type: CACHE_TAGS.BOOKING_LIST },  // Cross-domain!
  ],
}),
```

## Dependency Kuralları

| Package Type               | react/react-dom  | next             | typescript      |
| -------------------------- | ---------------- | ---------------- | --------------- |
| **apps/web**               | dependencies     | dependencies     | devDependencies |
| **apps/storybook**         | dependencies     | devDependencies  | devDependencies |
| **packages/design-system** | peerDependencies | -                | devDependencies |
| **packages/domains/\***    | peerDependencies | peerDependencies | devDependencies |
| **root**                   | -                | -                | devDependencies |

## Best Practices

1. **Core/UI Separation** - Business logic'i UI'dan ayır
2. **Single baseApi** - Tüm domain'ler aynı baseApi'yi kullanır
3. **Cache Tags** - CACHE_TAGS constant'larını kullan
4. **Type Safety** - TypeScript strict mode
5. **Exact Versions** - Dependency version'larında exact versions kullan

---

[← Ana Sayfa](./index.html) | [GitHub](https://flypgs.ghe.com/PGS/pegasus-web-next)
