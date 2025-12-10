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

Proje **Vitest** ve **React Testing Library** kullanmaktadır.

### Test Komutları

```bash
# Tüm testleri çalıştır
pnpm test

# Watch mode (geliştirme için)
pnpm test:watch

# Vitest UI (interaktif test arayüzü)
pnpm test:ui

# Coverage raporu
pnpm test:coverage
```

### Test Dosyaları

Test dosyaları `*.test.tsx` veya `*.spec.tsx` formatında olmalıdır:

```
packages/design-system/src/components/button/Button.test.tsx
apps/web/components/layout/Header.test.tsx
```

### Test Yazma

**Design System bileşenleri için:**

```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "../../test-utils"; // Theme provider ile
import { Button } from "./Button";

describe("Button", () => {
  it("renders button with text", () => {
    render(<Button>Click me</Button>);
    expect(
      screen.getByRole("button", { name: /click me/i })
    ).toBeInTheDocument();
  });
});
```

**Diğer bileşenler için:**

```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MyComponent } from "./MyComponent";

describe("MyComponent", () => {
  it("renders correctly", () => {
    render(<MyComponent />);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });
});
```

### Test Utilities

Design System paketinde `test-utils.tsx` dosyası MUI Theme Provider'ı içerir. MUI bileşenlerini test ederken bu utility'yi kullanın:

```tsx
import { render, screen } from "@pegasus/design-system/src/test-utils";
```

### Mock'lar

Next.js router ve navigation mock'ları `vitest.setup.ts` dosyasında otomatik olarak yapılandırılmıştır.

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
