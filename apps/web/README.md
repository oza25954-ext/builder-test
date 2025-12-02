# Pegasus Airlines Web Application

Pegasus Airlines'ın ana web uygulaması. Next.js 16 App Router ve monorepo mimarisi ile geliştirilmiştir.

## 🎯 Görev

Bu uygulama, monorepo'daki domain paketlerini (`@pegasus/domain-booking`, `@pegasus/domain-profile`) ve design system'i (`@pegasus/design-system`) bir araya getirerek kullanıcıya sunan ana Next.js uygulamasıdır.

## 🏗️ Mimari

### Monorepo Entegrasyonu

Uygulama, monorepo'daki paketleri kullanır:

- **`@pegasus/data-infra`** - Redux store ve RTK Query yapılandırması
- **`@pegasus/design-system`** - UI bileşenleri ve tema
- **`@pegasus/domain-booking`** - Rezervasyon domain'i (RTK Query endpoints, hooks, components)
- **`@pegasus/domain-profile`** - Profil domain'i (RTK Query endpoints, hooks, components)

### Proje Yapısı

```
apps/web/
├── app/
│   ├── (domains)/          # Domain-specific routes
│   │   ├── booking/        # Rezervasyon sayfaları
│   │   │   ├── page.tsx
│   │   │   ├── [id]/
│   │   │   └── layout.tsx
│   │   └── profile/        # Profil sayfaları
│   │       ├── page.tsx
│   │       ├── settings/
│   │       └── layout.tsx
│   ├── api/                # Next.js API routes
│   │   ├── bookings/       # Booking API endpoints
│   │   └── profile/        # Profile API endpoints
│   ├── layout.tsx          # Root layout (StoreProvider, ThemeProvider)
│   └── page.tsx            # Ana sayfa
├── package.json
└── README.md
```

### State Management

Uygulama, `@pegasus/data-infra` paketinden gelen `StoreProvider` ile Redux store'u yönetir:

```tsx
// app/layout.tsx
<StoreProvider>
  <PegasusThemeProvider>
    <AppLayout>
      {children}
    </AppLayout>
  </PegasusThemeProvider>
</StoreProvider>
```

Tüm domain'ler aynı Redux store'u paylaşır ve RTK Query ile otomatik cache yönetimi yapılır.

## 🚀 Hızlı Başlangıç

### Geliştirme Sunucusu

```bash
# Root dizinden (tüm monorepo için)
pnpm dev

# Sadece web uygulaması için
cd apps/web
pnpm dev
```

Uygulama: [http://localhost:3000](http://localhost:3000)

### Build

```bash
# Production build
pnpm build

# Build sonrası çalıştırma
pnpm start
```

## 📝 Komutlar

```bash
pnpm dev              # Development server (port 3000)
pnpm build            # Production build
pnpm start            # Production server
pnpm lint             # ESLint kontrolü
pnpm check-types      # TypeScript type checking
pnpm clean            # .next ve node_modules temizleme
```

## 🎨 UI ve Tema

Uygulama, `@pegasus/design-system` paketinden gelen bileşenleri kullanır:

- Material-UI v7 bileşenleri
- Pegasus tema yapılandırması
- `PegasusThemeProvider` ile tema yönetimi
- `AppLayout` ile sayfa düzeni (header, footer, navigation)

## 🔌 API Routes

Next.js API routes, domain paketlerindeki RTK Query endpoints'lerine proxy görevi görür:

- `/api/bookings` - Rezervasyon işlemleri
- `/api/bookings/[id]` - Tekil rezervasyon
- `/api/profile` - Profil işlemleri
- `/api/profile/settings` - Profil ayarları

## 📦 Domain Kullanımı

### Booking Domain

```tsx
import { useGetBookingsQuery, useCancelBookingMutation } from "@pegasus/domain-booking";

function BookingList() {
  const { data: bookings, isLoading } = useGetBookingsQuery();
  const [cancelBooking] = useCancelBookingMutation();

  // ...
}
```

### Profile Domain

```tsx
import { useGetProfileQuery, useUpdateProfileMutation } from "@pegasus/domain-profile";

function ProfilePage() {
  const { data: profile } = useGetProfileQuery();
  const [updateProfile] = useUpdateProfileMutation();

  // ...
}
```

## 🔄 State Management

### RTK Query Hooks

Domain paketlerinden gelen RTK Query hooks'ları doğrudan kullanılabilir:

```tsx
// Otomatik cache yönetimi
const { data, isLoading, error, refetch } = useGetBookingsQuery();
```

### Global State

Redux slices ile global state yönetimi:

```tsx
import { useAppSelector, useAppDispatch } from "@pegasus/data-infra/hooks";
import { selectCurrency, setCurrency } from "@pegasus/data-infra";

const currency = useAppSelector(selectCurrency);
const dispatch = useAppDispatch();
```

## 🛠️ Geliştirme

### Yeni Sayfa Ekleme

1. `app/(domains)/{domain-name}/page.tsx` oluştur
2. Domain paketinden hooks/components import et
3. RTK Query hooks'larını kullan

### Yeni API Route Ekleme

1. `app/api/{resource}/route.ts` oluştur
2. Domain paketindeki RTK Query endpoint'ini kullan
3. Next.js API route handler'ı yaz

### Redux DevTools

Development modunda Redux DevTools browser extension ile store'u inceleyebilirsiniz.

## 📚 Daha Fazla Bilgi

- **Monorepo README**: `/README.md` - Genel mimari ve kurulum
- **Data Infra**: `/packages/data-infra/README.md` - RTK Query kullanımı
- **Design System**: `/packages/design-system/README.md` - UI bileşenleri
- **Domain Packages**: `/packages/domains/*/README.md` - Domain-specific dokümantasyon

## 🚢 Deployment

### Vercel

Vercel platform'u Next.js uygulamaları için optimize edilmiştir:

1. GitHub repository'yi Vercel'e bağla
2. Root directory: `apps/web` olarak ayarla
3. Build command: `pnpm build`
4. Install command: `pnpm install`

Detaylı bilgi: [Next.js Deployment](https://nextjs.org/docs/app/building-your-application/deploying)
