---
layout: default
title: Cross-App Navigation Strategies
---

# Cross-App Routing and Navigation Strategies

## Seamless User Experience Across Legacy React and Next.js

[← Ana Sayfa](./index.html) | [Migration Plan](./migration-plan.html) | [Migration Documentation](./migration-documentation.html)

## Overview

During the migration period, users will navigate between the legacy React application (pegasus-web) and the Next.js application (pegasus-web-next) without realizing they're switching between different applications. This document outlines the technical strategies to ensure seamless navigation, state preservation, and consistent user experience.

### Navigation Flow Architecture

```mermaid
graph TB
    User[User] --> Browser[Browser]
    Browser --> Nginx[Nginx Reverse Proxy]
    Nginx -->|Path-based routing| Legacy[Legacy React App]
    Nginx -->|Path-based routing| NextJS[Next.js App]

    Legacy --> SharedAuth[Shared Authentication]
    NextJS --> SharedAuth
    Legacy --> SharedState[Shared State Storage]
    NextJS --> SharedState

    SharedAuth --> SessionStore[Session Storage]
    SharedState --> LocalStore[Local Storage]
    SharedState --> CookieStore[Cookie Storage]
```

---

## 1. URL Routing Strategy

### Path-Based Routing Rules

#### Current Routing Configuration

```nginx
# Example: Phase 2 routing
location ~ ^/(profile|services|login|register) {
    proxy_pass http://pegasus-web-next:4000;
    # Next.js specific headers
    proxy_set_header X-Forwarded-Host $host;
    proxy_set_header X-Forwarded-Server $host;
}

location / {
    proxy_pass http://pegasus-web:3000;
    # Legacy React specific headers
    proxy_set_header X-Forwarded-Host $host;
}
```

#### URL Consistency Rules

1. **Path Preservation**: All URLs remain identical during migration
2. **Query Parameter Preservation**: All query strings are maintained
3. **Hash Routing Support**: Support for hash-based navigation
4. **Trailing Slashes**: Consistent handling of trailing slashes

### URL Mapping Examples

| Legacy URL          | Next.js URL         | Migration Status | Navigation Type |
| ------------------- | ------------------- | ---------------- | --------------- |
| `/profile`          | `/profile`          | ✅ Migrated      | Cross-app       |
| `/profile/settings` | `/profile/settings` | ✅ Migrated      | Cross-app       |
| `/booking`          | `/booking`          | ❌ Legacy        | Same-app        |
| `/services`         | `/services`         | ✅ Migrated      | Cross-app       |
| `/check-in`         | `/check-in`         | ❌ Legacy        | Same-app        |

---

## 2. Cross-App Navigation Scenarios

### Scenario 1: Legacy → Next.js Navigation

**Use Case**: User navigates from booking page (legacy) to profile page (Next.js)

#### Implementation

```typescript
// Legacy React Navigation Component
import { useHistory } from 'react-router-dom';

const NavigationLink = ({ to, children, ...props }) => {
  const history = useHistory();

  const handleClick = (e) => {
    e.preventDefault();

    // Save current state before navigation
    saveNavigationState({
      from: window.location.pathname,
      timestamp: Date.now(),
      userAgent: navigator.userAgent
    });

    // Navigate to Next.js route
    window.location.href = to;
  };

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};
```

#### State Preservation

```typescript
// Navigation state management
interface NavigationState {
  from: string;
  timestamp: number;
  userAgent: string;
  bookingData?: any;
  searchCriteria?: any;
}

const saveNavigationState = (state: NavigationState) => {
  sessionStorage.setItem("navigationState", JSON.stringify(state));
};

const getNavigationState = (): NavigationState | null => {
  const state = sessionStorage.getItem("navigationState");
  return state ? JSON.parse(state) : null;
};
```

### Scenario 2: Next.js → Legacy Navigation

**Use Case**: User navigates from profile page (Next.js) to booking page (legacy)

#### Implementation

