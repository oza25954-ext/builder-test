---
layout: default
title: Migration Documentation
---

# Pegasus Web Migration Strategy & Technical Documentation

[← Ana Sayfa](./index.html) | [Mimari](./architecture.html) | [Implementation Plan](./implementation-plan.html)

## Executive Summary

This document provides a comprehensive migration strategy for transitioning the Pegasus Airlines web application from the legacy React/Redux/MUI architecture to the modern Next.js 16 with Domain-Driven Design (DDD) architecture implemented in pegasus-web-next. The migration leverages cutting-edge technologies including React 19, Redux Toolkit with RTK Query, Material-UI v7, TypeScript, and Turborepo for monorepo management.

### Key Migration Benefits

- **Performance**: Next.js 16 App Router with server-side rendering and optimized bundling
- **Developer Experience**: Modern TypeScript toolchain with strict type checking and hot reload
- **Maintainability**: Domain-driven architecture with clear separation of concerns
- **Scalability**: Monorepo structure with shared packages and independent domain deployment
- **Code Quality**: Automated linting, formatting, and pre-commit hooks

---

## 1. Current Legacy System Analysis

### 1.1 Technology Stack (Legacy)

- **React**: Version not specified (likely pre-React 18)
- **State Management**: Redux (likely without Redux Toolkit)
- **UI Framework**: Material-UI (older version)
- **Build Tool**: Webpack with custom configuration
- **Deployment**: Docker with Nginx serving static files
- **Node.js**: Version 12 (as per Dockerfile)

### 1.2 Legacy Architecture Issues

```dockerfile
# Legacy Dockerfile shows outdated dependencies
FROM node:12-alpine AS builder
# Uses legacy npm install with --legacy-peer-deps
npm install --legacy-peer-deps --no-audit --no-fund --ignore-scripts
```

**Identified Technical Debt:**

- Outdated Node.js version (12 → EOL)
- Legacy Webpack configuration
- Manual dependency management with peer conflicts
- No TypeScript implementation
- Monolithic architecture without domain separation
- Manual build processes without optimization

### 1.3 Current Deployment Architecture

```
Legacy System (Port 3000)
├── Nginx reverse proxy
├── Static file serving
└── Express server for API proxying
```

---

## 2. New Architecture Technical Analysis

### 2.1 Technology Stack (Next.js 16)

- **Framework**: Next.js 16 with App Router
- **React**: Version 19.2.1
- **State Management**: Redux Toolkit + RTK Query
- **UI Framework**: Material-UI v7
- **Language**: TypeScript 5.9.3
- **Package Manager**: pnpm 10.25.0
- **Monorepo**: Turborepo
- **Node.js**: Version 22+ (current LTS)

### 2.2 Domain-Driven Architecture

```
pegasus-web-next/
├── apps/
│   ├── web/                    # Main Next.js application
│   └── storybook/              # Component documentation
└── packages/
    ├── data-access/            # RTK Query server state
    ├── design-system/          # UI components & theme
    ├── domains/
    │   ├── booking/            # Booking domain
    │   └── profile/            # Profile domain
    ├── state/                  # Client state (Zustand)
    └── config/                 # Shared configurations
```

### 2.3 Domain Package Structure

Each domain follows a consistent structure:

```
packages/domains/{domain}/
├── src/
│   ├── api/                    # RTK Query endpoints
│   │   ├── {domain}Api.ts      # API definitions
│   │   └── handlers.ts         # Server handlers
│   ├── models/                 # TypeScript types
│   │   └── {Model}.ts
│   ├── ui/
│   │   ├── components/         # Reusable UI components
│   │   ├── hooks/              # React hooks (RTK Query wrappers)
│   │   └── screens/            # Page components
│   └── index.ts                # Public exports
├── package.json
└── tsconfig.json
```

### 2.4 State Management Architecture

#### Server State (RTK Query)

```typescript
// packages/data-access/src/api/baseApi.ts
export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "/api",
    prepareHeaders: (headers) => {
      // Automatic token management
      const token = localStorage.getItem("pegasus_auth_token");
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: CACHE_TAG_TYPES,
  endpoints: () => ({}),
});
```

