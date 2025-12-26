# Pegasus Web Next Dokümantasyonu

**Pegasus Web Next**'e hoş geldiniz. Bu bölüm, Pegasus Airlines'ın modern, yüksek performanslı web mimarisi için gerekli tüm teknik dokümantasyonu içerir.

## 🚀 Temel Rehberler

| Rehber                                                | Açıklama                                                      |
| :---------------------------------------------------- | :------------------------------------------------------------ |
| **[Hızlı Başlangıç](./getting-started.html)**         | Kurulum adımları, temel komutlar ve yerel geliştirme.         |
| **[Mimari](./architecture.html)**                     | Domain-Driven Design, RTK Query ve monorepo yapısı.           |
| **[Migration Stratejisi](./migration-strategy.html)** | Legacy uygulamadan Next.js'e geçiş planı ve path eşleşmeleri. |
| **[Geliştirme Rehberi](./development.html)**          | Kod standartları, Storybook kullanımı ve en iyi pratikler.    |
| **[Test Rehberi](./testing.html)**                    | Vitest, React Testing Library ve test stratejimiz.            |

## 🏗️ Teknik Stack

- **Framework**: Next.js 16 + React 19
- **State**: Redux Toolkit (RTK Query & Slice)
- **Internationalization**: next-intl
- **Forms**: react-hook-form
- **UI**: Material-UI v7
- **Dil**: Strict TypeScript
- **Yönetim**: pnpm + Corepack

## 📂 Proje Yapısı

```bash
pegasus-web-next/
├── apps/
│   ├── web/                    # Ana Next.js Uygulaması (Port 3001)
│   └── storybook/              # UI Bileşen Dokümantasyonu (Port 6006)
│
├── packages/
│   ├── design-system/          # Material-UI v7 Tema ve Ortak Bileşenler
│   ├── domains/                # Feature modülleri (Booking, Profile vb.)
│   ├── services/               # Shared API ve RTK Query yapılandırması
│   ├── store/                  # Global Redux Store (Client state & Provider)
│   └── i18n/                   # Dil konfigürasyonu ve çeviriler
```

---

[GitHub Deposu](https://flypgs.ghe.com/PGS/pegasus-web-next)