```typescript
// Next.js Navigation Component
'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const CrossAppLink = ({ href, children, ...props }) => {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();

    // Save current state
    const navigationState = {
      from: window.location.pathname,
      timestamp: Date.now(),
      profileData: getCurrentProfileData()
    };

    sessionStorage.setItem('navigationState', JSON.stringify(navigationState));

    // Navigate to legacy app
    window.location.href = href;
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};
```

### Scenario 3: Deep Linking Across Apps

**Use Case**: User accesses a deep link that spans both applications

#### URL Structure

```
# Example: Booking confirmation with profile return
/booking/confirmation?return=/profile/membership&bookingId=12345

# Example: Check-in with booking reference
/check-in?bookingRef=ABC123&return=/booking-management/details/12345
```

#### Implementation

```typescript
// Next.js page handling deep links
export default function CheckInPage({ searchParams }) {
  const { bookingRef, return: returnUrl } = searchParams;

  useEffect(() => {
    if (returnUrl) {
      // Store return URL for later navigation
      sessionStorage.setItem("returnUrl", returnUrl);
    }
  }, [returnUrl]);

  // ... rest of component
}
```

---

## 3. State Management Across Applications

### Shared Authentication Strategy

#### Cookie-Based Authentication

```typescript
// Shared authentication configuration
const AUTH_CONFIG = {
  cookieName: "pegasus_auth_token",
  cookieDomain: ".pegasus.example.com",
  cookieOptions: {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    maxAge: 86400 * 30, // 30 days
  },
};

// Legacy React auth setup
const setAuthCookie = (token: string) => {
  document.cookie = `${AUTH_CONFIG.cookieName}=${token}; ${Object.entries(
    AUTH_CONFIG.cookieOptions,
  )
    .map(([key, value]) => `${key}=${value}`)
    .join("; ")}`;
};

// Next.js auth setup
export const authMiddleware = (req: NextRequest) => {
  const token = req.cookies.get(AUTH_CONFIG.cookieName)?.value;

  if (token) {
    // Validate token and set user context
    return validateToken(token);
  }

  return null;
};
```

#### Session Synchronization

```typescript
// Session synchronization utility
class SessionManager {
  private static instance: SessionManager;

  static getInstance(): SessionManager {
    if (!SessionManager.instance) {
      SessionManager.instance = new SessionManager();
    }
    return SessionManager.instance;
  }

  // Sync session across apps
  syncSession(userData: UserData) {
    // Update session storage
    sessionStorage.setItem("userData", JSON.stringify(userData));

    // Dispatch custom event for other tabs
    window.dispatchEvent(
      new CustomEvent("sessionSync", {
        detail: userData,
      }),
    );

    // Update server-side session if needed
    this.updateServerSession(userData);
  }

  // Listen for session changes
  listenForSessionChanges(callback: (userData: UserData) => void) {
    window.addEventListener("sessionSync", (event: CustomEvent) => {
      callback(event.detail);
    });
  }

  private async updateServerSession(userData: UserData) {
    // API call to update server session
    await fetch("/api/session/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
  }
}
```

### Cross-App Data Sharing

#### Shared Storage Strategy

```typescript
// Cross-app data sharing utilities
class CrossAppDataStore {
  private readonly SHARED_KEYS = {
    USER_PREFERENCES: "pegasus_user_preferences",
    BOOKING_CONTEXT: "pegasus_booking_context",
    SEARCH_HISTORY: "pegasus_search_history",
    CART_ITEMS: "pegasus_cart_items",
  };

  // Store data with expiration
  setData(key: string, data: any, ttl: number = 3600000) {
    // 1 hour default
    const item = {
      data,
      timestamp: Date.now(),
      ttl,
    };

    localStorage.setItem(key, JSON.stringify(item));
  }

  // Retrieve data with expiration check
  getData(key: string): any | null {
    const item = localStorage.getItem(key);

    if (!item) return null;

    const parsed = JSON.parse(item);

    // Check expiration
    if (Date.now() - parsed.timestamp > parsed.ttl) {
      localStorage.removeItem(key);
      return null;
    }

    return parsed.data;
  }

  // Clear expired data
  clearExpiredData() {
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("pegasus_")) {
        this.getData(key); // This will remove if expired
      }
    });
  }
}
```

