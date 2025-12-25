---
layout: default
title: Implementation Plan
---

# Pegasus Web Implementation Migration Plan

[← Ana Sayfa](./index.html) | [Mimari](./architecture.html) | [Migration Documentation](./migration-documentation.html)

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

---

_Note: This is a condensed version. For complete implementation details including Payment Domain, Search Domain, Code Migration Strategies, Testing Strategy, Rollback Plans, and Resource Allocation, please refer to the full document._

---

**Document Version**: 1.0  
**Created**: December 2025  
**Last Updated**: December 2025  
**Next Review**: March 2026  
**Document Owner**: Development Team Lead

---

[← Ana Sayfa](./index.html) | [Mimari](./architecture.html) | [Migration Documentation](./migration-documentation.html)