#### Client State (Zustand)

```typescript
// packages/state/src/stores/authStore.ts
export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set) => ({
        isAuthenticated: false,
        user: null,
        token: null,
        setCredentials: (user, token) =>
          set({ isAuthenticated: true, user, token }),
        logout: () => set({ isAuthenticated: false, user: null, token: null }),
      }),
      { name: "pegasus-auth-storage" },
    ),
  ),
);
```

---

## 3. Feature Inventory and Business Logic Mapping

### 3.1 Profile Domain Features

| Feature              | Legacy Implementation      | New Implementation                            | Migration Status |
| -------------------- | -------------------------- | --------------------------------------------- | ---------------- |
| User Profile Display | React component with Redux | ProfileScreen with RTK Query                  | ✅ Complete      |
| Profile Settings     | Form with Redux actions    | ProfileSettingsScreen with optimistic updates | ✅ Complete      |
| Avatar Upload        | Custom implementation      | Material-UI Avatar component                  | ✅ Complete      |
| Profile Validation   | Manual validation          | TypeScript type safety                        | ✅ Complete      |

#### Profile Domain API Endpoints

```typescript
// packages/domains/profile/src/api/profileApi.ts
export const profileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<UserProfile, void>({
      query: () => "/profile",
      providesTags: [{ type: CACHE_TAGS.PROFILE, id: "CURRENT" }],
    }),
    updateProfile: builder.mutation<UserProfile, Partial<UserProfile>>({
      query: (profile) => ({ url: "/profile", method: "PUT", body: profile }),
      invalidatesTags: [{ type: CACHE_TAGS.PROFILE, id: "CURRENT" }],
      // Optimistic updates included
    }),
  }),
});
```

### 3.2 Booking Domain Features

| Feature              | Legacy Implementation     | New Implementation                     | Migration Status |
| -------------------- | ------------------------- | -------------------------------------- | ---------------- |
| Booking List         | Redux-connected component | RTK Query with caching                 | ✅ Complete      |
| Booking Details      | Manual API calls          | Automated RTK Query hooks              | ✅ Complete      |
| Booking Cancellation | Redux action + API call   | Optimistic update with rollback        | ✅ Complete      |
| Booking Creation     | Form validation + API     | Type-safe mutation with error handling | ✅ Complete      |

#### Booking Domain Cross-Domain Integration

```typescript
// Cross-domain cache invalidation
cancelBooking: builder.mutation<void, string>({
  invalidatesTags: (result, error, id) => [
    { type: CACHE_TAGS.BOOKING, id },
    { type: CACHE_TAGS.BOOKING_LIST, id: "LIST" },
    // Cross-domain: invalidate profile (loyalty points may change)
    { type: CACHE_TAGS.PROFILE, id: "CURRENT" },
  ],
}),
```

### 3.3 Design System Components

| Component | Legacy Version | New Version                     | Features                            |
| --------- | -------------- | ------------------------------- | ----------------------------------- |
| Button    | MUI v4/v5      | MUI v7                          | TypeScript types, theme integration |
| Card      | Custom styling | Design system Card              | Consistent styling, responsive      |
| Form      | Manual forms   | Form components with validation | Built-in validation, error handling |
| Layout    | Custom CSS     | Material-UI layout system       | Responsive, accessible              |

---

## 4. Migration Strategy and Phased Approach

### 4.1 Migration Phases

#### Phase 1: Infrastructure Setup (Week 1-2)

**Objective**: Establish development environment and core infrastructure

**Tasks**:

- [x] Set up Turborepo monorepo
- [x] Configure TypeScript with strict mode
- [x] Set up ESLint and Prettier with pre-commit hooks
- [x] Configure CI/CD pipeline with GitHub Actions
- [x] Set up Docker configurations for hybrid deployment

**Deliverables**:

- Functional development environment
- Automated code quality checks
- Hybrid deployment capability

#### Phase 2: Core Architecture (Week 3-4)