#### Context Preservation

```typescript
// Booking context preservation
interface BookingContext {
  flightSelection: FlightSelection;
  passengerInfo: PassengerInfo;
  paymentData: PaymentData;
  timestamp: number;
}

class BookingContextManager {
  private static readonly CONTEXT_KEY = "pegasus_booking_context";

  // Save booking context
  saveContext(context: Partial<BookingContext>) {
    const existing = this.getContext();
    const updated = { ...existing, ...context, timestamp: Date.now() };

    new CrossAppDataStore().setData(
      BookingContextManager.CONTEXT_KEY,
      updated,
      1800000, // 30 minutes
    );
  }

  // Retrieve booking context
  getContext(): BookingContext | null {
    return new CrossAppDataStore().getData(BookingContextManager.CONTEXT_KEY);
  }

  // Clear booking context
  clearContext() {
    localStorage.removeItem(BookingContextManager.CONTEXT_KEY);
  }
}
```

---

## 4. Browser History Management

### History API Integration

#### Unified History Management

```typescript
// Cross-app history manager
class CrossAppHistoryManager {
  private historyStack: HistoryEntry[] = [];

  // Add entry to history stack
  pushEntry(entry: HistoryEntry) {
    this.historyStack.push({
      ...entry,
      timestamp: Date.now(),
      app: this.detectCurrentApp(),
    });

    // Keep only last 50 entries
    if (this.historyStack.length > 50) {
      this.historyStack = this.historyStack.slice(-50);
    }
  }

  // Get previous entry
  getPreviousEntry(): HistoryEntry | null {
    return this.historyStack.length > 1
      ? this.historyStack[this.historyStack.length - 2]
      : null;
  }

  // Handle back navigation
  handleBackNavigation(): string | null {
    const previous = this.getPreviousEntry();

    if (previous && previous.app !== this.detectCurrentApp()) {
      // Cross-app navigation
      return previous.url;
    }

    return null;
  }

  private detectCurrentApp(): "legacy" | "nextjs" {
    return window.location.pathname.startsWith("/profile")
      ? "nextjs"
      : "legacy";
  }
}

interface HistoryEntry {
  url: string;
  title: string;
  timestamp: number;
  app: "legacy" | "nextjs";
}
```

#### Back Button Handling

```typescript
// Next.js back button handling
"use client";

import { useEffect, useRouter } from "next/navigation";

const BackButtonHandler = () => {
  const router = useRouter();

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const historyManager = new CrossAppHistoryManager();
      const backUrl = historyManager.handleBackNavigation();

      if (backUrl) {
        // Prevent default back behavior
        event.preventDefault();

        // Navigate to previous app
        window.location.href = backUrl;
      }
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [router]);

  return null;
};
```

---

## 5. Query Parameter Preservation

### Parameter Mapping Strategy

#### URL Parameter Handling

```typescript
// Query parameter preservation utility
class QueryParameterManager {
  // Preserve parameters across app navigation
  preserveParameters(
    url: string,
    additionalParams?: Record<string, string>,
  ): string {
    const currentUrl = new URL(window.location.href);
    const targetUrl = new URL(url, window.location.origin);

    // Preserve specific parameters
    const preservedParams = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
      "ref",
      "source",
      "campaign",
      "locale",
      "currency",
    ];

    preservedParams.forEach((param) => {
      if (currentUrl.searchParams.has(param)) {
        targetUrl.searchParams.set(param, currentUrl.searchParams.get(param)!);
      }
    });

    // Add additional parameters
    if (additionalParams) {
      Object.entries(additionalParams).forEach(([key, value]) => {
        targetUrl.searchParams.set(key, value);
      });
    }

    return targetUrl.pathname + targetUrl.search;
  }

  // Extract booking-specific parameters
  extractBookingParams(): Record<string, string> {
    const url = new URL(window.location.href);
    const bookingParams = [
      "bookingId",
      "pnr",
      "flightId",
      "departureDate",
      "returnDate",
      "passengers",
      "class",
    ];

    const params: Record<string, string> = {};

    bookingParams.forEach((param) => {
      if (url.searchParams.has(param)) {
        params[param] = url.searchParams.get(param)!;
      }
    });

    return params;
  }
}
```

