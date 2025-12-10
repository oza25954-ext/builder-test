# Pegasus Web Implementation Migration Plan

## Executive Summary

This document provides a detailed, actionable implementation plan for migrating the Pegasus Airlines web application from legacy React/Redux to Next.js 16 with domain-driven architecture. This plan serves as a practical guide for development teams executing the migration, with specific technical details, code examples, and step-by-step instructions.

**Current Status**: Infrastructure and core architecture are complete. Profile and Booking domains are partially implemented. Advanced features and comprehensive testing are pending.

---

## 1. Phase-by-Phase Migration Timeline

### Phase 1: Foundation Completion ✅ (COMPLETED)

**Duration**: 2 weeks  
**Status**: Complete  
**Key Deliverables**:

- ✅ Turborepo monorepo setup
- ✅ TypeScript configuration with strict mode
- ✅ ESLint, Prettier, and pre-commit hooks
- ✅ CI/CD pipeline with GitHub Actions
- ✅ Docker configurations for hybrid deployment
- ✅ Base RTK Query API with authentication
- ✅ Zustand state management setup
- ✅ Material-UI v7 design system foundation

### Phase 2: Domain Implementation - Profile & Booking ✅ (COMPLETED)

**Duration**: 2 weeks  
**Status**: Complete  
**Key Deliverables**:

- ✅ Profile domain package with API endpoints
- ✅ Booking domain package with API endpoints
- ✅ Basic UI components and screens
- ✅ Next.js App Router integration
- ✅ Optimistic updates implementation

### Phase 3: Advanced Features & Testing (CURRENT)

**Duration**: 2 weeks  
**Status**: In Progress  
**Key Deliverables**:

- [ ] Comprehensive testing strategy implementation
- [ ] Error boundaries and error handling
- [ ] Performance monitoring setup
- [ ] Analytics and tracking integration
- [ ] Bundle size optimization
- [ ] Server-side rendering optimizations

### Phase 4: Payment Domain Implementation

**Duration**: 2 weeks  
**Status**: Pending  
**Key Deliverables**:

- [ ] Payment domain package creation
- [ ] Payment gateway integration
- [ ] Secure payment flow implementation
- [ ] Transaction history and receipts
- [ ] Cross-domain integration with booking

### Phase 5: Search & Flight Discovery

**Duration**: 2 weeks  
**Status**: Pending  
**Key Deliverables**:

- [ ] Search domain package
- [ ] Flight search API integration
- [ ] Advanced filtering and sorting
- [ ] Search results optimization
- [ ] Real-time availability updates

### Phase 6: Production Deployment & Monitoring

**Duration**: 2 weeks  
**Status**: Pending  
**Key Deliverables**:

- [ ] Production environment setup
- [ ] Performance monitoring and alerting
- [ ] User acceptance testing
- [ ] Gradual rollout strategy
- [ ] Full production cutover

---

## 2. Technical Implementation Steps

### 2.1 Phase 3: Advanced Features Implementation

#### 2.1.1 Testing Strategy Setup

**Step 1: Install Testing Dependencies**

```bash
# Root level
pnpm add -D -w jest @jest/environment-jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event

# Individual packages
pnpm add -D --filter=@pegasus/web jest-environment-jsdom
pnpm add -D --filter=@pegasus/domain-profile @testing-library/react
pnpm add -D --filter=@pegasus/domain-booking @testing-library/react
```

**Step 2: Configure Jest for Monorepo**

Create `jest.config.js` at root:

```javascript
// jest.config.js
module.exports = {
  projects: [
    {
      displayName: "web",
      testMatch: ["<rootDir>/apps/web/**/*.test.{js,jsx,ts,tsx}"],
      setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
      testEnvironment: "jsdom",
    },
    {
      displayName: "domains",
      testMatch: ["<rootDir>/packages/domains/**/*.test.{js,jsx,ts,tsx}"],
      setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
      testEnvironment: "jsdom",
    },
    {
      displayName: "packages",
      testMatch: ["<rootDir>/packages/*/src/**/*.test.{js,jsx,ts,tsx}"],
      setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
      testEnvironment: "jsdom",
    },
  ],
};
```

Create `jest.setup.js`:

```javascript
// jest.setup.js
import "@testing-library/jest-dom";

// Mock Next.js router
jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "/",
      query: "",
      asPath: "",
      push: jest.fn(),
      pop: jest.fn(),
      reload: jest.fn(),
      back: jest.fn(),
      prefetch: jest.fn(),
      beforePopState: jest.fn(),
      events: {
        on: jest.fn(),
        off: jest.fn(),
        emit: jest.fn(),
      },
    };
  },
}));

// Mock Next.js navigation
jest.mock("next/navigation", () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      refresh: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      prefetch: jest.fn(),
    };
  },
  useSearchParams() {
    return new URLSearchParams();
  },
  usePathname() {
    return "/";
  },
}));
```

**Step 3: Update Turbo Configuration**

```json
// turbo.json - add test tasks
{
  "tasks": {
    "test": {
      "env": ["NODE_ENV"],
      "outputs": ["coverage/**"]
    },
    "test:watch": {
      "cache": false,
      "persistent": true
    },
    "test:coverage": {
      "env": ["NODE_ENV"],
      "outputs": ["coverage/**"]
    }
  }
}
```

**Step 4: Add Test Scripts to Package.json**

```json
// Root package.json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:ci": "jest --ci --coverage --watchAll=false"
  }
}
```

#### 2.1.2 Error Boundaries Implementation

**Step 1: Create Global Error Boundary**

```typescript
// apps/web/components/ErrorBoundary.tsx
import type { ComponentType, ReactNode } from 'react';
import { Component } from 'react';

import { Box, Typography, Button } from '@pegasus/design-system';

interface Props {
  children: ReactNode;
  fallback?: ComponentType<{ error: Error; reset: () => void }>;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('Error caught by boundary:', error, errorInfo);

    // Send to error tracking service
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'exception', {
        description: error.message,
        fatal: false,
      });
    }
  }

  render() {
    if (this.state.hasError) {
      const FallbackComponent = this.props.fallback || DefaultErrorFallback;
      return (
        <FallbackComponent
          error={this.state.error!}
          reset={() => this.setState({ hasError: false, error: null })}
        />
      );
    }

    return this.props.children;
  }
}

function DefaultErrorFallback({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight="100vh"
      p={3}
    >
      <Typography variant="h4" gutterBottom>
        Bir hata oluştu
      </Typography>
      <Typography variant="body1" color="text.secondary" align="center" mb={3}>
        Üzgünüz, beklenmedik bir hata oluştu. Lütfen sayfayı yenileyin veya daha sonra tekrar deneyin.
      </Typography>
      <Button variant="contained" onClick={reset} mb={2}>
        Sayfayı Yenile
      </Button>
      {process.env.NODE_ENV === 'development' && (
        <Box mt={2} p={2} bgcolor="grey.100" borderRadius={1}>
          <Typography variant="body2" component="pre" color="error">
            {error.stack}
          </Typography>
        </Box>
      )}
    </Box>
  );
}
```

**Step 2: Create Domain-Specific Error Boundaries**

```typescript
// packages/domains/profile/src/ui/components/ProfileErrorBoundary.tsx
import type { ComponentType, ReactNode } from 'react';
import { Component } from 'react';

import { Box, Typography, Button } from '@pegasus/design-system';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ProfileErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: any) {
    console.error('Profile error:', error, errorInfo);

    // Track profile-specific errors
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'profile_error', {
        error_message: error.message,
      });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box p={3} textAlign="center">
          <Typography variant="h6" gutterBottom>
            Profil yüklenirken hata oluştu
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={2}>
            Lütfen daha sonra tekrar deneyin.
          </Typography>
          <Button
            variant="outlined"
            onClick={() => window.location.reload()}
          >
            Sayfayı Yenile
          </Button>
        </Box>
      );
    }

    return this.props.children;
  }
}
```

**Step 3: Update App Layout**

