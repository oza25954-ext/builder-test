# Pegasus Web Next

Pegasus Airlines web uygulaması - Next.js ve Turborepo monorepo yapısında geliştirilmiştir.

## 🚀 Teknoloji Stack

- Next.js 16
- React 19
- Material-UI v7
- Turborepo
- pnpm 10.23.0
- TypeScript

## 📦 Proje Yapısı

```
pegasus-web-next/
├── apps/
│   └── web/          # Ana Next.js uygulaması
└── packages/
    ├── ui/           # UI component library
    ├── eslint-config/
    └── typescript-config/
```

## 🛠️ Kurulum

```bash
# Bağımlılıkları yükle
pnpm install

# Geliştirme sunucusunu başlat
pnpm dev
```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde çalışacaktır.

## 📝 Komutlar

```bash
pnpm dev          # Geliştirme modu
pnpm build        # Production build
pnpm lint         # Lint kontrolü
pnpm check-types  # TypeScript type check
```

## 🔄 CI/CD

GitHub Actions ile CI/CD pipeline yapılandırılmıştır.

- **CI**: Lint, type-check ve build
- **Deploy**: `main` branch'e push edildiğinde otomatik deploy

Detaylı bilgi için [.github/workflows/README.md](.github/workflows/README.md) dosyasına bakın.
