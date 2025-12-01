# @pegasus/domain-booking

Booking domain package - Rezervasyon yönetimi için component'ler, hook'lar ve servisler.

## 📦 İçerik

### Core (Pure TypeScript, no React/MUI)

- **Models**: `Booking`, `BookingDetail`, `BookingStatus` - TypeScript tip tanımlamaları
- **Services**: `bookingApi` - API servis fonksiyonları

### UI (React Components)

- **Screens**:
  - `BookingScreen` - Rezervasyon listesi ekranı
  - `BookingDetailScreen` - Rezervasyon detay ekranı
- **Components**:
  - `BookingCard` - Rezervasyon kartı component'i
- **Hooks**:
  - `useBooking` - Rezervasyon listesini yöneten hook
  - `useBookingDetail` - Rezervasyon detayını yöneten hook

## 🚀 Kullanım

```typescript
// Core exports (models, services)
import { Booking, bookingApi } from "@pegasus/domain-booking";

// UI exports (components, hooks, screens)
import { BookingCard, BookingScreen, useBooking } from "@pegasus/domain-booking";

export default function BookingPage() {
  const { bookings, loading } = useBooking();

  return (
    <div>
      {bookings.map(booking => (
        <BookingCard key={booking.id} {...booking} />
      ))}
    </div>
  );
}
```

## 📝 Yapı

```
packages/domains/booking/
├── src/
│   ├── core/
│   │   ├── models/          # Booking, BookingDetail, BookingStatus
│   │   ├── services/        # bookingApi
│   │   ├── validation/      # bookingSchema (gelecekte)
│   │   ├── value-objects/   # BookingId vs. (gelecekte)
│   │   └── index.ts
│   ├── ui/
│   │   ├── screens/          # BookingScreen, BookingDetailScreen
│   │   ├── components/       # BookingCard
│   │   ├── hooks/            # useBooking, useBookingDetail
│   │   └── index.ts
│   └── index.ts
└── package.json
```

## 🔧 Geliştirme

```bash
# Type checking
pnpm check-types

# Lint
pnpm lint

# Build
pnpm build
```