```typescript
// apps/web/app/layout.tsx
import { ErrorBoundary } from '../components/ErrorBoundary';
import { Providers } from '../components/Providers';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>
        <ErrorBoundary>
          <Providers>{children}</Providers>
        </ErrorBoundary>
      </body>
    </html>
  );
}
```

#### 2.1.3 Performance Monitoring Setup

**Step 1: Install Web Vitals**

```bash
pnpm add web-vitals
```

**Step 2: Create Performance Monitor**

```typescript
// apps/web/lib/performance.ts
import { getCLS, getFID, getFCP, getLCP, getTTFB } from "web-vitals";

function sendToAnalytics(metric: any) {
  // Send to Google Analytics
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", metric.name, {
      event_category: "Web Vitals",
      event_label: metric.id,
      value: Math.round(
        metric.name === "CLS" ? metric.value * 1000 : metric.value,
      ),
      non_interaction: true,
    });
  }

  // Send to custom monitoring service
  if (typeof window !== "undefined" && process.env.NEXT_PUBLIC_MONITORING_URL) {
    fetch(process.env.NEXT_PUBLIC_MONITORING_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        metric: metric.name,
        value: metric.value,
        id: metric.id,
        url: window.location.href,
        timestamp: new Date().toISOString(),
      }),
    }).catch(console.error);
  }
}

export function reportWebVitals() {
  getCLS(sendToAnalytics);
  getFID(sendToAnalytics);
  getFCP(sendToAnalytics);
  getLCP(sendToAnalytics);
  getTTFB(sendToAnalytics);
}

// Custom performance tracking
export function trackCustomEvent(
  eventName: string,
  parameters?: Record<string, any>,
) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, parameters);
  }
}

export function trackPageView(path: string) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("config", process.env.NEXT_PUBLIC_GA_ID, {
      page_path: path,
    });
  }
}
```

**Step 3: Integrate with App**

```typescript
// apps/web/app/layout.tsx
import { reportWebVitals } from "../lib/performance";

// Add to body
useEffect(() => {
  reportWebVitals();
}, []);
```

#### 2.1.4 Bundle Optimization

**Step 1: Update Next.js Configuration**

```javascript
// apps/web/next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: [
      "@mui/material",
      "@mui/icons-material",
      "@emotion/react",
      "@emotion/styled",
    ],
    turbo: {
      rules: {
        "*.svg": {
          loaders: ["@svgr/webpack"],
          as: "*.js",
        },
      },
    },
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  images: {
    formats: ["image/webp", "image/avif"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
};

module.exports = nextConfig;
```

**Step 2: Implement Dynamic Imports**

```typescript
// apps/web/app/(domains)/profile/page.tsx
"use client";

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import { LoadingSpinner } from '@pegasus/design-system';

const ProfileScreen = dynamic(
  () => import('@pegasus/domain-profile').then(mod => ({ default: mod.ProfileScreen })),
  {
    loading: () => <LoadingSpinner />,
    ssr: false, // Client-side only for authenticated routes
  }
);

export default function ProfilePage() {
  return <ProfileScreen />;
}
```

### 2.2 Phase 4: Payment Domain Implementation

#### 2.2.1 Payment Domain Structure

**Step 1: Create Payment Domain Package**

```bash
mkdir -p packages/domains/payment/src/{api,models,ui/{components,hooks,screens}}
cd packages/domains/payment
```

**Step 2: Package Configuration**

```json
// packages/domains/payment/package.json
{
  "name": "@pegasus/domain-payment",
  "version": "0.1.0",
  "private": true,
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "scripts": {
    "lint": "eslint . --max-warnings 0",
    "check-types": "tsc --noEmit"
  },
  "dependencies": {
    "@pegasus/data-access": "workspace:*",
    "@pegasus/design-system": "workspace:*",
    "@reduxjs/toolkit": "^2.0.1"
  },
  "devDependencies": {
    "@pegasus/eslint-config": "workspace:*",
    "@pegasus/typescript-config": "workspace:*",
    "@types/react": "^19.2.7",
    "typescript": "5.9.3"
  },
  "peerDependencies": {
    "react": "^19.2.1",
    "react-dom": "^19.2.1"
  }
}
```

**Step 3: Payment Models**

```typescript
// packages/domains/payment/src/models/Payment.ts
export interface PaymentMethod {
  id: string;
  type: "credit_card" | "debit_card" | "bank_transfer" | "digital_wallet";
  lastFour?: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
  cardholderName?: string;
}

export interface PaymentRequest {
  bookingId: string;
  amount: number;
  currency: string;
  paymentMethodId: string;
  returnUrl?: string;
  cancelUrl?: string;
}

export interface PaymentResponse {
  id: string;
  status: "pending" | "processing" | "completed" | "failed" | "cancelled";
  amount: number;
  currency: string;
  paymentUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  bookingId: string;
  paymentId: string;
  amount: number;
  currency: string;
  status: "success" | "failed" | "refunded" | "partial_refund";
  paymentMethod: PaymentMethod;
  createdAt: string;
  description?: string;
}

export interface RefundRequest {
  transactionId: string;
  amount?: number; // If not provided, full refund
  reason?: string;
}

export interface RefundResponse {
  id: string;
  transactionId: string;
  amount: number;
  status: "pending" | "completed" | "failed";
  createdAt: string;
}
```

**Step 4: Payment API Implementation**

```typescript
// packages/domains/payment/src/api/paymentApi.ts
import { baseApi, CACHE_TAGS } from "@pegasus/data-access";
import type {
  PaymentMethod,
  PaymentRequest,
  PaymentResponse,
  Transaction,
  RefundRequest,
  RefundResponse,
} from "../models/Payment";

export const paymentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET /api/payment/methods
    getPaymentMethods: builder.query<PaymentMethod[], void>({
      query: () => "/payment/methods",
      providesTags: [{ type: CACHE_TAGS.PAYMENT_METHODS, id: "LIST" }],
    }),

    // POST /api/payment/methods
    addPaymentMethod: builder.mutation<PaymentMethod, Partial<PaymentMethod>>({
      query: (method) => ({
        url: "/payment/methods",
        method: "POST",
        body: method,
      }),
      invalidatesTags: [{ type: CACHE_TAGS.PAYMENT_METHODS, id: "LIST" }],
    }),

    // DELETE /api/payment/methods/:id
    removePaymentMethod: builder.mutation<void, string>({
      query: (id) => ({
        url: `/payment/methods/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: CACHE_TAGS.PAYMENT_METHODS, id: "LIST" }],
    }),

    // POST /api/payment/process
    processPayment: builder.mutation<PaymentResponse, PaymentRequest>({
      query: (payment) => ({
        url: "/payment/process",
        method: "POST",
        body: payment,
      }),
      invalidatesTags: [
        { type: CACHE_TAGS.TRANSACTIONS, id: "LIST" },
        { type: CACHE_TAGS.BOOKING, id: "CURRENT" },
      ],
    }),

    // GET /api/payment/transactions
    getTransactions: builder.query<Transaction[], void>({
      query: () => "/payment/transactions",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: CACHE_TAGS.TRANSACTIONS,
                id,
              })),
              { type: CACHE_TAGS.TRANSACTIONS, id: "LIST" },
            ]
          : [{ type: CACHE_TAGS.TRANSACTIONS, id: "LIST" }],
    }),

    // GET /api/payment/transactions/:id
    getTransactionById: builder.query<Transaction, string>({
      query: (id) => `/payment/transactions/${id}`,
      providesTags: (result, error, id) => [
        { type: CACHE_TAGS.TRANSACTIONS, id },
      ],
    }),

    // POST /api/payment/refund
    processRefund: builder.mutation<RefundResponse, RefundRequest>({
      query: (refund) => ({
        url: "/payment/refund",
        method: "POST",
        body: refund,
      }),
      invalidatesTags: (result, error, { transactionId }) => [
        { type: CACHE_TAGS.TRANSACTIONS, id: transactionId },
        { type: CACHE_TAGS.TRANSACTIONS, id: "LIST" },
        { type: CACHE_TAGS.BOOKING, id: "CURRENT" },
      ],
    }),
  }),
});

