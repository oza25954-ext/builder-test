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
│   ├── web/          # Ana Next.js uygulaması
│   └── storybook/    # Storybook component showcase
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

## 📚 Storybook

Proje, UI component'lerini görselleştirmek ve test etmek için Storybook kullanmaktadır.

```bash
# Storybook dev server'ı başlat
pnpm storybook
```

Storybook [http://localhost:6006](http://localhost:6006) adresinde çalışacaktır.

Tüm story'ler `apps/storybook/src/stories/` dizininde bulunur ve Pegasus teması ile render edilir.

## 📝 Komutlar

```bash
pnpm dev              # Geliştirme modu
pnpm build            # Production build
pnpm lint             # Lint kontrolü
pnpm check-types      # TypeScript type check
pnpm storybook        # Storybook dev server (http://localhost:6006)
pnpm build-storybook  # Storybook production build
```

## 🔄 CI/CD

GitHub Actions ile CI/CD pipeline yapılandırılmıştır.

- **CI**: Lint, type-check ve build
- **Deploy**: `main` branch'e push edildiğinde otomatik deploy

Detaylı bilgi için [.github/workflows/README.md](.github/workflows/README.md) dosyasına bakın.

## 🤖 AI Assistant Support

This project includes AI-friendly documentation for better code assistance with Cursor, VS Code Copilot, and GitHub Copilot.

- **[AI Documentation](.ai/README.md)** - Complete AI assistant context
- **[MUI Reference](.ai/mui-reference.md)** - Material UI patterns and usage
- **[Project Context](.ai/project-context.md)** - Project structure and conventions

AI assistants can reference these files for better understanding of the codebase, MUI usage, and project patterns.
