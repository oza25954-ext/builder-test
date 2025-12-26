# Test Rehberi

Birim ve entegrasyon testleri için **Vitest** ve **React Testing Library** kullanıyoruz.

## 🧪 Test Komutları

```bash
pnpm test          # Tüm testleri çalıştır
pnpm test:watch    # İzleme modu
pnpm test:ui       # Etkileşimli Vitest arayüzü
pnpm test:coverage # Kapsam raporu oluştur
```

### Belirli Bir Paketi Test Etme

```bash
cd packages/design-system
pnpm test
```

## 📂 Test Yapısı

Testler, test ettikleri kodla aynı konumda bulunmalıdır:

- `Component.tsx`
- `Component.test.tsx`

## 🛠️ En İyi Pratikler

### 1. Kullanıcı Odaklı Sorgular

Uygulama detayları yerine erişilebilirlik ve kullanıcı davranışını yansıtan sorguları tercih edin.

- ✅ `screen.getByRole('button', { name: /gönder/i })`
- ❌ `container.querySelector('.submit-btn')`

### 2. Mocking

- **Next.js Router**: Çoğu bağlamda otomatik olarak mock'lanmıştır.
- **API Çağrıları**: RTK Query'nin test providerlarını veya domain seviyesindeki bağımlılıklar için `vi.mock` kullanın.
- **Design System**: Doğru tema desteği için `@pegasus/design-system/test-utils` paketindeki özel `render` wrapper'ını kullanın.

### 3. Kapsam (Coverage) Hedefleri

- **Minimum**: %70
- **Hedef**: %80+
- **Kritik Yollar**: %90+ (örn: Rezervasyon Akışı, Auth)

## 📋 Örnek Test

```typescript
import { render, screen } from '../../test-utils';
import { Button } from './Button';

describe('Button', () => {
  it('doğru etiketle render edilir', () => {
    render(<Button>Tıklayın</Button>);
    expect(screen.getByRole('button', { name: /tıklayın/i })).toBeInTheDocument();
  });
});
```

---

[← Ana Sayfa](./index.html)
