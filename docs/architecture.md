# Mimari ve Domain-Driven Design

Pegasus Web Next, performans ve ölçeklenebilirlik için optimize edilmiş **Domain-Driven Design (DDD)** monorepo yapısını kullanır.

## 🏗️ Temel Prensipler

1.  **Domain İzolasyonu**: Özellikler, `packages/domains` altında domain bazlı gruplanır (örn: Booking, Profile).
2.  **State Yönetimi**:
    - **Server State**: API entegrasyonu, önbelleğe alma ve veri senkronizasyonu için **RTK Query** kullanılır.
    - **Client State**: Global UI durumları ve uygulama genelindeki yerel veriler için **Redux Toolkit (Slices)** tercih edilir.
3.  **Görsel Tutarlılık**: `@pegasus/design-system` (MUI v7) üzerinden birleşik bir tasarım dili sağlanır.

## 📂 Domain Yapısı

Her domain, katı bir iç katman ayrımına sahiptir:

```bash
packages/domains/{domain}/
├── core/
│   ├── models/         # TypeScript tip tanımları ve interfaceler
│   └── api/            # RTK Query endpoint tanımları
└── ui/
    ├── components/     # Domain'e özel UI bileşenleri
    ├── hooks/          # Domain iş mantığı (React Hooks)
    └── screens/        # Next.js sayfa seviyesi bileşenleri
```

## 🔌 State Yönetimi (RTK Query)

Tüm domainler, endpointlerini `@pegasus/services` tarafından sağlanan merkezi bir `baseApi`'ye enjekte eder.

```typescript
// Örnek: Injected Endpoint
export const profileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<Profile, void>({
      query: () => "/profile",
      providesTags: ["Profile"],
    }),
  }),
});
```

## 📦 Monorepo Bileşenleri

| Paket                    | Görev                                                                      |
| :----------------------- | :------------------------------------------------------------------------- |
| `apps/web`               | Ana Next.js giriş noktası. Rotaları ve düzen (layout) birleşimini yönetir. |
| `packages/design-system` | Çekirdek UI kütüphanesi, tema tokenları ve global stiller.                 |
| `packages/domains/*`     | İş mantığı ve özelliğe özel UI bileşenleri.                                |
| `packages/services`      | Paylaşılan altyapı: API istemcileri, RTK Query kurulumu, cache yönetimi.   |
| `packages/store`         | Redux Toolkit için kök providerlar ve global state yönetimi.               |

## 📐 Bağımlılık Kuralları

Karmaşıklığı önlemek ve monorepo yapısını korumak adına şu kurallar uygulanır:

| Paket Tipi                 | react/react-dom  | next             | typescript      |
| :------------------------- | :--------------- | :--------------- | :-------------- |
| **apps/web**               | dependencies     | dependencies     | devDependencies |
| **apps/storybook**         | dependencies     | devDependencies  | devDependencies |
| **packages/design-system** | peerDependencies | -                | devDependencies |
| **packages/domains/\* **   | peerDependencies | peerDependencies | devDependencies |
| **root**                   | -                | -                | devDependencies |

1.  **Domainler** sadece `design-system`, `services` ve kendi `core` yardımcılarına bağımlı olabilir.
2.  **Domainler** birbirlerine doğrudan bağımlı OLMAMALIDIR. İletişim, paylaşılan state veya `apps/web` katmanı üzerinden sağlanmalıdır.
3.  **Core** katmanları her zaman saf TypeScript (UI bağımsız) kalmalıdır.
4.  **Exact Versions**: Tüm bağımlılıklarda net versiyonlar kullanılır (örn: `19.2.1`, `^19.2.1` değil).

---

[← Ana Sayfa](./index.html)
