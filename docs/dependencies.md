---
layout: default
title: Dependency Management
---

# Dependency Yönetimi

[← Ana Sayfa](./index.html)

## Best Practices

Projede **industry-standard** dependency yapısı kullanılmaktadır.

### **dependencies** (Runtime gerekli)

Production'da çalışırken kullanılan paketler:

```json
// ✅ Final Applications (apps/*)
"dependencies": {
  "next": "^16.0.7",
  "react": "^19.2.1",
  "react-dom": "^19.2.1"
  "@pegasus/design-system": "workspace:*"
}

// ✅ Shared Libraries (packages/*)
"dependencies": {
  "@mui/material": "7.3.5",
  "@emotion/react": "11.14.0"
}
```

### **devDependencies** (Sadece development)

Build, test, lint için gerekli paketler:

```json
"devDependencies": {
  "typescript": "5.9.3",
  "@types/react": "19.2.7",
  "storybook": "10.1.0",
  "@pegasus/eslint-config": "workspace:*"
}
```

### **peerDependencies** (Parent sağlar)

Paylaşılan kütüphanelerde, tek instance olması gereken paketler:

```json
// ✅ Shared Libraries ONLY
"peerDependencies": {
  "react": "^19.2.1",         // Singleton gerekli (Hooks)
  "react-dom": "^19.2.1"
}
```

## Dependency Kuralları

| Package Type               | react/react-dom  | next             | typescript      |
| -------------------------- | ---------------- | ---------------- | --------------- |
| **apps/web**               | dependencies     | dependencies     | devDependencies |
| **apps/storybook**         | dependencies     | devDependencies  | devDependencies |
| **packages/design-system** | peerDependencies | -                | devDependencies |
| **packages/domains/\***    | peerDependencies | peerDependencies | devDependencies |
| **root**                   | -                | -                | devDependencies |

## Version Yönetimi

- **Exact versions** kullanılır (örn: `19.2.0`, `^19.2.0` değil)
- Tüm workspace'lerde aynı version garantisi için `pnpm-lock.yaml` kullanılır
- Ortak dev tools (TypeScript, @types/\*) root'ta tanımlanır

## Yeni Dependency Eklerken

### Production Dependency

```bash
# apps/web için
cd apps/web
pnpm add package-name

# packages/design-system için
cd packages/design-system
pnpm add package-name
```

### Development Dependency

```bash
# Root'ta (tüm workspace paylaşır)
pnpm add -D -w package-name

# Belirli pakette
cd packages/design-system
pnpm add -D package-name
```

### Shared Library'de Peer Dependency

```bash
# packages/design-system gibi shared library'de
# package.json'u manuel düzenle:
"peerDependencies": {
  "react": "^19.2.1",
  "react-dom": "^19.2.1"
}
```

## ⚠️ Önemli Notlar

1. **apps/** → **dependencies** (final application, react'i SAĞLAR)
2. **packages/** → **peerDependencies** (shared library, react'i BEKLER)
3. **React/Next** → Exact version kullan (Hooks tutarlılığı için)
4. **TypeScript** → Root'ta, tüm workspace paylaşır

## Workspace Dependencies

Monorepo içinde paketler arası bağımlılıklar:

```json
{
  "dependencies": {
    "@pegasus/design-system": "workspace:*",
    "@pegasus/data-access": "workspace:*",
    "@pegasus/domain-profile": "workspace:*"
  }
}
```

`workspace:*` kullanarak workspace içindeki paketleri referans edin.

## Dependency Çakışmaları

### Peer Dependency Uyarıları

Eğer peer dependency uyarısı alırsanız:

1. Root'ta doğru version'ın yüklü olduğundan emin olun
2. Paket'in `peerDependencies`'inde doğru version range olduğundan emin olun
3. `pnpm install` çalıştırın

### Version Çakışmaları

pnpm otomatik olarak version çakışmalarını çözer. Eğer sorun yaşarsanız:

```bash
# Lock file'ı temizle ve yeniden yükle
rm pnpm-lock.yaml
pnpm install
```

## Material UI v7

Material UI v7 bileşenleri `@pegasus/design-system` üzerinden kullanılır:

```typescript
// ✅ DO
import { Button, Card } from "@pegasus/design-system";

// ❌ DON'T
import { Button } from "@mui/material";
```

## İlgili Dokümantasyon

- [Getting Started](./getting-started.html) - Kurulum
- [Development Guide](./development.html) - Geliştirme rehberi
- [Architecture](./architecture.html) - Mimari detayları

---

[← Ana Sayfa](./index.html)
