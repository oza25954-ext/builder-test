---
layout: default
title: Getting Started
---

# Hızlı Başlangıç

[← Ana Sayfa](./index.html)

## Kurulum

```bash
# Bağımlılıkları yükle
pnpm install

# Geliştirme sunucusunu başlat
pnpm dev
```

Uygulama: [http://localhost:3000](http://localhost:3000)

## 📝 Komutlar

### Geliştirme

```bash
pnpm dev              # Development server
pnpm build            # Production build
pnpm lint             # ESLint
pnpm check-types      # TypeScript kontrolü
pnpm format           # Prettier formatla
```

### Test

```bash
pnpm test             # Tüm testleri çalıştır
pnpm test:watch       # Testleri watch mode'da çalıştır
pnpm test:ui          # Vitest UI'ı aç
pnpm test:coverage    # Coverage raporu oluştur
```

### Storybook

```bash
pnpm storybook        # Storybook (http://localhost:6006)
```

### Belirli Paketlerde Çalıştırma

```bash
# Belirli bir pakette komut çalıştır
cd packages/design-system
pnpm test

# Belirli bir test dosyası çalıştır
pnpm test Button.test.tsx
```

## Proje Yapısı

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

## İlk Adımlar

1. **Bağımlılıkları yükleyin**: `pnpm install`
2. **Geliştirme sunucusunu başlatın**: `pnpm dev`
3. **Tarayıcıda açın**: http://localhost:3000
4. **Storybook'u inceleyin**: `pnpm storybook` → http://localhost:6006

## Sonraki Adımlar

- [Mimari Detayları](./architecture.html) - Proje mimarisini öğrenin
- [Development Guide](./development.html) - Geliştirme rehberi
- [Testing Guide](./testing.html) - Test yazma rehberi
- [Dependency Management](./dependencies.html) - Dependency yönetimi

---

[← Ana Sayfa](./index.html)