// Auto-generated hooks
export const {
  useGetPaymentMethodsQuery,
  useAddPaymentMethodMutation,
  useRemovePaymentMethodMutation,
  useProcessPaymentMutation,
  useGetTransactionsQuery,
  useGetTransactionByIdQuery,
  useProcessRefundMutation,
  useLazyGetPaymentMethodsQuery,
  useLazyGetTransactionsQuery,
} = paymentApi;
```

**Step 5: Payment Components**

```typescript
// packages/domains/payment/src/ui/components/PaymentForm.tsx
import type { ChangeEvent, FormEvent } from 'react';
import { useState } from 'react';

import {
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Card,
  CardContent,
  Divider,
} from '@pegasus/design-system';

import type { PaymentMethod, PaymentRequest } from '../../models/Payment';

interface PaymentFormProps {
  bookingId: string;
  amount: number;
  currency: string;
  onPaymentSuccess: (response: PaymentResponse) => void;
  onPaymentError: (error: string) => void;
}

export function PaymentForm({
  bookingId,
  amount,
  currency,
  onPaymentSuccess,
  onPaymentError,
}: PaymentFormProps) {
  const { data: paymentMethods = [], isLoading: loadingMethods } = useGetPaymentMethodsQuery();
  const [processPayment, { isLoading: isProcessing }] = useProcessPaymentMutation();
  const [selectedMethodId, setSelectedMethodId] = useState('');
  const [saveCard, setSaveCard] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!selectedMethodId) {
      onPaymentError('Lütfen bir ödeme yöntemi seçin');
      return;
    }

    try {
      const paymentRequest: PaymentRequest = {
        bookingId,
        amount,
        currency,
        paymentMethodId: selectedMethodId,
        returnUrl: `${window.location.origin}/payment/success`,
        cancelUrl: `${window.location.origin}/payment/cancelled`,
      };

      const response = await processPayment(paymentRequest).unwrap();
      onPaymentSuccess(response);
    } catch (error) {
      onPaymentError(error.message || 'Ödeme işlemi başarısız oldu');
    }
  };

  if (loadingMethods) {
    return <Typography>Ödeme yöntemleri yükleniyor...</Typography>;
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Ödeme Bilgileri
        </Typography>

        <Box mb={2}>
          <Typography variant="body1" color="text.secondary">
            Ödenecek Tutar: {amount} {currency.toUpperCase()}
          </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
          <FormControl fullWidth margin="normal" required>
            <InputLabel>Ödeme Yöntemi</InputLabel>
            <Select
              value={selectedMethodId}
              label="Ödeme Yöntemi"
              onChange={(e) => setSelectedMethodId(e.target.value)}
            >
              {paymentMethods.map((method) => (
                <MenuItem key={method.id} value={method.id}>
                  {method.type === 'credit_card' && 'Kredi Kartı'}
                  {method.type === 'debit_card' && 'Banka Kartı'}
                  {method.type === 'bank_transfer' && 'Havale/EFT'}
                  {method.type === 'digital_wallet' && 'Dijital Cüzdan'}
                  {method.lastFour && ` •••• ${method.lastFour}`}
                  {method.isDefault && ' (Varsayılan)'}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Box mt={3}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={isProcessing || !selectedMethodId}
            >
              {isProcessing ? 'İşleniyor...' : `${amount} ${currency.toUpperCase()} Öde`}
            </Button>
          </Box>
        </form>
      </CardContent>
    </Card>
  );
}
```

**Step 6: Payment Screen**

```typescript
// packages/domains/payment/src/ui/screens/PaymentScreen.tsx
import type { ComponentType, ReactNode } from 'react';
import { useState } from 'react';

import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Alert,
} from '@pegasus/design-system';

import { PaymentForm } from '../components/PaymentForm';
import type { PaymentResponse } from '../../models/Payment';

type PaymentScreenProps = {
  bookingId: string;
  amount: number;
  currency: string;
  LinkComponent?: ComponentType<{ href: string; children: ReactNode }>;
};

export function PaymentScreen({
  bookingId,
  amount,
  currency,
  LinkComponent,
}: PaymentScreenProps) {
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [paymentResponse, setPaymentResponse] = useState<PaymentResponse | null>(null);

  const handlePaymentSuccess = (response: PaymentResponse) => {
    setPaymentResponse(response);
    setPaymentStatus('success');

    // Redirect to payment URL if provided (for 3D Secure, etc.)
    if (response.paymentUrl) {
      window.location.href = response.paymentUrl;
    }
  };

  const handlePaymentError = (error: string) => {
    setErrorMessage(error);
    setPaymentStatus('error');
  };

  if (paymentStatus === 'success' && paymentResponse) {
    return (
      <Box maxWidth={600} mx="auto" p={3}>
        <Card>
          <CardContent>
            <Typography variant="h5" gutterBottom color="success.main">
              Ödeme Başarılı
            </Typography>
            <Typography variant="body1" paragraph>
              Ödemeniz başarıyla alınmıştır. İşlem numaranız: {paymentResponse.id}
            </Typography>
            <Box mt={3}>
              {LinkComponent ? (
                <LinkComponent href="/bookings">
                  <Button variant="contained" color="primary">
                    Rezervasyonlarım
                  </Button>
                </LinkComponent>
              ) : (
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => (window.location.href = '/bookings')}
                >
                  Rezervasyonlarım
                </Button>
              )}
            </Box>
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Box maxWidth={600} mx="auto" p={3}>
      <Typography variant="h4" gutterBottom>
        Ödeme
      </Typography>

      {paymentStatus === 'error' && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {errorMessage}
        </Alert>
      )}

      <PaymentForm
        bookingId={bookingId}
        amount={amount}
        currency={currency}
        onPaymentSuccess={handlePaymentSuccess}
        onPaymentError={handlePaymentError}
      />
    </Box>
  );
}
```

#### 2.2.2 Payment API Routes

**Step 1: Create Payment API Routes**

```typescript
// apps/web/app/api/payment/methods/route.ts
import { NextRequest, NextResponse } from "next/server";

// Mock data - replace with actual payment provider integration
const mockPaymentMethods = [
  {
    id: "pm_1",
    type: "credit_card" as const,
    lastFour: "4242",
    brand: "visa",
    expiryMonth: 12,
    expiryYear: 2025,
    isDefault: true,
    cardholderName: "John Doe",
  },
];

export async function GET() {
  return NextResponse.json(mockPaymentMethods);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  // Mock adding payment method
  const newMethod = {
    id: `pm_${Date.now()}`,
    ...body,
    isDefault: false,
  };

  return NextResponse.json(newMethod, { status: 201 });
}
```

```typescript
// apps/web/app/api/payment/process/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();

  // Mock payment processing
  const paymentResponse = {
    id: `pay_${Date.now()}`,
    status: "completed",
    amount: body.amount,
    currency: body.currency,
    createdAt: new Date().toISOString(),
  };

  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return NextResponse.json(paymentResponse);
}
```

### 2.3 Phase 5: Search & Flight Discovery

#### 2.3.1 Search Domain Implementation

**Step 1: Create Search Domain Package**

```bash
mkdir -p packages/domains/search/src/{api,models,ui/{components,hooks,screens}}
```

**Step 2: Search Models**

```typescript
// packages/domains/search/src/models/Search.ts
export interface SearchRequest {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  passengers: {
    adults: number;
    children: number;
    infants: number;
  };
  cabinClass: "economy" | "business" | "first";
  tripType: "oneway" | "roundtrip" | "multicity";
  flexibleDates?: boolean;
  directFlightsOnly?: boolean;
}

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  timezone: string;
}

export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  origin: Airport;
  destination: Airport;
  departureTime: string;
  arrivalTime: string;
  duration: number; // minutes
  aircraft: string;
  cabinClass: string;
  price: {
    economy: number;
    business: number;
    first: number;
  };
  availableSeats: {
    economy: number;
    business: number;
    first: number;
  };
  stops: number;
  layovers?: Layover[];
}

export interface Layover {
  airport: Airport;
  duration: number; // minutes
}

export interface SearchResult {
  flights: Flight[];
  totalCount: number;
  searchId: string;
  timestamp: string;
}