#### Return URL Handling

```typescript
// Return URL management
class ReturnUrlManager {
  private static readonly RETURN_URL_KEY = "pegasus_return_url";

  // Set return URL
  setReturnUrl(url: string, ttl: number = 1800000) {
    // 30 minutes
    new CrossAppDataStore().setData(ReturnUrlManager.RETURN_URL_KEY, url, ttl);
  }

  // Get and clear return URL
  getReturnUrl(): string | null {
    const dataStore = new CrossAppDataStore();
    const returnUrl = dataStore.getData(ReturnUrlManager.RETURN_URL_KEY);

    if (returnUrl) {
      dataStore.clearData(ReturnUrlManager.RETURN_URL_KEY);
    }

    return returnUrl;
  }

  // Handle return navigation
  handleReturnNavigation(defaultUrl: string = "/") {
    const returnUrl = this.getReturnUrl();

    if (returnUrl) {
      window.location.href = returnUrl;
    } else {
      window.location.href = defaultUrl;
    }
  }
}
```

---

## 6. Error Handling and Fallbacks

### Navigation Error Recovery

#### Error Boundary Implementation

```typescript
// Next.js error boundary for navigation
'use client';

import { Component, ErrorInfo, ReactNode } from 'react';

interface NavigationErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class NavigationErrorBoundary extends Component<
  { children: ReactNode },
  NavigationErrorBoundaryState
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): NavigationErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Navigation error:', error, errorInfo);

    // Log error for debugging
    this.logNavigationError(error, errorInfo);
  }

  private logNavigationError(error: Error, errorInfo: ErrorInfo) {
    const errorData = {
      error: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      url: window.location.href,
      userAgent: navigator.userAgent,
      timestamp: Date.now()
    };

    // Send to error tracking service
    fetch('/api/navigation/error', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(errorData)
    }).catch(console.error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <NavigationErrorFallback
          error={this.state.error}
          onRetry={() => this.setState({ hasError: false, error: undefined })}
        />
      );
    }

    return this.props.children;
  }
}

const NavigationErrorFallback = ({ error, onRetry }: {
  error?: Error;
  onRetry: () => void;
}) => {
  const handleGoHome = () => {
    window.location.href = '/';
  };

  return (
    <div className="navigation-error-fallback">
      <h2>Navigation Error</h2>
      <p>Sorry, there was an error navigating to the requested page.</p>
      {error && <p className="error-details">{error.message}</p>}

      <div className="error-actions">
        <button onClick={onRetry}>Try Again</button>
        <button onClick={handleGoHome}>Go Home</button>
      </div>
    </div>
  );
};
```

#### Fallback Navigation Strategy

```typescript
// Fallback navigation utilities
class FallbackNavigation {
  // Safe navigation with fallback
  static safeNavigate(url: string, fallbackUrl: string = "/") {
    try {
      // Validate URL
      const parsedUrl = new URL(url, window.location.origin);

      // Check if URL is accessible
      fetch(parsedUrl.toString(), { method: "HEAD" })
        .then((response) => {
          if (response.ok) {
            window.location.href = url;
          } else {
            window.location.href = fallbackUrl;
          }
        })
        .catch(() => {
          window.location.href = fallbackUrl;
        });
    } catch (error) {
      console.error("Navigation error:", error);
      window.location.href = fallbackUrl;
    }
  }

  // Progressive navigation with retries
  static progressiveNavigation(url: string, maxRetries: number = 3) {
    let attempts = 0;

    const attemptNavigation = () => {
      attempts++;

      try {
        window.location.href = url;
      } catch (error) {
        if (attempts < maxRetries) {
          setTimeout(attemptNavigation, 1000 * attempts);
        } else {
          window.location.href = "/";
        }
      }
    };

    attemptNavigation();
  }
}
```