**Objective**: Implement foundational architecture and data access layer

**Tasks**:

- [x] Implement RTK Query base API with authentication
- [x] Set up Zustand for client state management
- [x] Create design system with Material-UI v7
- [x] Implement domain package structure
- [x] Set up Next.js 16 App Router

**Deliverables**:

- Working data access layer
- Reusable design system
- Domain package templates

#### Phase 3: Domain Migration - Profile (Week 5-6)

**Objective**: Migrate profile-related functionality

**Tasks**:

- [x] Create profile domain package
- [x] Implement profile API endpoints
- [x] Migrate profile UI components
- [x] Set up profile routing in Next.js
- [x] Implement optimistic updates

**Code Example - Profile Screen Migration**:

```typescript
// Legacy: Redux-connected component
const ProfileContainer = connect(
  mapStateToProps,
  mapDispatchToProps
)(ProfileComponent);

// New: Hook-based with RTK Query
export function ProfileScreen() {
  const { profile, loading, error } = useProfile();
  const [updateProfile] = useUpdateProfileMutation();

  return (
    <PageContainer>
      {loading && <LoadingSpinner />}
      {error && <ErrorDisplay error={error} />}
      {profile && <ProfileCard profile={profile} />}
    </PageContainer>
  );
}
```

#### Phase 4: Domain Migration - Booking (Week 7-8)

**Objective**: Migrate booking-related functionality

**Tasks**:

- [x] Create booking domain package
- [x] Implement booking API endpoints with caching
- [x] Migrate booking UI components
- [x] Implement cross-domain cache invalidation
- [x] Add optimistic updates for booking operations

#### Phase 5: Advanced Features (Week 9-10)

**Objective**: Implement advanced features and optimizations

**Tasks**:

- [ ] Implement server-side rendering optimizations
- [ ] Add error boundaries and error handling
- [ ] Implement performance monitoring
- [ ] Add analytics and tracking
- [ ] Optimize bundle sizes

#### Phase 6: Testing and Deployment (Week 11-12)

**Objective**: Comprehensive testing and production deployment

**Tasks**:

- [ ] Implement unit and integration tests
- [ ] Perform end-to-end testing
- [ ] Conduct performance testing
- [ ] Set up production monitoring
- [ ] Execute production cutover

### 4.2 Migration Risk Mitigation

#### Technical Risks

1. **API Compatibility**: Legacy API endpoints may not match new structure
   - **Mitigation**: Implement API adapter layer in Next.js API routes
2. **State Management Complexity**: Dual state systems (RTK Query + Zustand)
   - **Mitigation**: Clear separation of concerns documentation and training

3. **Performance Regression**: New architecture may impact performance
   - **Mitigation**: Performance benchmarks and optimization sprints

#### Business Risks

1. **Feature Parity**: Missing features in new implementation
   - **Mitigation**: Feature-by-feature comparison and validation

2. **User Experience**: UI/UX changes may confuse users
   - **Mitigation**: Maintain visual consistency and user testing

### 4.3 Rollback Strategy

**Hybrid Deployment Approach**:

```nginx
# docker/hybrid/nginx.conf
location /profile {
  proxy_pass http://next:4000;
  proxy_set_header Host $host;
  proxy_set_header X-Real-IP $remote_addr;
}

location / {
  proxy_pass http://legacy:3000;
  proxy_set_header Host $host;
  proxy_set_header X-Real-IP $remote_addr;
}
```

**Rollback Process**:

1. Switch nginx routing to legacy for specific domains
2. Monitor error rates and performance
3. Full rollback if critical issues detected

---

## 5. Technical Implementation Details

### 5.1 Data Flow Architecture

```
User Interaction
    ↓
React Component (Domain UI)
    ↓
Custom Hook (useProfile/useBooking)
    ↓
RTK Query Hook (auto-generated)
    ↓
Base API (with auth/headers)
    ↓
Next.js API Route / Legacy API
    ↓
Backend Service
```

### 5.2 Cache Management Strategy

#### RTK Query Caching Configuration

