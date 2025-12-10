---
layout: default
title: Testing Guide
---

# Test Rehberi

[← Ana Sayfa](./index.html)

Proje **Vitest** ve **React Testing Library** kullanmaktadır. Test konfigürasyonu merkezi olarak `@pegasus/vitest-config` paketinde yönetilir.

## Test Komutları

```bash
# Tüm testleri çalıştır (tüm paketlerde)
pnpm test

# Watch mode (geliştirme için, değişiklikleri izler)
pnpm test:watch

# Vitest UI (interaktif test arayüzü, görsel test runner)
pnpm test:ui

# Coverage raporu (test kapsamı analizi)
pnpm test:coverage

# Belirli bir pakette test çalıştır
cd packages/design-system
pnpm test

# Belirli bir test dosyası çalıştır
pnpm test Button.test.tsx
```

## Test Konfigürasyonu

Her paket kendi `vitest.config.ts` dosyasına sahiptir ve `@pegasus/vitest-config` paketinden uygun konfigürasyonu extend eder:

- **Base Config**: Genel test ayarları (Happy DOM, setup files)
- **React Config**: React bileşenleri için (React plugin)
- **Next.js Config**: Next.js uygulamaları için (router, navigation, image mocks)

## Test Dosyaları

Test dosyaları `*.test.tsx`, `*.test.ts`, `*.spec.tsx` veya `*.spec.ts` formatında olmalıdır:

```
packages/design-system/src/components/button/Button.test.tsx
packages/domains/booking/src/ui/components/BookingCard.test.tsx
apps/web/components/layout/Header.test.tsx
packages/state/src/stores/authStore.test.ts
```

## Test Yazma

### Design System Bileşenleri

MUI Theme Provider gerektiğinden `test-utils` kullanın:

```tsx
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "../../test-utils"; // Theme provider ile
import { Button } from "./Button";

describe("Button", () => {
  it("renders button with text", () => {
    render(<Button>Click me</Button>);
    expect(
      screen.getByRole("button", { name: /click me/i })
    ).toBeInTheDocument();
  });

  it("handles click events", async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click me</Button>);

    const button = screen.getByRole("button", { name: /click me/i });
    await userEvent.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Domain/App Bileşenleri

RTK Query hooks veya Next.js router kullanıyorsa mock'lar otomatik yüklenir:

```tsx
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { BookingCard } from "./BookingCard";

// RTK Query hooks mock'lanabilir
vi.mock("@pegasus/domain-booking", () => ({
  useBooking: () => ({
    data: { id: "1", status: "confirmed" },
    isLoading: false,
  }),
}));

describe("BookingCard", () => {
  it("displays booking information", () => {
    render(<BookingCard bookingId="1" />);
    expect(screen.getByText(/confirmed/i)).toBeInTheDocument();
  });
});
```

### Store/State Testleri

Zustand veya Redux store'ları test ederken:

```tsx
import { describe, it, expect, beforeEach } from "vitest";
import { useAuthStore } from "./authStore";

describe("authStore", () => {
  beforeEach(() => {
    useAuthStore.getState().reset();
  });

  it("initializes with null user", () => {
    const user = useAuthStore.getState().user;
    expect(user).toBeNull();
  });

  it("sets user on login", () => {
    useAuthStore.getState().setUser({ id: "1", name: "John" });
    const user = useAuthStore.getState().user;
    expect(user?.name).toBe("John");
  });
});
```

## Test Utilities

### Design System Test Utils

MUI Theme Provider ile sarmalanmış render fonksiyonu:

```tsx
// packages/design-system/src/test-utils.tsx
import { render, screen } from "@pegasus/design-system/src/test-utils";
```

### React Testing Library Queries

Testing Library'nin önerdiği query sırasını kullanın:

1. **getByRole** - Erişilebilirlik için en iyi
2. **getByLabelText** - Form alanları için
3. **getByPlaceholderText** - Input placeholder'ları için
4. **getByText** - Metin içeriği için
5. **getByTestId** - Son çare (mümkünse kullanmayın)

```tsx
// ✅ DO: Accessibility-first queries
const button = screen.getByRole("button", { name: /submit/i });
const input = screen.getByLabelText(/email/i);
const heading = screen.getByRole("heading", { level: 1 });

// ❌ DON'T: Direct DOM access
const button = container.querySelector("button");
```

## Mock'lar ve Setup

### Otomatik Mock'lar

`@pegasus/vitest-config` paketi aşağıdaki mock'ları otomatik sağlar:

- **Next.js Router** (`next/router`) - App Router öncesi
- **Next.js Navigation** (`next/navigation`) - App Router
- **Next.js Image** (`next/image`) - Image component
- **window.matchMedia** - Media queries

### Manuel Mock'lar

Test dosyasında veya `__mocks__` klasöründe:

```tsx
// Component.test.tsx
import { vi } from "vitest";

vi.mock("@pegasus/domain-booking", () => ({
  useBooking: vi.fn(),
}));
```

## Best Practices

### 1. Test İsimlendirme

Açıklayıcı test isimleri kullanın:

```tsx
it("should display error message when API call fails", () => {});
```

### 2. Arrange-Act-Assert Pattern

Test yapısını net tutun:

```tsx
it("handles form submission", () => {
  // Arrange
  render(<Form />);
  const input = screen.getByLabelText(/email/i);

  // Act
  fireEvent.change(input, { target: { value: "test@example.com" } });
  fireEvent.click(screen.getByRole("button", { name: /submit/i }));

  // Assert
  expect(screen.getByText(/success/i)).toBeInTheDocument();
});
```

### 3. User-Centric Testing

Kullanıcı davranışını test edin:

```tsx
// ✅ DO: Kullanıcı ne görür/yapar?
expect(screen.getByRole("button", { name: /submit/i })).toBeEnabled();

// ❌ DON'T: Implementation detayları
expect(component.state.isLoading).toBe(false);
```

### 4. Async Operations

`waitFor` ve `findBy` kullanın:

```tsx
it("loads data asynchronously", async () => {
  render(<DataComponent />);
  const data = await screen.findByText(/loaded/i);
  expect(data).toBeInTheDocument();
});
```

### 5. Cleanup

Vitest otomatik cleanup yapar, manuel `cleanup()` gerekmez.

## Coverage

Coverage raporu oluşturmak için:

```bash
pnpm test:coverage
```

Coverage raporu `coverage/` klasöründe oluşturulur. CI/CD pipeline'ında otomatik olarak çalıştırılır.

### Coverage Hedefleri

- **Minimum**: %70
- **Hedef**: %80+
- **Critical paths**: %90+

## CI/CD Integration

Testler CI pipeline'ında otomatik çalıştırılır:

- Her push/PR'da tüm testler çalışır
- Test başarısız olursa pipeline durur
- Coverage raporu oluşturulur (opsiyonel)

## RTK Query Testing

RTK Query hook'larını test ederken:

```tsx
import { renderHook, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { store } from "@pegasus/data-access";
import { useGetProfileQuery } from "@pegasus/domain-profile";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <Provider store={store}>{children}</Provider>
);

it("fetches profile data", async () => {
  const { result } = renderHook(() => useGetProfileQuery(), { wrapper });

  await waitFor(() => {
    expect(result.current.isSuccess).toBe(true);
  });

  expect(result.current.data).toBeDefined();
});
```

## İlgili Dokümantasyon

- [Getting Started](./getting-started.html) - Kurulum
- [Development Guide](./development.html) - Geliştirme rehberi
- [Architecture](./architecture.html) - Mimari detayları

---

[← Ana Sayfa](./index.html)
