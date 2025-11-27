# @pegasus/booking

Booking domain package - Rezervasyon yönetimi için component'ler, hook'lar ve servisler.

## 📦 İçerik

- **Components**: `BookingCard` - Rezervasyon kartı component'i
- **Hooks**: `useBooking`, `useBookingDetail` - Rezervasyon verilerini yöneten hook'lar
- **Services**: `bookingApi` - API servis fonksiyonları
- **Types**: `Booking`, `BookingDetail`, `BookingStatus` - TypeScript tip tanımlamaları

## 🚀 Kullanım

```typescript
import { BookingCard, useBooking } from "@pegasus/booking";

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
packages/booking/
├── src/
│   ├── components/      # React component'leri
│   ├── hooks/           # Custom React hook'ları
│   ├── services/        # API servis fonksiyonları
│   ├── types/           # TypeScript tip tanımlamaları
│   └── index.ts         # Public API export'ları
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

