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

- **[Getting Started](./docs/getting-started.md)** - Kurulum ve komutlar
- **[Architecture](./docs/architecture.md)** - Mimari ve Domain-Driven Design
- **[Development Guide](./docs/development.md)** - Geliştirme rehberi ve kod kalitesi
- **[Testing Guide](./docs/testing.md)** - Test yazma rehberi
- **[Dependency Management](./docs/dependencies.md)** - Dependency yönetimi
- **[Migration Documentation](./docs/migration-documentation.md)** - Migration stratejisi
- **[Implementation Plan](./docs/implementation-plan.md)** - Detaylı implementasyon planı

## 🤖 AI Araçları Desteği

Bu proje, tüm AI kodlama araçlarıyla çalışmak için optimize edilmiştir. Proje kök dizinindeki [`AGENTS.md`](./AGENTS.md) dosyası, GitHub Copilot, Cursor ve diğer AI araçları için özel talimatlar içerir.

**AI araçları için yapılandırma:**

- **GitHub Copilot**: [Repository Instructions](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions#creating-custom-instructions)
- **Cursor**: [Agents.md Rules](https://cursor.com/tr/docs/context/rules#agentsmd)

`AGENTS.md` dosyası, kod üretimi, stil rehberleri, test standartları ve proje mimarisi hakkında detaylı talimatlar içerir.

## 🛠️ Teknolojiler

- **Next.js 16** (App Router)
- **React 19**
- **Redux Toolkit** + **RTK Query** (State Management)
- **Material-UI v7**
- **TypeScript**
- **Turborepo** (Monorepo)
- **pnpm 10.26.1**

## 📂 Proje Yapısı

```
pegasus-web-next/
├── apps/
│   ├── web/                    # Ana uygulama (Next.js)
│   └── storybook/              # UI Component showcase
│
└── packages/

    ├── design-system/          # Design system (UI bileşenleri ve tema)
    ├── domains/
    │   ├── booking/            # Rezervasyon modülü
    │   └── profile/            # Profil modülü
    └── config/                 # Shared configurations
```

## 🏗️ Proje Mimarisi ve Yönlendirme (Caddy)

Bu proje, legacy uygulamadan Next.js'e kademeli geçiş (Incremental Migration) stratejisini kullanır. Tüm trafik **Caddy Gateway** üzerinden yönetilir.

- **Gateway (Port 4000):** Ana giriş noktası.
- **Next.js (Port 3001):** Yeni geliştirilen sayfalar (`/profile/points` vb.).
- **Legacy App (Port 3000):** Henüz taşınmamış olan tüm diğer sayfalar.

```mermaid
graph LR
    User([Kullanıcı]) --- Gateway[Caddy Gateway<br/>:4000]

    subgraph "Yönlendirme Kuralları"
        Gateway -->|"/profile/points"<br/>"/_next*"| NextApp[Next.js Uygulaması<br/>:3001]
        Gateway -->|"Diğer Tüm Pathler"| LegacyApp[Legacy Uygulama<br/>:3000]
    end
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

Tüm komutlar için: [Getting Started](./docs/getting-started.md)

## 🔗 Bağlantılar

- **GitHub Repository**: https://flypgs.ghe.com/PGS/pegasus-web-next
- **CI/CD Pipeline**: [GitHub Actions](https://flypgs.ghe.com/PGS/pegasus-web-next/actions)

---

**Detaylı bilgi için [`docs/`](./docs/) klasöründeki dokümantasyonu inceleyin.**
