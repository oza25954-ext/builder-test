# Hızlı Başlangıç

Pegasus Web Next projesine hoş geldiniz. Yerel geliştirme ortamınızı kurmak için aşağıdaki adımları izleyin.

## 🛠️ Ortam Kurulumu

Projemiz, ekip genelinde tutarlı paket yönetimi sağlamak için **Corepack** ile `pnpm` kullanır.

```bash
# 1. Node.js v22 veya üzerini kullanın
nvm use >22 version

# 2. Corepack'i aktifleştirin
corepack enable

# 3. pnpm sürümünü hazırlayın
corepack prepare pnpm@10.26.2 --activate

# 4. Bağımlılıkları yükleyin
pnpm install
```

## 🚀 Uygulamayı Çalıştırma

### Hibrit Mod (Önerilen)

Tüm ekosistemi (Legacy + Next.js + Gateway) üretim ortamına en yakın şekilde çalıştırır.

```bash
pnpm dev:gateway
```

- **Gateway**: http://localhost:4000
- **Next.js**: http://localhost:3001
- **Legacy**: http://localhost:3000

### İzole Mod

Sadece Next.js uygulamasına odaklanmak için.

```bash
pnpm dev:web
```

- **URL**: http://localhost:3000

### Storybook

UI bileşenlerini izole bir ortamda geliştirmek için.

```bash
pnpm dev:storybook
```

- **URL**: http://localhost:6006

## 📜 Temel Komutlar

| Kategori       | Komut                                          |
| :------------- | :--------------------------------------------- |
| **Geliştirme** | `pnpm dev`                                     |
| **Test**       | `pnpm test`, `pnpm test:watch`, `pnpm test:ui` |
| **Kalite**     | `pnpm lint`, `pnpm check-types`, `pnpm format` |
| **Build**      | `pnpm build`                                   |

## 📚 Sonraki Adımlar

- **[Mimari](./architecture.html)** - DDD ve Monorepo yapısı hakkında detaylar.
- **[Migration Stratejisi](./migration-strategy.html)** - Legacy ve Next.js arasındaki köprü.
- **[Geliştirme Rehberi](./development.html)** - Kod standartları ve Storybook rehberi.

---

[← Ana Sayfa](./index.html)