export interface SearchFilters {
  priceRange: [number, number];
  airlines: string[];
  cabinClasses: string[];
  maxStops: number;
  maxDuration: number; // minutes
  departureTimeRange: {
    start: string;
    end: string;
  };
  arrivalTimeRange: {
    start: string;
    end: string;
  };
}
```

**Step 3: Search API Implementation**

```typescript
// packages/domains/search/src/api/searchApi.ts
import { baseApi, CACHE_TAGS } from "@pegasus/data-access";
import type {
  SearchRequest,
  SearchResult,
  SearchFilters,
  Flight,
} from "../models/Search";

export const searchApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // POST /api/search/flights
    searchFlights: builder.mutation<SearchResult, SearchRequest>({
      query: (searchRequest) => ({
        url: "/search/flights",
        method: "POST",
        body: searchRequest,
      }),
      invalidatesTags: [{ type: CACHE_TAGS.SEARCH_RESULTS, id: "LATEST" }],
    }),

    // GET /api/search/flights/:searchId
    getSearchResults: builder.query<SearchResult, string>({
      query: (searchId) => `/search/flights/${searchId}`,
      providesTags: (result, error, searchId) => [
        { type: CACHE_TAGS.SEARCH_RESULTS, id: searchId },
      ],
    }),

    // GET /api/search/airports
    getAirports: builder.query<Airport[], string>({
      query: (query) => `/search/airports?q=${encodeURIComponent(query)}`,
      providesTags: [{ type: CACHE_TAGS.AIRPORTS, id: "LIST" }],
    }),

    // GET /api/search/popular-routes
    getPopularRoutes: builder.query<
      Array<{ origin: Airport; destination: Airport }>,
      void
    >({
      query: () => "/search/popular-routes",
      providesTags: [{ type: CACHE_TAGS.POPULAR_ROUTES, id: "LIST" }],
    }),

    // POST /api/search/filters
    applyFilters: builder.mutation<
      Flight[],
      { searchId: string; filters: SearchFilters }
    >({
      query: ({ searchId, filters }) => ({
        url: `/search/flights/${searchId}/filter`,
        method: "POST",
        body: filters,
      }),
    }),
  }),
});

// Auto-generated hooks
export const {
  useSearchFlightsMutation,
  useGetSearchResultsQuery,
  useGetAirportsQuery,
  useGetPopularRoutesQuery,
  useApplyFiltersMutation,
  useLazyGetAirportsQuery,
} = searchApi;
```

---

## 3. Code Migration Strategies

### 3.1 Legacy Redux to RTK Query Migration

#### Before: Legacy Redux Implementation

```javascript
// Legacy Redux Actions
export const fetchProfileRequest = () => ({
  type: "FETCH_PROFILE_REQUEST",
});

export const fetchProfileSuccess = (profile) => ({
  type: "FETCH_PROFILE_SUCCESS",
  payload: profile,
});

export const fetchProfileFailure = (error) => ({
  type: "FETCH_PROFILE_FAILURE",
  payload: error,
});

// Legacy Redux Reducer
const profileReducer = (state = initialState, action) => {
  switch (action.type) {
    case "FETCH_PROFILE_REQUEST":
      return { ...state, loading: true, error: null };
    case "FETCH_PROFILE_SUCCESS":
      return { ...state, loading: false, profile: action.payload };
    case "FETCH_PROFILE_FAILURE":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

// Legacy Redux Component
import { connect } from "react-redux";
import { fetchProfileRequest } from "../actions/profileActions";

class ProfileContainer extends React.Component {
  componentDidMount() {
    this.props.fetchProfileRequest();
  }

  render() {
    const { profile, loading, error } = this.props;

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    if (!profile) return <div>No profile found</div>;

    return <ProfileCard profile={profile} />;
  }
}

const mapStateToProps = (state) => ({
  profile: state.profile.profile,
  loading: state.profile.loading,
  error: state.profile.error,
});

const mapDispatchToProps = {
  fetchProfileRequest,
};

export default connect(mapStateToProps, mapDispatchToProps)(ProfileContainer);
```

#### After: RTK Query Implementation

```typescript
// New RTK Query API (already implemented in profileApi.ts)
export const { useGetProfileQuery } = profileApi;

// New React Hook Component
import { useGetProfileQuery } from '@pegasus/domain-profile';

export function ProfileScreen() {
  const { data: profile, isLoading, error } = useGetProfileQuery();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!profile) return <div>No profile found</div>;

  return <ProfileCard profile={profile} />;
}
```

### 3.2 Material-UI v4 to v7 Migration

#### Before: Legacy MUI Implementation

```javascript
// Legacy MUI v4/v5
import { makeStyles } from "@material-ui/core/styles";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Container,
} from "@material-ui/core";

const useStyles = makeStyles((theme) => ({
  card: {
    marginBottom: theme.spacing(2),
    padding: theme.spacing(2),
  },
  title: {
    color: theme.palette.primary.main,
    fontWeight: "bold",
  },
}));

function ProfileCard({ profile }) {
  const classes = useStyles();

  return (
    <Container>
      <Card className={classes.card}>
        <CardContent>
          <Typography variant="h5" className={classes.title}>
            {profile.name}
          </Typography>
          <Typography variant="body1">{profile.email}</Typography>
          <Button variant="contained" color="primary">
            Edit Profile
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
}
```

#### After: Modern MUI v7 Implementation

```typescript
// New MUI v7 with styled components
import { styled } from '@mui/material/styles';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Container as MuiContainer,
} from '@pegasus/design-system';

const StyledCard = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  padding: theme.spacing(2),
}));

const Title = styled(Typography)(({ theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: 'bold',
}));

interface ProfileCardProps {
  profile: {
    name: string;
    email: string;
  };
}

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <MuiContainer>
      <StyledCard>
        <CardContent>
          <Title variant="h5">
            {profile.name}
          </Title>
          <Typography variant="body1">
            {profile.email}
          </Typography>
          <Button variant="contained" color="primary">
            Profili Düzenle
          </Button>
        </CardContent>
      </StyledCard>
    </MuiContainer>
  );
}
```

### 3.3 JavaScript to TypeScript Migration

#### Before: Legacy JavaScript Implementation

```javascript
// Legacy JavaScript component
function BookingCard({ booking }) {
  const [showDetails, setShowDetails] = useState(false);

  const handleCancel = async () => {
    try {
      await cancelBooking(booking.id);
      alert("Booking cancelled successfully");
    } catch (error) {
      alert("Failed to cancel booking");
    }
  };

  return (
    <div className="booking-card">
      <h3>{booking.flightNumber}</h3>
      <p>
        {booking.origin} - {booking.destination}
      </p>
      <p>{booking.date}</p>
      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide" : "Show"} Details
      </button>
      {showDetails && (
        <div className="booking-details">
          <p>Passenger: {booking.passengerName}</p>
          <p>Status: {booking.status}</p>
          <button onClick={handleCancel}>Cancel Booking</button>
        </div>
      )}
    </div>
  );
}
```

#### After: TypeScript Implementation

```typescript
// New TypeScript component
import type { MouseEvent } from 'react';
import { useState } from 'react';

import { Card, CardContent, Typography, Button, Box } from '@pegasus/design-system';

import { useCancelBookingMutation } from '../hooks/useBooking';

interface Booking {
  id: string;
  flightNumber: string;
  origin: string;
  destination: string;
  date: string;
  passengerName: string;
  status: 'confirmed' | 'cancelled' | 'pending';
}

interface BookingCardProps {
  booking: Booking;
}

