# @pegasus/design-system

Pegasus Web Next için design system paketi. Material UI v7 tabanlı UI bileşenleri, tema ve provider'ları içerir.

## ⚠️ Framework-Agnostic Paket

**ÖNEMLİ:** Bu paket framework-agnostic (framework bağımsız) olarak tasarlanmıştır.

### Dikkat Edilmesi Gerekenler

- ❌ **Framework-specific import'lar kullanmayın:**
  - `next/*` (next/link, next/navigation, vb.)
  - `@remix-run/*`
  - `@sveltejs/*`
  - `@mui/material-nextjs` (Next.js'e özel paketler)
  - Diğer framework-specific paketler

- ✅ **Sadece framework-agnostic paketler kullanın:**
  - `@mui/material` (core MUI component'leri)
  - `react`, `react-dom`
  - Generic utility paketler

### Neden Framework-Agnostic?

Bu paket farklı framework'lerde (Next.js, Remix, SvelteKit, vb.) kullanılabilmesi için tasarlanmıştır. Framework-specific kodlar uygulama katmanında (`apps/web`) kalmalıdır.

## İçerik

- **Components**: Button, TextField, Layout bileşenleri (PageContainer)
- **Theme**: Pegasus marka renkleri ve tipografi ayarları
- **Providers**: PegasusThemeProvider (MUI ThemeProvider wrapper)

## Kullanım

```typescript
import {
  Button,
  PageContainer,
  PegasusThemeProvider,
} from "@pegasus/design-system";
```

## Geliştirme

```bash
# TypeScript watch mode
pnpm dev

# Build
pnpm build

# Lint
pnpm lint

# Type check
pnpm check-types
```
