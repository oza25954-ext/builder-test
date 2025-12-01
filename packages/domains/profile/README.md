# @pegasus/domain-profile

Profile domain package - Kullanıcı profili ve ayarlar için component'ler, hook'lar ve servisler.

## 📦 İçerik

### Core (Pure TypeScript, no React/MUI)

- **Models**: `UserProfile`, `ProfileSettings` - TypeScript tip tanımlamaları
- **Services**: `profileApi` - API servis fonksiyonları

### UI (React Components)

- **Screens**:
  - `ProfileScreen` - Ana profil ekranı
  - `ProfileSettingsScreen` - Profil ayarları ekranı
- **Components**:
  - `ProfileCard` - Kullanıcı profil kartı component'i
  - `ProfileForm` - Profil ayarları formu component'i
- **Hooks**:
  - `useProfile` - Kullanıcı profil verilerini yöneten hook
  - `useProfileSettings` - Profil ayarlarını yöneten hook

## 🚀 Kullanım

```typescript
// Core exports (models, services)
import { UserProfile, profileApi } from "@pegasus/domain-profile";

// UI exports (components, hooks, screens)
import { ProfileCard, ProfileScreen, useProfile } from "@pegasus/domain-profile";

export default function ProfilePage() {
  const { profile, loading } = useProfile();

  if (loading) return <div>Yükleniyor...</div>;
  if (!profile) return <div>Profil bulunamadı</div>;

  return <ProfileCard profile={profile} />;
}
```

## 📝 Yapı

```
packages/domains/profile/
├── src/
│   ├── core/
│   │   ├── models/          # UserProfile, ProfileSettings
│   │   ├── services/         # profileApi
│   │   ├── validation/       # profileSchema (gelecekte)
│   │   ├── value-objects/    # LoyaltyId vs. (gelecekte)
│   │   └── index.ts
│   ├── ui/
│   │   ├── screens/          # ProfileScreen, ProfileSettingsScreen
│   │   ├── components/       # ProfileCard, ProfileForm
│   │   ├── hooks/            # useProfile, useProfileSettings
│   │   └── index.ts
│   └── index.ts
└── package.json
```

## 🔧 Geliştirme

```bash
# Type checking
pnpm check-types

# Lint
pnpm lint

# Build
pnpm build
```