export function BookingCard({ booking }: BookingCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [cancelBooking, { isLoading }] = useCancelBookingMutation();

  const handleCancel = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    try {
      await cancelBooking(booking.id).unwrap();
      // Success handled by optimistic update
    } catch (error) {
      console.error('Failed to cancel booking:', error);
      // Error handled by RTK Query error state
    }
  };

  const toggleDetails = () => {
    setShowDetails(prev => !prev);
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6">
          {booking.flightNumber}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {booking.origin} - {booking.destination}
        </Typography>
        <Typography variant="body2">
          {booking.date}
        </Typography>

        <Box mt={2}>
          <Button
            variant="outlined"
            size="small"
            onClick={toggleDetails}
          >
            {showDetails ? 'Detayları Gizle' : 'Detayları Göster'}
          </Button>
        </Box>

        {showDetails && (
          <Box mt={2} p={2} bgcolor="grey.50" borderRadius={1}>
            <Typography variant="body2">
              Yolcu: {booking.passengerName}
            </Typography>
            <Typography variant="body2">
              Durum: {booking.status === 'confirmed' ? 'Onaylı' :
                     booking.status === 'cancelled' ? 'İptal Edildi' : 'Beklemede'}
            </Typography>
            {booking.status === 'confirmed' && (
              <Box mt={2}>
                <Button
                  variant="contained"
                  color="error"
                  size="small"
                  onClick={handleCancel}
                  disabled={isLoading}
                >
                  {isLoading ? 'İptal Ediliyor...' : 'Rezervasyonu İptal Et'}
                </Button>
              </Box>
            )}
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
```

---

## 4. Data Migration Approach

### 4.1 User Data Migration Strategy

#### 4.1.1 Authentication Data Migration

**Step 1: Create Migration Script**

```typescript
// scripts/migrate-auth-data.ts
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function migrateAuthData() {
  console.log("Starting authentication data migration...");

  try {
    // Get legacy users
    const legacyUsers = await prisma.$queryRaw`
      SELECT id, email, password_hash, created_at, updated_at 
      FROM legacy_users 
      WHERE migrated = false
      LIMIT 1000
    `;

    for (const user of legacyUsers) {
      // Create new user record with enhanced security
      await prisma.user.create({
        data: {
          id: user.id,
          email: user.email,
          passwordHash: user.password_hash, // Already hashed
          createdAt: new Date(user.created_at),
          updatedAt: new Date(user.updated_at),
          emailVerified: null, // Will require re-verification
          migrationData: {
            legacyId: user.id,
            migratedAt: new Date(),
          },
        },
      });

      // Mark as migrated
      await prisma.$executeRaw`
        UPDATE legacy_users 
        SET migrated = true, migrated_at = NOW() 
        WHERE id = ${user.id}
      `;
    }

    console.log(`Migrated ${legacyUsers.length} users`);
  } catch (error) {
    console.error("Migration failed:", error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run migration
migrateAuthData()
  .then(() => console.log("Migration completed successfully"))
  .catch(console.error);
```

**Step 2: Create Data Validation Script**

```typescript
// scripts/validate-migration.ts
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function validateMigration() {
  console.log("Validating migration data...");

  try {
    // Check user counts
    const legacyCount = await prisma.legacyUser.count();
    const newCount = await prisma.user.count();
    const migratedCount = await prisma.legacyUser.count({
      where: { migrated: true },
    });

    console.log(`Legacy users: ${legacyCount}`);
    console.log(`New users: ${newCount}`);
    console.log(`Migrated users: ${migratedCount}`);

    // Validate data integrity
    const sampleUsers = await prisma.user.findMany({
      take: 10,
      include: {
        migrationData: true,
      },
    });

    for (const user of sampleUsers) {
      if (!user.email || !user.passwordHash) {
        console.error(`Invalid user data for ID: ${user.id}`);
      }
    }

    console.log("Migration validation completed");
  } catch (error) {
    console.error("Validation failed:", error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

validateMigration();
```

### 4.2 Ongoing Operations Strategy

#### 4.2.1 Dual-Write Pattern for Migration Period

```typescript
// packages/data-access/src/api/dualWriteAdapter.ts
import { baseApi } from "./baseApi";

/**
 * Dual Write Adapter
 *
 * During migration period, writes go to both legacy and new systems
 * Reads come from new system primarily, with fallback to legacy
 */

export const dualWriteApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Profile update with dual write
    updateProfileDual: builder.mutation<any, any>({
      query: (profileData) => ({
        url: "/api/profile/dual-write",
        method: "PUT",
        body: profileData,
      }),
      async onQueryStarted(profileData, { dispatch, queryFulfilled }) {
        // Optimistic update for new system
        const patchResult = dispatch(
          profileApi.util.updateQueryData("getProfile", undefined, (draft) => {
            Object.assign(draft, profileData);
          }),
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),
  }),
});

export const { useUpdateProfileDualMutation } = dualWriteApi;
```

```typescript
// apps/web/app/api/profile/dual-write/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function PUT(request: NextRequest) {
  const profileData = await request.json();

  try {
    // Write to new system
    const newSystemResponse = await fetch(
      `${process.env.LEGACY_API_URL}/profile`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: request.headers.get("Authorization") || "",
        },
        body: JSON.stringify(profileData),
      },
    );

    if (!newSystemResponse.ok) {
      throw new Error("New system update failed");
    }

    // Write to legacy system (during migration period)
    if (process.env.MIGRATION_MODE === "dual_write") {
      try {
        await fetch(`${process.env.LEGACY_API_URL}/api/profile`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: request.headers.get("Authorization") || "",
          },
          body: JSON.stringify(profileData),
        });
      } catch (legacyError) {
        console.warn("Legacy system write failed:", legacyError);
        // Don't fail the request if legacy write fails
      }
    }

    return NextResponse.json(await newSystemResponse.json());
  } catch (error) {
    return NextResponse.json(
      { error: "Profile update failed" },
      { status: 500 },
    );
  }
}
```

---

## 5. Testing Strategy

### 5.1 Unit Testing Implementation

#### 5.1.1 Component Testing

```typescript
// packages/domains/profile/src/ui/components/__tests__/ProfileCard.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { ProfileCard } from '../ProfileCard';

describe('ProfileCard', () => {
  const mockProfile = {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1234567890',
    dateOfBirth: '1990-01-01',
  };

  it('renders profile information correctly', () => {
    render(<ProfileCard profile={mockProfile} />);

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john.doe@example.com')).toBeInTheDocument();
    expect(screen.getByText('+1234567890')).toBeInTheDocument();
  });

  it('handles edit button click', () => {
    const onEdit = jest.fn();
    render(<ProfileCard profile={mockProfile} onEdit={onEdit} />);

    const editButton = screen.getByText('Profili Düzenle');
    fireEvent.click(editButton);

    expect(onEdit).toHaveBeenCalledWith(mockProfile);
  });

  it('displays loading state correctly', () => {
    render(<ProfileCard profile={mockProfile} loading />);

    expect(screen.getByText('Yükleniyor...')).toBeInTheDocument();
  });

  it('displays error state correctly', () => {
    render(<ProfileCard profile={mockProfile} error="Failed to load profile" />);

    expect(screen.getByText('Failed to load profile')).toBeInTheDocument();
  });
});
```

#### 5.1.2 Hook Testing

```typescript
// packages/domains/profile/src/ui/hooks/__tests__/useProfile.test.tsx
import { renderHook } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '@pegasus/data-access';
import { useProfile } from '../useProfile';

// Mock the API
jest.mock('@pegasus/domain-profile', () => ({
  profileApi: {
    useGetProfileQuery: jest.fn(),
  },
}));

describe('useProfile', () => {
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <Provider store={store}>{children}</Provider>
  );

  it('returns profile data when successful', () => {
    const mockProfile = {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
    };

    const { useGetProfileQuery } = require('@pegasus/domain-profile');
    useGetProfileQuery.mockReturnValue({
      data: mockProfile,
      isLoading: false,
      error: null,
    });

    const { result } = renderHook(() => useProfile(), { wrapper });

    expect(result.current.profile).toEqual(mockProfile);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBe(null);
  });

  it('handles loading state', () => {
    const { useGetProfileQuery } = require('@pegasus/domain-profile');
    useGetProfileQuery.mockReturnValue({
      data: null,
      isLoading: true,
      error: null,
    });

    const { result } = renderHook(() => useProfile(), { wrapper });

    expect(result.current.loading).toBe(true);
    expect(result.current.profile).toBe(null);
  });

  it('handles error state', () => {
    const mockError = new Error('Failed to fetch profile');

    const { useGetProfileQuery } = require('@pegasus/domain-profile');
    useGetProfileQuery.mockReturnValue({
      data: null,
      isLoading: false,
      error: mockError,
    });

    const { result } = renderHook(() => useProfile(), { wrapper });

    expect(result.current.error).toBe('Failed to fetch profile');
  });
});
```

### 5.2 Integration Testing

#### 5.2.1 API Integration Testing

```typescript
// apps/web/app/api/__tests__/profile.test.ts
import { createMocks } from "node-mocks-http";
import { GET, PUT } from "../profile/route";

describe("/api/profile", () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
  });

  describe("GET /api/profile", () => {
    it("returns profile data for authenticated user", async () => {
      const { req } = createMocks({
        method: "GET",
        headers: {
          authorization: "Bearer valid-token",
        },
      });

      // Mock authentication
      jest.spyOn(require("@/lib/auth"), "getUserFromToken").mockResolvedValue({
        id: "1",
        email: "test@example.com",
      });

      // Mock database query
      jest
        .spyOn(require("@/lib/database"), "getUserProfile")
        .mockResolvedValue({
          id: "1",
          name: "Test User",
          email: "test@example.com",
        });

      const response = await GET(req);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data).toEqual({
        id: "1",
        name: "Test User",
        email: "test@example.com",
      });
    });

    it("returns 401 for unauthenticated request", async () => {
      const { req } = createMocks({
        method: "GET",
      });

      const response = await GET(req);

      expect(response.status).toBe(401);
    });
  });

  describe("PUT /api/profile", () => {
    it("updates profile data", async () => {
      const updateData = {
        name: "Updated Name",
        phone: "+1234567890",
      };

      const { req } = createMocks({
        method: "PUT",
        body: updateData,
        headers: {
          authorization: "Bearer valid-token",
        },
      });

      // Mock authentication and database update
      jest.spyOn(require("@/lib/auth"), "getUserFromToken").mockResolvedValue({
        id: "1",
        email: "test@example.com",
      });

      jest
        .spyOn(require("@/lib/database"), "updateUserProfile")
        .mockResolvedValue({
          id: "1",
          name: "Updated Name",
          email: "test@example.com",
          phone: "+1234567890",
        });

      const response = await PUT(req);
      const data = await response.json();

      expect(response.status).toBe(200);
      expect(data.name).toBe("Updated Name");
      expect(data.phone).toBe("+1234567890");
    });
  });
});
```

### 5.3 End-to-End Testing

#### 5.3.1 Playwright E2E Tests

```typescript
// e2e/profile.spec.ts
import { test, expect } from "@playwright/test";

