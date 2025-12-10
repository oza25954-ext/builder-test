[![CI](https://flypgs.ghe.com/PGS/pegasus-web-next/actions/workflows/ci.yml/badge.svg)](https://flypgs.ghe.com/PGS/pegasus-web-next/actions/workflows/ci.yml)

# Pegasus Web Next

Next.js 16 ve Turborepo ile geliştirilmiş Pegasus Airlines web uygulaması.

## 🚀 Teknolojiler

- **Next.js 16** (App Router)
- **React 19**
- **Redux Toolkit** + **RTK Query** (State Management)
- **Material-UI v7**
- **TypeScript**
- **Turborepo** (Monorepo)
- **pnpm 10.25.0**

## 📂 Proje Yapısı

```
pegasus-web-next/
├── apps/
│   ├── web/                    # Ana uygulama (Next.js)
│   └── storybook/              # UI Component showcase
│
└── packages/
    ├── data-access/            # RTK Query server state management
    ├── design-system/          # Design system (UI bileşenleri ve tema)
    ├── domains/
    │   ├── booking/            # Rezervasyon modülü (RTK Query endpoints)
    │   └── profile/            # Profil modülü (RTK Query endpoints)
    └── config/
        ├── eslint/             # ESLint ayarları
        └── typescript/         # TypeScript ayarları
```

## 🏗️ Mimari

### Domain-Driven Design + RTK Query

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

### Mevcut Domain'ler

- **Booking** - Rezervasyon işlemleri (RTK Query)
- **Profile** - Kullanıcı profil yönetimi (RTK Query)

### State Management (@pegasus/data-access)

**RTK Query** - Server state management

- Automatic caching & invalidation
- Optimistic updates
- Cross-domain data sharing
- Type-safe hooks
- Standalone package (no client state)

Detaylı dokümantasyon: `packages/data-access/README.md`

## 🚀 Hızlı Başlangıç

```bash
# Bağımlılıkları yükle
pnpm install

# Geliştirme sunucusunu başlat
pnpm dev
```

Uygulama: http://localhost:3000

## 📝 Komutlar

```bash
pnpm dev              # Development server
pnpm build            # Production build
pnpm lint             # ESLint
pnpm check-types      # TypeScript kontrolü
pnpm format           # Prettier formatla
pnpm storybook        # Storybook (http://localhost:6006)
pnpm test             # Tüm testleri çalıştır
pnpm test:watch       # Testleri watch mode'da çalıştır
pnpm test:ui          # Vitest UI'ı aç
pnpm test:coverage    # Coverage raporu oluştur
```

## 🔒 Kod Kalitesi

### Pre-commit Hooks (Husky + lint-staged)

Her commit öncesi **sadece değiştirdiğin dosyalar** için otomatik çalışır:

✅ Prettier formatı (auto-fix)  
✅ ESLint kontrolü (auto-fix)

```bash
# Hook'lar otomatik yüklenir (pnpm install ile)
# prepare script sayesinde husky otomatik kurulur

# Acil durumda atla (önerilmez):
git commit --no-verify
```

**Avantajlar:**

- ⚡ Hızlı: Sadece değiştirilen dosyalar kontrol edilir (lint-staged)
- 🔧 Otomatik düzeltme: Prettier ve ESLint sorunları düzeltir
- 📦 Industry standard: Husky + lint-staged yaygın kullanılan araçlar

### CI/CD Pipeline

Her push/PR'da GitHub Actions çalışır:

1. Format kontrolü
2. Lint
3. Type check
4. Build

## 📚 Storybook

UI bileşenlerini görselleştirin:

```bash
pnpm storybook
```

http://localhost:6006

## 🧪 Testing

Proje **Vitest** ve **React Testing Library** kullanmaktadır. Test konfigürasyonu merkezi olarak `@pegasus/vitest-config` paketinde yönetilir.

### Test Komutları

```bash
# Tüm testleri çalıştır (tüm paketlerde)
pnpm test

# Watch mode (geliştirme için, değişiklikleri izler)
pnpm test:watch

# Vitest UI (interaktif test arayüzü, görsel test runner)
pnpm test:ui

# Coverage raporu (test kapsamı analizi)
pnpm test:coverage

# Belirli bir pakette test çalıştır
cd packages/design-system
pnpm test

# Belirli bir test dosyası çalıştır
pnpm test Button.test.tsx
```

### Test Konfigürasyonu

Her paket kendi `vitest.config.ts` dosyasına sahiptir ve `@pegasus/vitest-config` paketinden uygun konfigürasyonu extend eder:

- **Base Config**: Genel test ayarları (Happy DOM, setup files)
- **React Config**: React bileşenleri için (React plugin)
- **Next.js Config**: Next.js uygulamaları için (router, navigation, image mocks)

### Test Dosyaları

Test dosyaları `*.test.tsx`, `*.test.ts`, `*.spec.tsx` veya `*.spec.ts` formatında olmalıdır:

```
packages/design-system/src/components/button/Button.test.tsx
packages/domains/booking/src/ui/components/BookingCard.test.tsx
apps/web/components/layout/Header.test.tsx
packages/state/src/stores/authStore.test.ts
```

### Test Yazma

#### Design System Bileşenleri

MUI Theme Provider gerektiğinden `test-utils` kullanın:

```tsx
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "../../test-utils"; // Theme provider ile
import { Button } from "./Button";

describe("Button", () => {
  it("renders button with text", () => {
    render(<Button>Click me</Button>);
    expect(
      screen.getByRole("button", { name: /click me/i })
    ).toBeInTheDocument();
  });

  it("handles click events", async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    const button = screen.getByRole("button", { name: /click me/i });
    await userEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

#### Domain/App Bileşenleri

RTK Query hooks veya Next.js router kullanıyorsa mock'lar otomatik yüklenir:

```tsx
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { BookingCard } from "./BookingCard";

// RTK Query hooks mock'lanabilir
vi.mock("@pegasus/domain-booking", () => ({
  useBooking: () => ({
    data: { id: "1", status: "confirmed" },
    isLoading: false,
  }),
}));

describe("BookingCard", () => {
  it("displays booking information", () => {
    render(<BookingCard bookingId="1" />);
    expect(screen.getByText(/confirmed/i)).toBeInTheDocument();
  });
});
```

#### Store/State Testleri

Zustand veya Redux store'ları test ederken:

```tsx
import { describe, it, expect, beforeEach } from "vitest";
import { useAuthStore } from "./authStore";

describe("authStore", () => {
  beforeEach(() => {
    useAuthStore.getState().reset();
  });

  it("initializes with null user", () => {
    const user = useAuthStore.getState().user;
    expect(user).toBeNull();
  });

  it("sets user on login", () => {
    useAuthStore.getState().setUser({ id: "1", name: "John" });
    const user = useAuthStore.getState().user;
    expect(user?.name).toBe("John");
  });
});
```

### Test Utilities

#### Design System Test Utils

MUI Theme Provider ile sarmalanmış render fonksiyonu:

```tsx
// packages/design-system/src/test-utils.tsx
import { render, screen } from "@pegasus/design-system/src/test-utils";
```

#### React Testing Library Queries

Testing Library'nin önerdiği query sırasını kullanın:

1. **getByRole** - Erişilebilirlik için en iyi
2. **getByLabelText** - Form alanları için
3. **getByPlaceholderText** - Input placeholder'ları için
4. **getByText** - Metin içeriği için
5. **getByTestId** - Son çare (mümkünse kullanmayın)

```tsx
// ✅ DO: Accessibility-first queries
const button = screen.getByRole("button", { name: /submit/i });
const input = screen.getByLabelText(/email/i);
const heading = screen.getByRole("heading", { level: 1 });

// ❌ DON'T: Direct DOM access
const button = container.querySelector("button");
```

### Mock'lar ve Setup

#### Otomatik Mock'lar

`@pegasus/vitest-config` paketi aşağıdaki mock'ları otomatik sağlar:

- **Next.js Router** (`next/router`) - App Router öncesi
- **Next.js Navigation** (`next/navigation`) - App Router
- **Next.js Image** (`next/image`) - Image component
- **window.matchMedia** - Media queries

#### Manuel Mock'lar

Test dosyasında veya `__mocks__` klasöründe:

```tsx
// Component.test.tsx
import { vi } from "vitest";

vi.mock("@pegasus/domain-booking", () => ({
  useBooking: vi.fn(),
}));
```

### Best Practices

1. **Test İsimlendirme**: Açıklayıcı test isimleri kullanın
   ```tsx
   it("should display error message when API call fails", () => {});
   ```

2. **Arrange-Act-Assert Pattern**: Test yapısını net tutun
   ```tsx
   it("handles form submission", () => {
     // Arrange
     render(<Form />);
     const input = screen.getByLabelText(/email/i);
     
     // Act
     fireEvent.change(input, { target: { value: "test@example.com" } });
     fireEvent.click(screen.getByRole("button", { name: /submit/i }));
     
     // Assert
     expect(screen.getByText(/success/i)).toBeInTheDocument();
   });
   ```

3. **User-Centric Testing**: Kullanıcı davranışını test edin
   ```tsx
   // ✅ DO: Kullanıcı ne görür/yapar?
   expect(screen.getByRole("button", { name: /submit/i })).toBeEnabled();
   
   // ❌ DON'T: Implementation detayları
   expect(component.state.isLoading).toBe(false);
   ```

4. **Async Operations**: `waitFor` ve `findBy` kullanın
   ```tsx
   it("loads data asynchronously", async () => {
     render(<DataComponent />);
     const data = await screen.findByText(/loaded/i);
     expect(data).toBeInTheDocument();
   });
   ```

5. **Cleanup**: Vitest otomatik cleanup yapar, manuel `cleanup()` gerekmez

### Coverage

Coverage raporu oluşturmak için:

```bash
pnpm test:coverage
```

Coverage raporu `coverage/` klasöründe oluşturulur. CI/CD pipeline'ında otomatik olarak çalıştırılır.

### CI/CD Integration

Testler CI pipeline'ında otomatik çalıştırılır:
- Her push/PR'da tüm testler çalışır
- Test başarısız olursa pipeline durur
- Coverage raporu oluşturulur (opsiyonel)

## 📦 Dependency Yönetimi

### Best Practices

Projede **industry-standard** dependency yapısı kullanılmaktadır:

#### **dependencies** (Runtime gerekli)

Production'da çalışırken kullanılan paketler:

```json
// ✅ Final Applications (apps/*)
"dependencies": {
  "next": "^16.0.7",
  "react": "^19.2.1",
  "react-dom": "^19.2.1"
  "@pegasus/design-system": "workspace:*"
}

// ✅ Shared Libraries (packages/*)
"dependencies": {
  "@mui/material": "7.3.5",
  "@emotion/react": "11.14.0"
}
```

#### **devDependencies** (Sadece development)

Build, test, lint için gerekli paketler:

```json
"devDependencies": {
  "typescript": "5.9.3",
  "@types/react": "19.2.7",
  "storybook": "10.1.0",
  "@pegasus/eslint-config": "workspace:*"
}
```

#### **peerDependencies** (Parent sağlar)

Paylaşılan kütüphanelerde, tek instance olması gereken paketler:

```json
// ✅ Shared Libraries ONLY
"peerDependencies": {
  "react": "^19.2.1",         // Singleton gerekli (Hooks)
  "react-dom": "^19.2.1"
}
```

### Dependency Kuralları

| Package Type               | react/react-dom  | next             | typescript      |
| -------------------------- | ---------------- | ---------------- | --------------- |
| **apps/web**               | dependencies     | dependencies     | devDependencies |
| **apps/storybook**         | dependencies     | devDependencies  | devDependencies |
| **packages/design-system** | peerDependencies | -                | devDependencies |
| **packages/domains/\***    | peerDependencies | peerDependencies | devDependencies |
| **root**                   | -                | -                | devDependencies |

### Version Yönetimi

- **Exact versions** kullanılır (örn: `19.2.0`, `^19.2.0` değil)
- Tüm workspace'lerde aynı version garantisi için `pnpm-lock.yaml` kullanılır
- Ortak dev tools (TypeScript, @types/\*) root'ta tanımlanır

### Yeni Dependency Eklerken

```bash
# Production runtime gerekli ise:
cd apps/web
pnpm add package-name

# Sadece development için:
pnpm add -D package-name

# Shared library'de (peerDep olarak):
cd packages/design-system
# dependencies'e ekleme, peerDependencies'e ekle
```

### ⚠️ Önemli Notlar

1. **apps/** → **dependencies** (final application, react'i SAĞLAR)
2. **packages/** → **peerDependencies** (shared library, react'i BEKLER)
3. **React/Next** → Exact version kullan (Hooks tutarlılığı için)
4. **TypeScript** → Root'ta, tüm workspace paylaşır

---

**Geliştirme Notları:**

- Material UI v7 bileşenleri `@pegasus/design-system` üzerinden kullanılır
- Yeni domain eklerken `packages/domains/` altında package oluşturun
- Tüm commit'ler otomatik lint/format kontrolünden geçer
