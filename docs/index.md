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
- **pnpm 10.25.0**

## 📂 Proje Yapısı

```
pegasus-web-next/
├── apps/
│   ├── web/                    # Ana uygulama (Next.js)
│   └── storybook/              # UI Component showcase
│
└── packages/
    ├── services/               # API & RTK Query clients (data access)
    ├── store/                  # Redux Toolkit app state (client state)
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

### Başlangıç

- [Getting Started](./getting-started.html) - Kurulum, komutlar ve ilk adımlar

### Geliştirme

- [Development Guide](./development.html) - Geliştirme rehberi, kod kalitesi, Storybook
- [Testing Guide](./testing.html) - Test yazma rehberi ve best practices
- [Dependency Management](./dependencies.html) - Dependency yönetimi ve kuralları

### Mimari & Migration

- [Architecture](./architecture.html) - Mimari detayları ve Domain-Driven Design
- [Migration Overview](./migration-overview.html) - Migration kütüphanesine hızlı bakış
- [Migration Plan](./migration-plan.html) - Path bazlı incremental geçiş stratejisi
- [Migration Documentation](./migration-documentation.html) - Kapsamlı migration stratejisi ve teknik dokümantasyon
- [Implementation Plan](./implementation-plan.html) - Detaylı implementasyon planı ve adım adım rehber
- [Incremental Migration Roadmap](./incremental-migration-roadmap.html) - 24 haftalık sprint bazlı yol haritası
- [Path Migration Mapping](./path-migration-mapping.html) - Eski → yeni tüm path eşleştirmeleri
- [Cross-App Navigation Strategies](./cross-app-navigation-strategies.html) - Legacy/Next.js arası kesintisiz yönlendirme
- [Nginx Co-Existence Architecture](./nginx-coexistence-architecture.html) - Hibrit deployment ve trafik yönlendirme
- [Risk Analysis and Mitigation Plan](./risk-analysis-mitigation-plan.html) - Risk matrisi ve önlemler

### Dış Bağlantılar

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
