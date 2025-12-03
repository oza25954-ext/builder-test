---
layout: default
title: Home
---

# Pegasus Web Next

Next.js 16 ve Turborepo ile geliştirilmiş modern Pegasus Airlines web uygulaması.

## 🚀 Teknolojiler

- **Next.js 16** (App Router)
- **React 19**
- **Redux Toolkit** + **RTK Query** (State Management)
- **Material-UI v7**
- **TypeScript**
- **Turborepo** (Monorepo)
- **pnpm 10.24.0**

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

### State Management

**RTK Query** - Server state management için kullanılır:

- Automatic caching & invalidation
- Optimistic updates
- Cross-domain data sharing
- Type-safe hooks
- Standalone package (no client state)

## 🚀 Hızlı Başlangıç

```bash
# Bağımlılıkları yükle
pnpm install

# Geliştirme sunucusunu başlat
pnpm dev
```

Uygulama: [http://localhost:3000](http://localhost:3000)

## 📝 Komutlar

```bash
pnpm dev              # Development server
pnpm build            # Production build
pnpm lint             # ESLint
pnpm check-types      # TypeScript kontrolü
pnpm format           # Prettier formatla
pnpm storybook        # Storybook (http://localhost:6006)
```

## 🔒 Kod Kalitesi

### Pre-commit Hooks (Husky + lint-staged)

Her commit öncesi **sadece değiştirdiğin dosyalar** için otomatik çalışır:

✅ Prettier formatı (auto-fix)  
✅ ESLint kontrolü (auto-fix)

### CI/CD Pipeline

Her push/PR'da GitHub Actions çalışır:

1. Lint
2. Type check
3. Build

## 📚 Dökümanlar

- [Mimari Detayları](./architecture.html)
- [GitHub Repository](https://flypgs.ghe.com/PGS/pegasus-web-next)

## 📦 Dependency Yönetimi

### Best Practices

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

---

**Material UI v7 bileşenleri `@pegasus/design-system` üzerinden kullanılır**