---

## 7. Performance Optimization

### Preloading Strategies

#### Intelligent Preloading

```typescript
// Cross-app preloading manager
class PreloadManager {
  private static readonly PRELOAD_THRESHOLD = 2000; // 2 seconds

  // Preload likely next pages
  static preloadLikelyPages() {
    const currentPath = window.location.pathname;
    const likelyPages = this.getPredictedPages(currentPath);

    likelyPages.forEach((page) => {
      if (this.shouldPreload(page)) {
        this.preloadPage(page);
      }
    });
  }

  private static getPredictedPages(currentPath: string): string[] {
    const predictions: Record<string, string[]> = {
      "/profile": ["/profile/settings", "/profile/bookings"],
      "/booking": ["/booking/passenger", "/booking/payment"],
      "/check-in": ["/check-in/passenger", "/check-in/payment"],
      "/services": ["/gift-card", "/services/extra-baggage"],
    };

    return predictions[currentPath] || [];
  }

  private static shouldPreload(page: string): boolean {
    // Check if page is in different app
    const currentApp = this.detectApp(window.location.pathname);
    const targetApp = this.detectApp(page);

    return currentApp !== targetApp;
  }

  private static preloadPage(url: string) {
    // Create invisible iframe for preloading
    const iframe = document.createElement("iframe");
    iframe.style.display = "none";
    iframe.src = url;

    document.body.appendChild(iframe);

    // Remove iframe after preload
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 5000);
  }

  private static detectApp(path: string): "legacy" | "nextjs" {
    const nextjsPaths = ["/profile", "/services", "/booking-management"];
    return nextjsPaths.some((p) => path.startsWith(p)) ? "nextjs" : "legacy";
  }
}
```

#### Resource Optimization

```typescript
// Resource optimization for cross-app navigation
class ResourceOptimizer {
  // Optimize resource loading for cross-app navigation
  static optimizeForNavigation(targetApp: "legacy" | "nextjs") {
    if (targetApp === "nextjs") {
      // Preload Next.js specific resources
      this.preloadNextJSResources();
    } else {
      // Preload Legacy React resources
      this.preloadLegacyResources();
    }
  }

  private static preloadNextJSResources() {
    // Preload Next.js chunks
    const nextjsResources = [
      "/_next/static/chunks/main-app.js",
      "/_next/static/chunks/app/layout.js",
      "/_next/static/chunks/app/profile/page.js",
    ];

    nextjsResources.forEach((resource) => {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "script";
      link.href = resource;
      document.head.appendChild(link);
    });
  }

  private static preloadLegacyResources() {
    // Preload Legacy React bundles
    const legacyResources = [
      "/static/js/main.bundle.js",
      "/static/js/vendor.bundle.js",
    ];

    legacyResources.forEach((resource) => {
      const link = document.createElement("link");
      link.rel = "preload";
      link.as = "script";
      link.href = resource;
      document.head.appendChild(link);
    });
  }
}
```

---

## 8. Testing Strategy

### Cross-App Navigation Testing

#### Automated Testing Framework