test.describe("Profile Management", () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto("/login");
    await page.fill('[data-testid="email"]', "test@example.com");
    await page.fill('[data-testid="password"]', "password123");
    await page.click('[data-testid="login-button"]');
    await page.waitForURL("/dashboard");
  });

  test("should display user profile", async ({ page }) => {
    await page.goto("/profile");

    await expect(page.locator("h1")).toContainText("Profilim");
    await expect(page.locator('[data-testid="profile-name"]')).toBeVisible();
    await expect(page.locator('[data-testid="profile-email"]')).toBeVisible();
  });

  test("should update profile information", async ({ page }) => {
    await page.goto("/profile");

    // Click edit button
    await page.click('[data-testid="edit-profile-button"]');

    // Update name
    await page.fill('[data-testid="name-input"]', "Updated Name");

    // Save changes
    await page.click('[data-testid="save-profile-button"]');

    // Verify success message
    await expect(page.locator('[data-testid="success-message"]')).toContainText(
      "Profil başarıyla güncellendi",
    );

    // Verify updated name is displayed
    await expect(page.locator('[data-testid="profile-name"]')).toContainText(
      "Updated Name",
    );
  });

  test("should handle profile update errors", async ({ page }) => {
    // Mock API error
    await page.route("/api/profile", (route) => {
      route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ error: "Server error" }),
      });
    });

    await page.goto("/profile");
    await page.click('[data-testid="edit-profile-button"]');
    await page.click('[data-testid="save-profile-button"]');

    await expect(page.locator('[data-testid="error-message"]')).toContainText(
      "Profil güncellenemedi",
    );
  });
});
```

---

## 6. Rollback Plan and Risk Mitigation

### 6.1 Rollback Strategy

#### 6.1.1 Hybrid Deployment Rollback

```nginx
# docker/hybrid/nginx-rollback.conf
upstream legacy {
    server legacy:3000;
}

upstream next {
    server next:4000;
}