```typescript
// packages/data-access/src/api/baseApi.ts
export const baseApi = createApi({
  refetchOnReconnect: true,
  refetchOnFocus: false,
  refetchOnMountOrArgChange: 60, // 60 second cache
  keepUnusedDataFor: 300, // 5 minutes unused data retention
});
```

#### Cache Tag Strategy

```typescript
// packages/data-access/src/api/tags.ts
export const CACHE_TAGS = {
  // Profile domain
  PROFILE: "Profile",
  PROFILE_SETTINGS: "ProfileSettings",

  // Booking domain
  BOOKING: "Booking",
  BOOKING_LIST: "BookingList",
  BOOKING_DETAIL: "BookingDetail",
} as const;
```

### 5.3 Error Handling Architecture

#### Global Error Handling

```typescript
// packages/data-access/src/api/baseApi.ts
baseQuery: async (args, api, extraOptions) => {
  const result = await fetchBaseQuery({...})(args, api, extraOptions);

  if (result.error) {
    // Handle 401 Unauthorized
    if (result.error.status === 401) {
      localStorage.removeItem("pegasus_auth_token");
      // Redirect to login
    }

    // Handle 500+ Server errors
    if (result.error.status >= 500) {
      console.error("Server error:", result.error);
    }
  }

  return result;
}
```

#### Component-Level Error Boundaries

```typescript
// apps/web/components/ErrorBoundary.tsx
export class ErrorBoundary extends Component<Props, State> {
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
    // Send to error tracking service
  }

  render() {
    if (this.state.hasError) {
      return <ErrorDisplay error={this.state.error} />;
    }
    return this.props.children;
  }
}
```

### 5.4 Performance Optimizations

#### Code Splitting Strategy

```typescript
// Dynamic imports for domain components
const ProfileScreen = dynamic(() => import("@pegasus/domain-profile").then(mod => ({ default: mod.ProfileScreen })), {
  loading: () => <LoadingSpinner />,
  ssr: false, // Client-side only for authenticated routes
});
```

#### Bundle Optimization

```json
// apps/web/next.config.js
module.exports = {
  experimental: {
    optimizePackageImports: ['@mui/material', '@mui/icons-material'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
}
```

---

## 6. Resource Requirements and Timeline Estimates

### 6.1 Team Structure Recommendations

#### Core Development Team (4-6 developers)

- **Frontend Lead** (1): Architecture oversight, code reviews
- **React Developers** (2-3): Feature implementation
- **UI/UX Developer** (1): Component development, design system
- **DevOps Engineer** (1): CI/CD, deployment, monitoring

#### Supporting Roles

- **QA Engineer** (1): Testing strategy, test automation
- **Product Manager** (1): Feature prioritization, stakeholder communication
- **Technical Writer** (1): Documentation, knowledge transfer

### 6.2 Skill Requirements

#### Essential Skills

- **React 19**: Hooks, concurrent features, Suspense
- **Next.js 16**: App Router, Server Components, API routes
- **TypeScript**: Advanced types, generic programming
- **Redux Toolkit**: RTK Query, middleware, thunks
- **Material-UI v7**: Theme customization, component styling

#### Preferred Skills

- **Domain-Driven Design**: Bounded contexts, domain modeling
- **Monorepo Management**: Turborepo, pnpm workspace
- **Performance Optimization**: Bundle analysis, rendering optimization
- **Testing**: Jest, React Testing Library, E2E testing

### 6.3 Detailed Timeline

| Phase                         | Duration | Key Milestones                       | Dependencies       |
| ----------------------------- | -------- | ------------------------------------ | ------------------ |
| Phase 1: Infrastructure       | 2 weeks  | Dev environment, CI/CD, Docker setup | Team allocation    |
| Phase 2: Core Architecture    | 2 weeks  | Data access layer, design system     | Phase 1 completion |
| Phase 3: Profile Domain       | 2 weeks  | Profile features migrated            | Phase 2 completion |
| Phase 4: Booking Domain       | 2 weeks  | Booking features migrated            | Phase 3 completion |
| Phase 5: Advanced Features    | 2 weeks  | Performance, monitoring, analytics   | Phase 4 completion |
| Phase 6: Testing & Deployment | 2 weeks  | Production ready, cutover complete   | Phase 5 completion |