```typescript
// Cross-app navigation testing utilities
class CrossAppNavigationTest {
  // Test navigation flow
  static async testNavigationFlow(fromPath: string, toPath: string) {
    // Start from legacy app
    await this.navigateToPath(fromPath);

    // Verify current app
    const currentApp = this.detectCurrentApp();

    // Navigate to target path
    await this.navigateToPath(toPath);

    // Verify navigation success
    const targetApp = this.detectCurrentApp();
    const currentPath = window.location.pathname;

    return {
      success: currentPath === toPath,
      fromApp: currentApp,
      toApp: targetApp,
      crossApp: currentApp !== targetApp,
    };
  }

  // Test state preservation
  static async testStatePreservation(testData: any) {
    // Set test data in current app
    sessionStorage.setItem("testData", JSON.stringify(testData));

    // Navigate to other app
    await this.crossAppNavigation();

    // Verify data preservation
    const preservedData = sessionStorage.getItem("testData");

    return {
      success: preservedData === JSON.stringify(testData),
      data: preservedData ? JSON.parse(preservedData) : null,
    };
  }

  // Test back navigation
  static async testBackNavigation() {
    const initialPath = window.location.pathname;

    // Navigate to another page
    await this.navigateToPath("/profile");

    // Trigger back navigation
    window.history.back();

    // Wait for navigation
    await this.waitForNavigation();

    const finalPath = window.location.pathname;

    return {
      success: finalPath === initialPath,
      initialPath,
      finalPath,
    };
  }

  private static async navigateToPath(path: string) {
    window.location.href = path;
    return new Promise((resolve) => setTimeout(resolve, 1000));
  }

  private static async crossAppNavigation() {
    const targetPath =
      this.detectCurrentApp() === "legacy" ? "/profile" : "/booking";
    return this.navigateToPath(targetPath);
  }

  private static detectCurrentApp(): "legacy" | "nextjs" {
    return window.location.pathname.startsWith("/profile")
      ? "nextjs"
      : "legacy";
  }

  private static async waitForNavigation() {
    return new Promise((resolve) => {
      const checkNavigation = () => {
        if (window.location.pathname !== window.location.pathname) {
          resolve(true);
        } else {
          setTimeout(checkNavigation, 100);
        }
      };
      checkNavigation();
    });
  }
}
```

#### Integration Test Scenarios

```typescript
// Integration test scenarios
const navigationTestSuites = [
  {
    name: "Profile to Booking Navigation",
    tests: [
      {
        from: "/profile",
        to: "/booking",
        expectedCrossApp: true,
        preserveAuth: true,
      },
      {
        from: "/profile/settings",
        to: "/booking/passenger",
        expectedCrossApp: true,
        preserveAuth: true,
      },
    ],
  },
  {
    name: "Booking to Profile Navigation",
    tests: [
      {
        from: "/booking",
        to: "/profile",
        expectedCrossApp: true,
        preserveAuth: true,
      },
      {
        from: "/booking/payment",
        to: "/profile/membership",
        expectedCrossApp: true,
        preserveAuth: true,
      },
    ],
  },
  {
    name: "Deep Link Navigation",
    tests: [
      {
        from: "/external-site",
        to: "/profile?return=/booking",
        expectedCrossApp: true,
        preserveAuth: true,
      },
    ],
  },
];
```

---

## 9. Monitoring and Analytics

### Navigation Analytics

#### Cross-App Tracking

```typescript
// Navigation analytics tracking
class NavigationAnalytics {
  // Track navigation events
  static trackNavigation(from: string, to: string, crossApp: boolean) {
    const navigationData = {
      from,
      to,
      crossApp,
      timestamp: Date.now(),
      userAgent: navigator.userAgent,
      sessionId: this.getSessionId(),
      userId: this.getUserId(),
    };

    // Send to analytics service
    this.sendAnalytics("navigation", navigationData);
  }

  // Track navigation performance
  static trackNavigationPerformance(url: string, loadTime: number) {
    const performanceData = {
      url,
      loadTime,
      timestamp: Date.now(),
      connectionType: (navigator as any).connection?.effectiveType,
      deviceType: this.getDeviceType(),
    };

    this.sendAnalytics("navigation_performance", performanceData);
  }

  // Track navigation errors
  static trackNavigationError(error: Error, context: string) {
    const errorData = {
      error: error.message,
      stack: error.stack,
      context,
      url: window.location.href,
      timestamp: Date.now(),
    };

    this.sendAnalytics("navigation_error", errorData);
  }

  private static sendAnalytics(event: string, data: any) {
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event, data }),
    }).catch(console.error);
  }

  private static getSessionId(): string {
    let sessionId = sessionStorage.getItem("analytics_session_id");
    if (!sessionId) {
      sessionId = this.generateId();
      sessionStorage.setItem("analytics_session_id", sessionId);
    }
    return sessionId;
  }

  private static getUserId(): string | null {
    return localStorage.getItem("user_id");
  }

  private static getDeviceType(): string {
    const width = window.innerWidth;
    if (width < 768) return "mobile";
    if (width < 1024) return "tablet";
    return "desktop";
  }

  private static generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}
```

