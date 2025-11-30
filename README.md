# Pegasus Web Next

Next.js 16 ve Turborepo ile geliştirilmiş Pegasus Airlines web uygulaması.

## 🚀 Teknolojiler

- **Next.js 16** (App Router)
- **React 19**
- **Material-UI v7**
- **TypeScript**
- **Turborepo** (Monorepo)
- **pnpm 10.23.0**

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
    └── config/
        ├── eslint/             # ESLint ayarları
        └── typescript/         # TypeScript ayarları
```

## 🏗️ Mimari

### Domain-Driven Design

Her domain kendi package'ında bağımsız geliştirilir:

```
packages/domains/{domain}/
├── components/     # UI bileşenleri
├── hooks/          # React hooks
├── services/       # API servisleri
└── types/          # TypeScript tipleri
```

### Mevcut Domain'ler

- **Booking** - Rezervasyon işlemleri
- **Profile** - Kullanıcı profil yönetimi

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
```

## 🔒 Kod Kalitesi

### Pre-commit Hooks (Lefthook + lint-staged)

Her commit öncesi otomatik çalışır:

✅ Prettier formatı  
✅ ESLint kontrolü  
✅ TypeScript tip kontrolü

```bash
# Hook'ları manuel yükle
pnpm lefthook install

# Acil durumda atla (önerilmez)
git commit --no-verify
```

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

---

**Geliştirme Notları:**
- Material UI v7 bileşenleri `@pegasus/design-system` üzerinden kullanılır
- Yeni domain eklerken `packages/domains/` altında package oluşturun
- Tüm commit'ler otomatik lint/format kontrolünden geçer
