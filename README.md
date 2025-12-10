[![CI](https://flypgs.ghe.com/PGS/pegasus-web-next/actions/workflows/ci.yml/badge.svg)](https://flypgs.ghe.com/PGS/pegasus-web-next/actions/workflows/ci.yml)

# Pegasus Web Next

Next.js 16 ve Turborepo ile geliştirilmiş modern Pegasus Airlines web uygulaması.

## 🚀 Hızlı Başlangıç

```bash
# Bağımlılıkları yükle
pnpm install

# Geliştirme sunucusunu başlat
pnpm dev
```

Uygulama: http://localhost:3000

## 📚 Dokümantasyon

Tüm detaylı dokümantasyon [`docs/`](./docs/) klasöründe bulunmaktadır:

- **[Getting Started](./docs/getting-started.html)** - Kurulum ve komutlar
- **[Architecture](./docs/architecture.html)** - Mimari ve Domain-Driven Design
- **[Development Guide](./docs/development.html)** - Geliştirme rehberi ve kod kalitesi
- **[Testing Guide](./docs/testing.html)** - Test yazma rehberi
- **[Dependency Management](./docs/dependencies.html)** - Dependency yönetimi
- **[Migration Documentation](./docs/migration-documentation.html)** - Migration stratejisi
- **[Implementation Plan](./docs/implementation-plan.html)** - Detaylı implementasyon planı

## 🛠️ Teknolojiler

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
    │   ├── booking/            # Rezervasyon modülü
    │   └── profile/            # Profil modülü
    └── config/                 # Shared configurations
```

## 📝 Temel Komutlar

```bash
pnpm dev              # Development server
pnpm build            # Production build
pnpm test             # Testleri çalıştır
pnpm lint             # ESLint
pnpm format           # Prettier formatla
pnpm storybook        # Storybook
```

Tüm komutlar için: [Getting Started](./docs/getting-started.html)

## 🔗 Bağlantılar

- **GitHub Repository**: https://flypgs.ghe.com/PGS/pegasus-web-next
- **CI/CD Pipeline**: [GitHub Actions](https://flypgs.ghe.com/PGS/pegasus-web-next/actions)

---

**Detaylı bilgi için [`docs/`](./docs/) klasöründeki dokümantasyonu inceleyin.**