**Total Estimated Timeline: 12 weeks**

### 6.4 Infrastructure Requirements

#### Development Environment

- **Node.js**: Version 22+
- **pnpm**: Version 10.25.0+
- **Docker**: Latest stable version
- **Git**: Version 2.30+

#### Production Environment

- **Kubernetes Cluster** (recommended)
- **CDN**: For static asset delivery
- **Monitoring**: Application performance monitoring
- **Logging**: Centralized logging solution

---

## 7. Risk Assessment and Mitigation Strategies

### 7.1 Technical Risks Matrix

| Risk                        | Probability | Impact | Mitigation Strategy                                |
| --------------------------- | ----------- | ------ | -------------------------------------------------- |
| API Compatibility Issues    | Medium      | High   | Implement adapter layer, comprehensive API testing |
| Performance Regression      | Medium      | Medium | Performance benchmarks, optimization sprints       |
| State Management Complexity | Low         | Medium | Clear documentation, team training                 |
| Bundle Size Increase        | High        | Low    | Code splitting, tree shaking, bundle analysis      |
| Team Learning Curve         | Medium      | Medium | Training sessions, documentation, pair programming |

### 7.2 Business Risks

| Risk                     | Probability | Impact | Mitigation Strategy                                   |
| ------------------------ | ----------- | ------ | ----------------------------------------------------- |
| Timeline Delays          | Medium      | High   | Agile methodology, regular retrospectives             |
| Budget Overrun           | Low         | High   | Regular cost reviews, scope management                |
| User Adoption Issues     | Low         | Medium | User testing, gradual rollout, feedback collection    |
| Competitive Disadvantage | Low         | High   | Focus on performance and user experience improvements |

### 7.3 Monitoring and Alerting Strategy

#### Application Performance Monitoring

```typescript
// Performance monitoring setup
import { getCLS, getFID, getFCP, getLCP, getTTFB } from "web-vitals";

function sendToAnalytics(metric) {
  // Send to analytics service
  gtag("event", metric.name, {
    value: Math.round(metric.value),
    event_category: "Web Vitals",
  });
}

getCLS(sendToAnalytics);
getFID(sendToAnalytics);
getFCP(sendToAnalytics);
getLCP(sendToAnalytics);
getTTFB(sendToAnalytics);
```

#### Error Tracking

```typescript
// Global error tracking
window.addEventListener("error", (event) => {
  errorTrackingService.captureException(event.error, {
    tags: {
      component: "global",
      severity: "error",
    },
  });
});
```

---

## 8. Technical Debt and Modernization Opportunities

### 8.1 Identified Technical Debt

#### Legacy System Issues

1. **Outdated Dependencies**: Node.js 12, old React versions
2. **Manual Build Process**: Custom Webpack configuration
3. **No TypeScript**: JavaScript-only codebase
4. **Monolithic Architecture**: No domain separation
5. **Manual Testing**: No automated testing strategy

#### Migration-Generated Debt

1. **Dual State Management**: RTK Query + Zustand learning curve
2. **Package Complexity**: Monorepo management overhead
3. **Build Time**: Turborepo initial setup complexity

### 8.2 Modernization Opportunities

#### Performance Improvements

1. **Server-Side Rendering**: Next.js App Router benefits
2. **Static Site Generation**: For marketing pages
3. **Edge Computing**: CDN deployment with Next.js
4. **Image Optimization**: Next.js Image component

#### Developer Experience

1. **Hot Module Replacement**: Instant development feedback
2. **Type Safety**: TypeScript strict mode
3. **Automated Testing**: Jest, React Testing Library
4. **Code Quality**: ESLint, Prettier, Husky

#### Business Value

1. **Faster Development**: Component reusability, domain packages
2. **Better SEO**: Server-side rendering
3. **Improved Performance**: Core Web Vitals optimization
4. **Easier Maintenance**: Clear architecture, type safety

