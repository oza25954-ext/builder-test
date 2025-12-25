---
layout: default
title: Development Guide
---

# Geliştirme Rehberi

[← Ana Sayfa](./index.html)

## 🔒 Kod Kalitesi

### Pre-commit Hooks (Husky + lint-staged)

Her commit öncesi **sadece değiştirdiğin dosyalar** için otomatik çalışır:

✅ Prettier formatı (auto-fix)  
✅ ESLint kontrolü (auto-fix)

```bash
# Hook'lar otomatik yüklenir (pnpm install ile)
# prepare script sayesinde husky otomatik kurulur

# Acil durumda atla (önerilmez):
git commit --no-verify
```

**Avantajlar:**

- ⚡ Hızlı: Sadece değiştirilen dosyalar kontrol edilir (lint-staged)
- 🔧 Otomatik düzeltme: Prettier ve ESLint sorunları düzeltir
- 📦 Industry standard: Husky + lint-staged yaygın kullanılan araçlar

### CI/CD Pipeline

Her push/PR'da GitHub Actions çalışır:

1. Format kontrolü
2. Lint
3. Type check
4. Build
5. Test

## 📚 Storybook

UI bileşenlerini görselleştirin ve test edin:

```bash
pnpm storybook
```

http://localhost:6006

Storybook ile:

- Bileşenleri izole olarak görüntüleyin
- Farklı state'leri test edin
- Dokümantasyon oluşturun
- Visual regression testleri yapın

## 🏗️ Yeni Domain Ekleme

Yeni bir domain eklemek için:

1. `packages/domains/` altında yeni klasör oluşturun
2. `package.json` dosyası oluşturun (diğer domain'leri örnek alın)
3. Domain yapısını oluşturun:
   ```
   packages/domains/{domain}/
   ├── src/
   │   ├── api/              # RTK Query endpoints
   │   ├── models/           # TypeScript types
   │   └── ui/               # UI components
   │       ├── components/
   │       ├── hooks/
   │       └── screens/
   └── package.json
   ```
4. `baseApi`'ye endpoint'leri inject edin
5. Next.js app'te route'ları oluşturun

Detaylı bilgi için: [Mimari Detayları](./architecture.html)

## 📝 Kod Yazma Standartları

### TypeScript

- Strict mode aktif
- Explicit return types (mümkün olduğunca)
- Interface kullanımı (type yerine)

### Component Yapısı

```typescript
import type { ComponentType, ReactNode } from 'react';
import { Box, Typography } from '@pegasus/design-system';

interface ComponentProps {
  children?: ReactNode;
  className?: string;
}

export const Component: ComponentType<ComponentProps> = ({
  children,
  className
}) => {
  return (
    <Box className={className}>
      <Typography>Component content</Typography>
      {children}
    </Box>
  );
};
```

### RTK Query Endpoint'leri

```typescript
export const domainApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getResource: builder.query<Resource[], void>({
      query: () => "/resource",
      providesTags: [{ type: CACHE_TAGS.RESOURCE_LIST, id: "LIST" }],
    }),
  }),
});
```

## 🔍 Debugging

### Development Tools

- **React DevTools**: React component tree'yi inceleyin
- **Redux DevTools**: RTK Query cache'ini görüntüleyin
- **Vitest UI**: Test sonuçlarını görsel olarak inceleyin

### Console Logging

Production'da console.log'lar otomatik olarak kaldırılır (Next.js compiler).

Development'ta:

```typescript
console.log("Debug info:", data);
```

## 📦 Paket Geliştirme

### Yeni Paket Oluşturma

1. `packages/` altında klasör oluşturun
2. `package.json` oluşturun
3. `tsconfig.json` oluşturun (base config'i extend edin)
4. `eslint.config.mjs` oluşturun
5. `vitest.config.ts` oluşturun (test için)

### Paket Bağımlılıkları

- **dependencies**: Runtime'da gerekli
- **devDependencies**: Sadece development/test için
- **peerDependencies**: Parent tarafından sağlanan (React, Next.js)

Detaylı bilgi için: [Dependency Management](./dependencies.html)

## 🚀 Performance

### Code Splitting

Domain component'lerini dynamic import ile yükleyin:

```typescript
const ProfileScreen = dynamic(
  () =>
    import("@pegasus/domain-profile").then((mod) => ({
      default: mod.ProfileScreen,
    })),
  { ssr: false },
);
```

### Bundle Optimization

Next.js otomatik olarak:

- Tree shaking yapar
- Dead code elimination yapar
- Package imports optimize eder

## 📚 İlgili Dokümantasyon

- [Getting Started](./getting-started.html) - Kurulum ve ilk adımlar
- [Testing Guide](./testing.html) - Test yazma rehberi
- [Architecture](./architecture.html) - Mimari detayları
- [Dependency Management](./dependencies.html) - Dependency yönetimi

---

[← Ana Sayfa](./index.html)