#### Performance Monitoring

```typescript
// Navigation performance monitoring
class NavigationPerformanceMonitor {
  // Monitor navigation performance
  static monitorNavigation() {
    // Monitor page load times
    this.monitorPageLoad();

    // Monitor navigation timing
    this.monitorNavigationTiming();

    // Monitor resource loading
    this.monitorResourceLoading();
  }

  private static monitorPageLoad() {
    window.addEventListener("load", () => {
      const navigation = performance.getEntriesByType(
        "navigation",
      )[0] as PerformanceNavigationTiming;

      const metrics = {
        domContentLoaded:
          navigation.domContentLoadedEventEnd -
          navigation.domContentLoadedEventStart,
        loadComplete: navigation.loadEventEnd - navigation.loadEventStart,
        firstPaint: performance.getEntriesByType("paint")[0]?.startTime,
        firstContentfulPaint:
          performance.getEntriesByType("paint")[1]?.startTime,
        url: window.location.href,
      };

      NavigationAnalytics.trackNavigationPerformance(
        window.location.href,
        metrics.loadComplete,
      );
    });
  }

  private static monitorNavigationTiming() {
    let navigationStart = performance.now();

    // Monitor navigation start
    const originalPushState = history.pushState;
    history.pushState = function (...args) {
      navigationStart = performance.now();
      return originalPushState.apply(this, args);
    };

    // Monitor navigation end
    window.addEventListener("popstate", () => {
      navigationStart = performance.now();
    });

    // Monitor navigation completion
    window.addEventListener("load", () => {
      const navigationTime = performance.now() - navigationStart;
      NavigationAnalytics.trackNavigationPerformance(
        window.location.href,
        navigationTime,
      );
    });
  }

  private static monitorResourceLoading() {
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === "resource") {
          const resource = entry as PerformanceResourceTiming;

          // Track slow resources
          if (resource.duration > 1000) {
            console.warn("Slow resource:", resource.name, resource.duration);
          }
        }
      });
    });

    observer.observe({ entryTypes: ["resource"] });
  }
}
```

---

## 10. Best Practices and Guidelines

### Navigation Best Practices

#### Do's and Don'ts

```markdown
# ✅ Do's

- Always preserve authentication state across apps
- Maintain consistent URL structure
- Implement proper error handling and fallbacks
- Use semantic HTML for navigation elements
- Provide clear visual feedback during navigation
- Test cross-app navigation thoroughly
- Monitor navigation performance
- Implement proper analytics tracking

# ❌ Don'ts

- Don't break the back button functionality
- Don't lose user data during navigation
- Don't create inconsistent user experiences
- Don't ignore accessibility requirements
- Don't assume all users have fast connections
- Don't forget to handle edge cases
- Don't skip error boundary implementation
- Don't ignore mobile navigation patterns
```

#### Code Guidelines

```typescript
// Navigation component guidelines
interface NavigationComponentProps {
  href: string;
  children: React.ReactNode;
  preserveState?: boolean;
  analyticsEvent?: string;
  fallbackUrl?: string;
}

// Example implementation
const SafeNavigationLink: React.FC<NavigationComponentProps> = ({
  href,
  children,
  preserveState = true,
  analyticsEvent,
  fallbackUrl = '/'
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();

    // Preserve state if required
    if (preserveState) {
      preserveNavigationState();
    }

    // Track analytics
    if (analyticsEvent) {
      NavigationAnalytics.trackNavigation(
        window.location.pathname,
        href,
        isCrossAppNavigation(href)
      );
    }

    // Safe navigation with fallback
    FallbackNavigation.safeNavigate(href, fallbackUrl);
  };

  return (
    <a href={href} onClick={handleClick}>
      {children}
    </a>
  );
};
```

This comprehensive cross-app routing and navigation strategy ensures a seamless user experience during the migration period, with proper state management, error handling, performance optimization, and monitoring capabilities.