# Rollback configuration - route specific domains back to legacy
server {
    listen 80;
    server_name pegasus-airlines.com;

    # Route payment domain back to legacy immediately if issues detected
    location /payment {
        proxy_pass http://legacy;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Route search domain back to legacy if issues detected
    location /search {
        proxy_pass http://legacy;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Keep profile and booking on Next.js (working fine)
    location /profile {
        proxy_pass http://next;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /booking {
        proxy_pass http://next;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Default to legacy for safety
    location / {
        proxy_pass http://legacy;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

#### 6.1.2 Automated Rollback Script

```bash
#!/bin/bash
# scripts/rollback.sh

set -e

ROLLBACK_TYPE=${1:-"partial"} # partial, full, domain-specific
DOMAIN=${2:-""} # payment, search, etc.

echo "🔄 Starting rollback: $ROLLBACK_TYPE"

if [ "$ROLLBACK_TYPE" = "full" ]; then
    echo "🔄 Full rollback - switching all traffic to legacy"
    docker-compose -f docker/hybrid/docker-compose.yml down
    docker-compose -f docker/legacy/docker-compose.yml up -d

elif [ "$ROLLBACK_TYPE" = "partial" ]; then
    echo "🔄 Partial rollback - updating nginx configuration"

    # Update nginx config for specific domain rollback
    if [ ! -z "$DOMAIN" ]; then
        echo "🔄 Rolling back domain: $DOMAIN"
        envsubst '$DOMAIN' < docker/hybrid/nginx-domain-rollback.conf.template > docker/hybrid/nginx.conf
    else
        echo "🔄 Rolling back to safe configuration"
        cp docker/hybrid/nginx-rollback.conf docker/hybrid/nginx.conf
    fi

    # Reload nginx
    docker-compose -f docker/hybrid/docker-compose.yml exec nginx nginx -s reload

elif [ "$ROLLBACK_TYPE" = "domain-specific" ]; then
    if [ -z "$DOMAIN" ]; then
        echo "❌ Domain name required for domain-specific rollback"
        exit 1
    fi

    echo "🔄 Rolling back domain: $DOMAIN"
    # Create domain-specific rollback config
    cat > docker/hybrid/nginx-domain-rollback.conf << EOF
    # Rollback $DOMAIN domain to legacy
    location /$DOMAIN {
        proxy_pass http://legacy;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
EOF

    docker-compose -f docker/hybrid/docker-compose.yml exec nginx nginx -s reload
fi

echo "✅ Rollback completed successfully"

# Health check
echo "🔍 Performing health check..."
sleep 10

if curl -f http://localhost/health; then
    echo "✅ Health check passed"
else
    echo "❌ Health check failed - manual intervention required"
    exit 1
fi
```

### 6.2 Risk Mitigation Strategies

#### 6.2.1 Database Migration Safety

```typescript
// scripts/safe-migration.ts
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

class SafeMigration {
  private backupData: any = {};

  async createBackup(tableName: string) {
    console.log(`Creating backup for ${tableName}...`);

    const data = await prisma.$queryRawUnsafe(`SELECT * FROM ${tableName}`);
    this.backupData[tableName] = data;

    // Save backup to file
    await fs.writeFile(
      `./backups/${tableName}-${Date.now()}.json`,
      JSON.stringify(data, null, 2),
    );

    console.log(`Backup created for ${tableName}: ${data.length} records`);
  }

  async restoreBackup(tableName: string) {
    if (!this.backupData[tableName]) {
      throw new Error(`No backup found for ${tableName}`);
    }

    console.log(`Restoring backup for ${tableName}...`);

    // Clear current data
    await prisma.$executeRawUnsafe(`DELETE FROM ${tableName}`);

    // Restore backup data
    for (const record of this.backupData[tableName]) {
      await prisma.$executeRawUnsafe(
        `
        INSERT INTO ${tableName} (${Object.keys(record).join(", ")})
        VALUES (${Object.values(record)
          .map(() => "?")
          .join(", ")})
      `,
        ...Object.values(record),
      );
    }

    console.log(`Backup restored for ${tableName}`);
  }

  async verifyMigration(tableName: string, expectedCount: number) {
    const actualCount = await prisma.$queryRawUnsafe(`
      SELECT COUNT(*) as count FROM ${tableName}
    `);

    if (actualCount[0].count !== expectedCount) {
      throw new Error(
        `Migration verification failed for ${tableName}: expected ${expectedCount}, got ${actualCount[0].count}`,
      );
    }

    console.log(
      `✅ Migration verified for ${tableName}: ${actualCount[0].count} records`,
    );
  }
}

// Usage
const migration = new SafeMigration();

try {
  // Create backups
  await migration.createBackup("users");
  await migration.createBackup("bookings");

  // Run migration
  await runMigration();

  // Verify migration
  await migration.verifyMigration("users", 1000);
  await migration.verifyMigration("bookings", 5000);

  console.log("✅ Migration completed successfully");
} catch (error) {
  console.error("❌ Migration failed, rolling back...");

  // Restore from backup
  await migration.restoreBackup("users");
  await migration.restoreBackup("bookings");

  throw error;
}
```

#### 6.2.2 Feature Flag Implementation

```typescript
// packages/config/src/featureFlags.ts
export interface FeatureFlags {
  paymentDomain: boolean;
  searchDomain: boolean;
  newBookingFlow: boolean;
  enhancedProfile: boolean;
  realTimeUpdates: boolean;
}

class FeatureFlagManager {
  private flags: FeatureFlags = {
    paymentDomain: false,
    searchDomain: false,
    newBookingFlow: false,
    enhancedProfile: true, // Already deployed and working
    realTimeUpdates: false,
  };

  isEnabled(flag: keyof FeatureFlags): boolean {
    return this.flags[flag];
  }

  enable(flag: keyof FeatureFlags): void {
    this.flags[flag] = true;
    console.log(`✅ Feature flag enabled: ${flag}`);
  }

  disable(flag: keyof FeatureFlags): void {
    this.flags[flag] = false;
    console.log(`❌ Feature flag disabled: ${flag}`);
  }

  // Emergency disable all new features
  emergencyDisable(): void {
    Object.keys(this.flags).forEach((flag) => {
      if (flag !== "enhancedProfile") {
        this.flags[flag as keyof FeatureFlags] = false;
      }
    });
    console.log("🚨 Emergency disable activated");
  }
}

export const featureFlags = new FeatureFlagManager();

// Load flags from environment or remote config
if (process.env.FEATURE_FLAGS) {
  try {
    const envFlags = JSON.parse(process.env.FEATURE_FLAGS);
    Object.assign(featureFlags.flags, envFlags);
  } catch (error) {
    console.warn("Invalid FEATURE_FLAGS environment variable");
  }
}
```

```typescript
// apps/web/components/FeatureGuard.tsx
import type { ReactNode } from 'react';
import { featureFlags } from '@pegasus/config';

interface FeatureGuardProps {
  feature: keyof FeatureFlags;
  children: ReactNode;
  fallback?: ReactNode;
}

export function FeatureGuard({ feature, children, fallback }: FeatureGuardProps) {
  if (featureFlags.isEnabled(feature)) {
    return <>{children}</>;
  }

  return <>{fallback || null}</>;
}

// Usage example
export function PaymentPage() {
  return (
    <FeatureGuard
      feature="paymentDomain"
      fallback={<div>Payment system is temporarily unavailable</div>}
    >
      <PaymentScreen />
    </FeatureGuard>
  );
}
```

---

## 7. Resource Allocation and Team Assignments

### 7.1 Team Structure

#### 7.1.1 Core Development Team (6 developers)

**Frontend Lead (1)**

- **Responsibilities**: Architecture oversight, code reviews, technical decisions
- **Skills Required**: React 19, Next.js 16, TypeScript, Domain-Driven Design
- **Assignment**: All phases, primary focus on Phase 3-4

**Senior React Developer (2)**

- **Responsibilities**: Feature implementation, mentoring, complex problem solving
- **Skills Required**: React 19, RTK Query, Material-UI, Testing
- **Assignment**:
  - Dev 1: Phase 3 (Testing & Performance) + Phase 5 (Search Domain)
  - Dev 2: Phase 4 (Payment Domain) + Phase 6 (Production)

**Mid-Level React Developer (2)**

- **Responsibilities**: Component development, API integration, testing
- **Skills Required**: React, TypeScript, Basic testing
- **Assignment**:
  - Dev 3: Phase 3 (Error Boundaries) + Phase 4 (Payment Components)
  - Dev 4: Phase 5 (Search Components) + Phase 6 (Monitoring)

**UI/UX Developer (1)**

- **Responsibilities**: Design system, component styling, user experience
- **Skills Required**: Material-UI v7, CSS-in-JS, Design systems
- **Assignment**: All phases, design system maintenance

#### 7.1.2 Supporting Team (4 members)

**DevOps Engineer (1)**

- **Responsibilities**: CI/CD, deployment, monitoring, infrastructure
- **Skills Required**: Docker, Kubernetes, GitHub Actions, Monitoring tools
- **Assignment**: All phases, primary focus on Phase 6

**QA Engineer (1)**

- **Responsibilities**: Testing strategy, test automation, quality assurance
- **Skills Required**: Jest, Playwright, Testing methodologies
- **Assignment**: Phase 3-6, test implementation and execution

**Backend Engineer (1)**

- **Responsibilities**: API development, database migration, integration
- **Skills Required**: Node.js, TypeScript, Database design
- **Assignment**: Phase 4-5, API route development

**Technical Writer (1)**

- **Responsibilities**: Documentation, knowledge transfer, user guides
- **Skills Required**: Technical writing, Markdown, API documentation
- **Assignment**: All phases, documentation updates

### 7.2 Timeline with Resource Allocation

| Phase   | Duration | Frontend Lead | Senior Dev 1 | Senior Dev 2 | Mid Dev 1          | Mid Dev 2   | UI/UX Dev     | DevOps      | QA            | Backend            |
| ------- | -------- | ------------- | ------------ | ------------ | ------------------ | ----------- | ------------- | ----------- | ------------- | ------------------ |
| Phase 3 | 2 weeks  | Lead          | Testing      | Performance  | Error Boundaries   | Monitoring  | Design System | CI/CD       | Test Setup    | API Support        |
| Phase 4 | 2 weeks  | Lead          | Payment API  | Payment Flow | Payment Components | Integration | Payment UI    | Monitoring  | Payment Tests | API Routes         |
| Phase 5 | 2 weeks  | Lead          | Search API   | Search Flow  | Search Components  | Integration | Search UI     | Performance | Search Tests  | API Routes         |
| Phase 6 | 2 weeks  | Lead          | Production   | Monitoring   | Bug Fixes          | Bug Fixes   | Final Polish  | Deployment  | E2E Tests     | Production Support |

### 7.3 Skill Development Plan

#### 7.3.1 Training Schedule

**Week 1: React 19 & Next.js 16 Deep Dive**

- React 19 new features (Concurrent rendering, Suspense)
- Next.js 16 App Router patterns
- Server Components vs Client Components
- Hands-on workshop

**Week 2: Advanced TypeScript**

- Generic programming
- Advanced type patterns
- Type-safe API integration
- Code-along sessions

**Week 3: Testing Best Practices**

- Unit testing with Jest
- Integration testing strategies
- E2E testing with Playwright
- Test-driven development

**Week 4: Performance Optimization**

- Bundle analysis and optimization
- Rendering performance
- Memory management
- Performance monitoring

#### 7.3.2 Knowledge Sharing Sessions

**Daily Standups** (15 minutes)

- Progress updates
- Blocker identification
- Knowledge sharing

**Weekly Tech Talks** (1 hour)

- Deep dives into specific technologies
- Best practices sharing
- Lessons learned

**Code Review Sessions** (2-3 times per week)

- Peer reviews
- Knowledge transfer
- Quality assurance

---

## 8. Success Criteria and Acceptance Criteria

### 8.1 Phase 3: Advanced Features & Testing

#### Success Criteria

- [ ] Test coverage > 80% for all new code
- [ ] Performance metrics meet targets (FCP < 1.5s, LCP < 2.5s)
- [ ] Error boundaries implemented for all major components
- [ ] Monitoring and alerting system operational
- [ ] Bundle size < 1MB for initial load

#### Acceptance Criteria

**Testing Implementation**

- [ ] Unit tests written for all components and hooks
- [ ] Integration tests for API endpoints
- [ ] E2E tests for critical user flows
- [ ] Test automation in CI/CD pipeline
- [ ] Test reports generated and reviewed

**Performance Optimization**

- [ ] Code splitting implemented for all domains
- [ ] Images optimized with Next.js Image component
- [ ] Bundle analysis performed and optimized
- [ ] Core Web Vitals measured and within targets
- [ ] Performance monitoring configured

**Error Handling**

- [ ] Global error boundary implemented
- [ ] Domain-specific error boundaries
- [ ] Error tracking integrated
- [ ] User-friendly error messages
- [ ] Error recovery mechanisms

### 8.2 Phase 4: Payment Domain

#### Success Criteria

- [ ] Payment processing fully functional
- [ ] PCI compliance requirements met
- [ ] Payment methods management working
- [ ] Transaction history available
- [ ] Refund processing functional

#### Acceptance Criteria

**Payment Processing**

- [ ] Credit/debit card payments work
- [ ] Digital wallet payments supported
- [ ] 3D Secure authentication functional
- [ ] Payment status tracking accurate
- [ ] Error handling for failed payments

**Security**

- [ ] PCI DSS compliance verified
- [ ] Sensitive data encrypted
- [ ] Secure communication with payment gateway
- [ ] Audit logging implemented
- [ ] Fraud detection measures in place

**User Experience**

- [ ] Intuitive payment interface
- [ ] Multiple payment method options
- [ ] Clear payment status indicators
- [ ] Receipt generation working
- [ ] Payment history accessible

### 8.3 Phase 5: Search & Flight Discovery

#### Success Criteria

- [ ] Flight search functionality complete
- [ ] Advanced filtering options available
- [ ] Search performance optimized
- [ ] Real-time availability updates
- [ ] Mobile-responsive design

#### Acceptance Criteria

**Search Functionality**

- [ ] One-way, round-trip, multi-city searches
- [ ] Flexible date search options
- [ ] Airport/city autocomplete working
- [ ] Price calendar functionality
- [ ] Search results sorting options

**Performance**

- [ ] Search response time < 2 seconds
- [ ] Real-time price updates
- [ ] Efficient caching strategy
- [ ] Optimized database queries
- [ ] Progressive loading of results

**User Experience**

- [ ] Intuitive search interface
- [ ] Clear filtering options
- [ ] Responsive design on all devices
- [ ] Accessible design patterns
- [ ] Error handling for search failures

### 8.4 Phase 6: Production Deployment

#### Success Criteria

- [ ] Zero-downtime deployment completed
- [ ] Monitoring and alerting operational
- [ ] Performance targets met in production
- [ ] User acceptance testing passed
- [ ] Rollback plan tested and ready

#### Acceptance Criteria

**Deployment**

- [ ] Blue-green deployment successful
- [ ] Database migration completed
- [ ] All services healthy
- [ ] SSL certificates configured
- [ ] CDN configuration optimized

**Monitoring**

- [ ] Application performance monitoring active
- [ ] Error tracking configured
- [ ] Log aggregation working
- [ ] Alert thresholds set
- [ ] Dashboard creation complete

**User Acceptance**

- [ ] Stakeholder sign-off received
- [ ] User testing completed
- [ ] Performance benchmarks met
- [ ] Security audit passed
- [ ] Documentation complete

---

## 9. Implementation Checklist

### 9.1 Phase 3 Checklist

#### Testing Setup

- [ ] Install Jest and testing dependencies
- [ ] Configure Jest for monorepo
- [ ] Set up test scripts in package.json
- [ ] Configure Turbo for test tasks
- [ ] Create test utilities and mocks

#### Error Boundaries

- [ ] Implement global error boundary
- [ ] Create domain-specific error boundaries
- [ ] Add error tracking integration
- [ ] Implement error recovery mechanisms
- [ ] Test error scenarios

#### Performance Monitoring

- [ ] Install web-vitals package
- [ ] Implement performance tracking
- [ ] Set up Google Analytics integration
- [ ] Configure custom monitoring
- [ ] Create performance dashboard

#### Bundle Optimization

- [ ] Update Next.js configuration
- [ ] Implement dynamic imports
- [ ] Optimize package imports
- [ ] Configure image optimization
- [ ] Analyze and reduce bundle size

### 9.2 Phase 4 Checklist

#### Payment Domain Setup

- [ ] Create payment domain package
- [ ] Define payment models and types
- [ ] Implement payment API endpoints
- [ ] Create payment components
- [ ] Set up payment screens

#### Payment Integration

- [ ] Integrate payment gateway
- [ ] Implement 3D Secure flow
- [ ] Add payment method management
- [ ] Create transaction history
- [ ] Implement refund processing

#### Security Implementation

- [ ] PCI compliance review
- [ ] Encrypt sensitive data
- [ ] Implement secure communication
- [ ] Add audit logging
- [ ] Set up fraud detection

### 9.3 Phase 5 Checklist

#### Search Domain Setup

- [ ] Create search domain package
- [ ] Define search models and types
- [ ] Implement search API endpoints
- [ ] Create search components
- [ ] Set up search screens

#### Search Features

- [ ] Implement flight search logic
- [ ] Add advanced filtering
- [ ] Create sorting options
- [ ] Implement real-time updates
- [ ] Optimize search performance

#### User Experience

- [ ] Design intuitive search interface
- [ ] Implement responsive design
- [ ] Add accessibility features
- [ ] Create loading states
- [ ] Handle error scenarios

### 9.4 Phase 6 Checklist

#### Production Preparation

- [ ] Set up production environment
- [ ] Configure production database
- [ ] Set up CDN and caching
- [ ] Configure SSL certificates
- [ ] Prepare deployment scripts

#### Monitoring Setup

- [ ] Configure APM tools
- [ ] Set up log aggregation
- [ ] Create monitoring dashboards
- [ ] Configure alerting rules
- [ ] Test monitoring systems

#### Deployment Execution

- [ ] Execute database migration
- [ ] Deploy application updates
- [ ] Configure load balancers
- [ ] Test all functionalities
- [ ] Monitor system performance

---

## 10. Conclusion

This implementation migration plan provides a comprehensive, actionable roadmap for completing the Pegasus Web migration from legacy React/Redux to Next.js 16 with domain-driven architecture. The plan is designed to be executed by the development team with clear timelines, specific technical requirements, and measurable success criteria.

### Key Success Factors

1. **Incremental Approach**: Each phase builds upon the previous one, minimizing risk
2. **Comprehensive Testing**: Multiple layers of testing ensure quality and reliability
3. **Performance Focus**: Continuous optimization and monitoring
4. **Safety Measures**: Rollback plans and feature flags provide safety nets
5. **Team Alignment**: Clear roles and responsibilities ensure efficient execution

### Next Steps

1. **Review and Approve**: Stakeholder review of this implementation plan
2. **Resource Allocation**: Confirm team assignments and availability
3. **Tool Setup**: Prepare development and testing environments
4. **Kickoff Meeting**: Align team on timeline and expectations
5. **Begin Phase 3**: Start advanced features and testing implementation

This migration will position Pegasus Airlines with a modern, scalable, and maintainable web application that provides excellent user experience and developer productivity for years to come.

---

**Document Version**: 1.0  
**Created**: December 2025  
**Last Updated**: December 2025  
**Next Review**: March 2026  
**Document Owner**: Development Team Lead