### 8.3 Future Roadmap Recommendations

#### Short-term (3-6 months)

- [ ] Complete migration of all domains
- [ ] Implement comprehensive testing strategy
- [ ] Add performance monitoring
- [ ] Optimize bundle sizes

#### Medium-term (6-12 months)

- [ ] Implement micro-frontend architecture
- [ ] Add progressive web app features
- [ ] Implement advanced caching strategies
- [ ] Add A/B testing framework

#### Long-term (12+ months)

- [ ] Migrate to React Server Components
- [ ] Implement edge-side rendering
- [ ] Add AI-powered features
- [ ] Implement real-time collaboration features

---

## 9. Implementation Guidelines and Best Practices

### 9.1 Code Organization Standards

#### Domain Package Structure

```typescript
// packages/domains/{domain}/src/index.ts
export * from "./api";
export * from "./models";
export * from "./ui/components";
export * from "./ui/hooks";
export * from "./ui/screens";
```

#### Component Development Standards

```typescript
// Component template
import type { ComponentType, ReactNode } from 'react';
import { Box, Typography } from '@pegasus/design-system';

interface ComponentProps {
  // Prop definitions with TypeScript
  children?: ReactNode;
  className?: string;
}

export const Component: ComponentType<ComponentProps> = ({
  children,
  className
}) => {
  return (
    <Box className={className}>
      <Typography>Component content</Typography>
      {children}
    </Box>
  );
};
```

### 9.2 API Development Standards

#### RTK Query Endpoint Template

```typescript
// packages/domains/{domain}/src/api/{domain}Api.ts
export const {domain}Api = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Query template
    get{Resource}: builder.query<{Resource}[], void>({
      query: () => '/{resource}',
      providesTags: [{ type: CACHE_TAGS.{RESOURCE}_LIST, id: 'LIST' }],
    }),

    // Mutation template
    update{Resource}: builder.mutation<{Resource}, Partial<{Resource}>>({
      query: ({ id, ...data }) => ({
        url: `/{resource}/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: CACHE_TAGS.{RESOURCE}, id },
      ],
    }),
  }),
});
```

### 9.3 Testing Strategy

#### Unit Testing Template

```typescript
// __tests__/Component.test.tsx
import { render, screen } from '@testing-library/react';
import { Component } from '../Component';

describe('Component', () => {
  it('renders correctly', () => {
    render(<Component />);
    expect(screen.getByText('Component content')).toBeInTheDocument();
  });

  it('handles props correctly', () => {
    render(<Component className="test-class" />);
    expect(screen.getByRole('generic')).toHaveClass('test-class');
  });
});
```

#### Integration Testing Template

```typescript
// __tests__/integration/ProfileFlow.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '@pegasus/data-access';
import { ProfileScreen } from '@pegasus/domain-profile';

