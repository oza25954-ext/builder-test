# @pegasus/profile

Profile domain package - Kullanıcı profili ve ayarlar için component'ler, hook'lar ve servisler.

## 📦 İçerik

- **Components**: 
  - `ProfileCard` - Kullanıcı profil kartı component'i
  - `ProfileSettings` - Profil ayarları component'i
- **Hooks**: 
  - `useProfile` - Kullanıcı profil verilerini yöneten hook
  - `useProfileSettings` - Profil ayarlarını yöneten hook
- **Services**: `profileApi` - API servis fonksiyonları
- **Types**: `UserProfile`, `ProfileSettings` - TypeScript tip tanımlamaları

## 🚀 Kullanım

```typescript
import { ProfileCard, useProfile } from "@pegasus/profile";

export default function ProfilePage() {
  const { profile, loading } = useProfile();
  
  if (loading) return <div>Yükleniyor...</div>;
  if (!profile) return <div>Profil bulunamadı</div>;
  
  return <ProfileCard profile={profile} />;
}
```

## 📝 Yapı

```
packages/profile/
├── src/
│   ├── components/      # React component'leri
│   ├── hooks/           # Custom React hook'ları
│   ├── services/        # API servis fonksiyonları
│   ├── types/           # TypeScript tip tanımlamaları
│   └── index.ts         # Public API export'ları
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

