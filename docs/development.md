# Geliştirme Rehberi

Bu rehber, Pegasus Web Next projesindeki kod standartlarını, iş akışlarını ve araçları kapsar.

## 🔒 Kod Kalitesi

### Git Hook'ları

Commit öncesi kaliteyi sağlamak için **Husky** ve **lint-staged** kullanıyoruz.

- **Pre-commit**: Değişen dosyalar üzerinde Prettier ve ESLint'i otomatik olarak çalıştırır.
- **Pre-push**: Tip kontrollerini ve kritik testleri çalıştırır.

### CI/CD Pipeline

Her Pull Request (PR), şu adımları içeren bir GitHub Action'ı tetikler:

1. Linting ve Format kontrolleri.
2. TypeScript Tip kontrolleri.
3. Production Build testi.
4. Birim ve Entegrasyon Testleri.

## 🎨 Storybook

UI bileşenlerini izole olarak geliştirin ve durumlarını dokümante edin.

```bash
pnpm dev:storybook
```

- **URL**: http://localhost:6006

## 🏗️ Yeni Domain Ekleme

1. `packages/domains/{isim}` altında bir klasör oluşturun.
2. `core` (modeller/api) ve `ui` (bileşenler/hooklar/ekranlar) katmanlarını tanımlayın.
3. Domain endpointlerini `baseApi`'ye enjekte edin.
4. Ekranlarınızı `apps/web` içerisinde birleştirin.

## 📝 Kod Yazma Standartları

### TypeScript

- **Strict Mode** her zaman aktiftir.
- Bileşen prop'ları için `type` yerine `interface` tercih edin.
- Dışa aktarılan fonksiyonlar için açık dönüş tipleri sağlayın.

### Bileşenler (Components)

Tüm UI öğeleri için paylaşılan `@pegasus/design-system` paketini kullanın.

```typescript
import { Box, Button } from '@pegasus/design-system';

export const MyComponent = () => (
  <Box>
    <Button>İşlem Yap</Button>
  </Box>
);
```

## 🚀 Performans Pratikleri

- **Server Components**: Veri çekme işlemleri için varsayılan olarak sunucu bileşenlerini kullanın.
- **Code Splitting**: Büyük domain bileşenleri için `next/dynamic` kullanın.
- **RTK Query**: Yerleşik önbelleğe alma ve iyimser güncellemeleri (optimistic updates) kullanın.

---

[← Ana Sayfa](./index.html)