describe('Profile Integration', () => {
  it('loads and displays profile data', async () => {
    render(
      <Provider store={store}>
        <ProfileScreen />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText('Profilim')).toBeInTheDocument();
    });
  });
});
```

---

## 10. Success Metrics and KPIs

### 10.1 Technical Metrics

#### Performance Metrics

- **First Contentful Paint (FCP)**: Target < 1.5s
- **Largest Contentful Paint (LCP)**: Target < 2.5s
- **Cumulative Layout Shift (CLS)**: Target < 0.1
- **First Input Delay (FID)**: Target < 100ms

#### Code Quality Metrics

- **TypeScript Coverage**: Target 100%
- **Test Coverage**: Target > 80%
- **Bundle Size**: Target < 1MB (initial load)
- **Build Time**: Target < 2 minutes

#### Development Metrics

- **Code Review Time**: Target < 24 hours
- **Deployment Frequency**: Target daily deployments
- **Bug Fix Time**: Target < 48 hours
- **Feature Lead Time**: Target < 2 weeks

### 10.2 Business Metrics

#### User Experience Metrics

- **Page Load Time**: Target < 3 seconds
- **User Engagement**: Increase by 15%
- **Conversion Rate**: Increase by 10%
- **Error Rate**: Decrease by 50%

#### Development Efficiency Metrics

- **Deployment Success Rate**: Target > 95%
- **Rollback Frequency**: Target < 5%
- **Developer Productivity**: Increase by 25%
- **Time to Market**: Decrease by 30%

---

## 11. Conclusion and Next Steps

### 11.1 Migration Summary

The migration from the legacy Pegasus Web application to the modern Next.js 16 architecture represents a significant technological advancement that will deliver:

1. **Enhanced Performance**: Server-side rendering and optimized bundling
2. **Improved Developer Experience**: Modern toolchain and type safety
3. **Better Maintainability**: Domain-driven architecture and clear separation of concerns
4. **Future-Proof Technology Stack**: Latest versions of React, Next.js, and supporting libraries

### 11.2 Immediate Next Steps

1. **Team Formation**: Assemble the development team with required skills
2. **Environment Setup**: Establish development and staging environments
3. **Training**: Conduct React 19, Next.js 16, and TypeScript training sessions
4. **Infrastructure Preparation**: Set up CI/CD pipelines and monitoring
5. **Kickoff Meeting**: Align stakeholders on timeline and expectations

### 11.3 Success Criteria

The migration will be considered successful when:

- [ ] All legacy features are successfully migrated with parity
- [ ] Performance metrics meet or exceed targets
- [ ] Development team is fully trained and productive
- [ ] Production deployment is stable with minimal issues
- [ ] User feedback is positive and engagement metrics improve

### 11.4 Long-term Vision

This migration establishes a foundation for continued innovation:

- **Micro-frontend Architecture**: Enable independent team deployments
- **Progressive Web App**: Add offline capabilities and app-like experience
- **AI Integration**: Implement intelligent features and personalization
- **Real-time Collaboration**: Add live booking updates and notifications

---

## Appendices

### Appendix A: Package Dependencies

#### Core Dependencies

```json
{
  "next": "^16.0.7",
  "react": "^19.2.1",
  "react-dom": "^19.2.1",
  "@reduxjs/toolkit": "^2.0.1",
  "@mui/material": "^7.3.5",
  "@emotion/react": "^11.14.0",
  "typescript": "^5.9.3"
}
```

#### Development Dependencies

```json
{
  "@types/node": "^24.10.2",
  "@types/react": "^19.2.7",
  "eslint": "^9.39.1",
  "prettier": "^3.7.4",
  "turbo": "^2.6.3",
  "husky": "^9.1.7",
  "lint-staged": "^16.2.7"
}
```

### Appendix B: Configuration Files

#### Turbo Configuration

```json
{
  "$schema": "https://turborepo.com/schema.json",
  "globalEnv": ["NODE_ENV", "NEXT_PUBLIC_API_URL"],
  "tasks": {
    "build": {
      "outputs": [".next/**", "!.next/cache/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    }
  }
}
```

#### ESLint Configuration

```javascript
module.exports = {
  extends: [
    "@pegasus/eslint-config/base",
    "@pegasus/eslint-config/next",
    "@pegasus/eslint-config/react-internal",
  ],
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint"],
  rules: {
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/explicit-function-return-type": "warn",
  },
};
```

### Appendix C: Deployment Scripts

#### Docker Deployment

```bash
# Hybrid deployment
docker-compose -f docker/hybrid/docker-compose.yml up -d

# Next.js only
docker-compose -f docker/next/docker-compose.yml up -d

# Legacy only
docker-compose -f docker/legacy/docker-compose.yml up -d
```

#### Production Build

```bash
# Build all packages
pnpm build

# Build specific app
pnpm --filter @pegasus/web build

# Build with environment variables
NODE_ENV=production pnpm build
```

---

**Document Version**: 1.0  
**Last Updated**: December 2025  
**Next Review**: March 2026  
**Document Owner**: Development Team Lead

---

[← Ana Sayfa](./index.html) | [Mimari](./architecture.html) | [Implementation Plan](./implementation-plan.html)
