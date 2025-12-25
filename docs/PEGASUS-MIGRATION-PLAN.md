---
layout: default
title: Migration Plan
---

# Pegasus Web Migration Plan: Legacy React → Next.js

## Path-Based Incremental Rewrite Strategy

[← Ana Sayfa](./index.html) | [Migration Documentation](./migration-documentation.html) | [Implementation Plan](./implementation-plan.html)

## 1. PROJE ANALİZİ

### A. Tüm Modüller / Domainler / Ekranlar

#### 1. Booking Domain

| Ekran               | Path                       | İşlevi                | API'ler                                 | State                               | Side Effects                                 |
| ------------------- | -------------------------- | --------------------- | --------------------------------------- | ----------------------------------- | -------------------------------------------- |
| Availability Search | `/booking`                 | Uçuş arama ve seçim   | `/availability` POST                    | Redux: availability, searchCriteria | API polling, analytics tracking              |
| Passenger Info      | `/booking/passenger`       | Yolcu bilgileri girme | `/passenger-info` POST                  | Redux: passengers, booking          | Form validation, analytics                   |
| Payment             | `/booking/payment`         | Ödeme işlemi          | `/payment` POST, `/payment-methods` GET | Redux: payment, booking             | Payment gateway integration, fraud detection |
| Payment Success     | `/booking/payment-success` | Ödeme sonrası onay    | `/booking-confirmation` GET             | Redux: booking, payment             | Email triggers, analytics events             |
| Seat Selection      | `/booking/seat-selection`  | Koltuk seçimi         | `/seats` GET, `/seat-reservation` POST  | Redux: seats, booking               | Real-time seat updates, WebSocket            |

#### 2. Check-in Domain

| Ekran              | Path                      | İşlevi           | API'ler                   | State                      | Side Effects                      |
| ------------------ | ------------------------- | ---------------- | ------------------------- | -------------------------- | --------------------------------- |
| Flight List        | `/check-in`               | Uçuş listesi     | `/checkin/flights` GET    | Redux: flights, checkin    | Timer for check-in deadline       |
| Passenger Check-in | `/check-in/passenger`     | Yolcu check-in   | `/checkin/passenger` POST | Redux: passengers, checkin | Document generation, baggage calc |
| Payment            | `/check-in/payment`       | Ek ücret ödemesi | `/checkin/payment` POST   | Redux: payment, checkin    | Payment processing                |
| Boarding Pass      | `/check-in/boarding-pass` | Biniş kartı      | `/boarding-pass` GET      | Redux: boardingPass        | PDF generation, email send        |

#### 3. Profile Domain

| Ekran            | Path                            | İşlevi              | API'ler                                       | State                       | Side Effects                    |
| ---------------- | ------------------------------- | ------------------- | --------------------------------------------- | --------------------------- | ------------------------------- |
| Profile Overview | `/profile`                      | Profil ana sayfa    | `/profile` GET                                | Redux: profile, membership  | Analytics, session refresh      |
| Membership       | `/profile/membership`           | Üyelik bilgileri    | `/membership` GET, `/membership/benefits` GET | Redux: membership, tier     | Tier calculation, benefits sync |
| Personal Info    | `/profile/personal-information` | Kişisel bilgiler    | `/profile/personal` GET, PUT                  | Redux: profile              | Validation, audit logging       |
| Settings         | `/profile/settings`             | Ayarlar             | `/profile/settings` GET, PUT                  | Redux: settings             | Preference persistence          |
| Booking History  | `/profile/bookings`             | Rezervasyon geçmişi | `/bookings` GET                               | Redux: bookings, pagination | Infinite scroll, caching        |

#### 4. Management Domain

| Ekran              | Path                         | İşlevi                 | API'ler                     | State                         | Side Effects                            |
| ------------------ | ---------------------------- | ---------------------- | --------------------------- | ----------------------------- | --------------------------------------- |
| Booking Management | `/booking-management`        | Rezervasyon yönetimi   | `/manage-booking` GET, POST | Redux: managedBookings        | Search, filtering, status updates       |
| Modify Booking     | `/booking-management/modify` | Rezervasyon değişiklik | `/booking/modify` POST      | Redux: booking, modifications | Price recalculation, availability check |
| Cancel Booking     | `/booking-management/cancel` | İptal işlemi           | `/booking/cancel` POST      | Redux: booking, cancellation  | Refund processing, notifications        |

#### 5. Services Domain

| Ekran         | Path             | İşlevi             | API'ler                       | State               | Side Effects                        |
| ------------- | ---------------- | ------------------ | ----------------------------- | ------------------- | ----------------------------------- |
| Services      | `/services`      | Hizmetler          | `/services` GET               | Redux: services     | Dynamic pricing, availability       |
| Gift Card     | `/gift-card`     | Hediye kartı       | `/gift-card` GET, POST        | Redux: giftCard     | Payment integration, email delivery |
| Boarding Pass | `/boarding-pass` | Biniş kartı erişim | `/boarding-pass/retrieve` GET | Redux: boardingPass | QR code generation, offline access  |

#### 6. Kiosk Domain

| Ekran          | Path              | İşlevi          | API'ler               | State                 | Side Effects                        |
| -------------- | ----------------- | --------------- | --------------------- | --------------------- | ----------------------------------- |
| Kiosk Home     | `/kiosk`          | Kiosk ana sayfa | `/kiosk/init` GET     | Redux: kiosk, session | Session timeout, language selection |
| Kiosk Check-in | `/kiosk/check-in` | Kiosk check-in  | `/kiosk/checkin` POST | Redux: kiosk, checkin | Printer integration, scanner        |
| Kiosk Payment  | `/kiosk/payment`  | Kiosk ödeme     | `/kiosk/payment` POST | Redux: kiosk, payment | Hardware payment terminal           |

### B. API Endpoints Analizi

#### Core Booking APIs

```javascript
// Legacy API Structure
/api/availability              // POST - Uçuş arama
/api/booking                   // POST - Rezervasyon oluşturma
/api/booking/{id}             // GET - Rezervasyon detayı
/api/booking/{id}/modify      // POST - Rezervasyon değişiklik
/api/booking/{id}/cancel      // POST - Rezervasyon iptal
/api/payment/methods          // GET - Ödeme yöntemleri
/api/payment/process          // POST - Ödeme işlemi
```

#### Profile APIs

```javascript
/api/profile                   // GET, PUT - Profil bilgileri
/api/profile/membership        // GET - Üyelik bilgileri
/api/profile/bookings         // GET - Rezervasyon geçmişi
/api/profile/settings         // GET, PUT - Ayarlar
/api/profile/preferences      // GET, PUT - Tercihler
```

#### Check-in APIs

```javascript
/api/checkin/flights          // GET - Check-in uçuşları
/api/checkin/passenger        // POST - Yolcu check-in
/api/checkin/payment          // POST - Check-in ödemesi
/api/boarding-pass            // GET - Biniş kartı
```

#### Error Handling Patterns

- **Legacy**: Manual try-catch with Redux error actions
- **Next.js**: RTK Query automatic error handling with retry logic

### C. State Mimarisi

#### Legacy Redux Store Structure

```javascript
{
  availability: {
    flights: [],
    criteria: {},
    loading: false,
    error: null
  },
  booking: {
    current: null,
    passengers: [],
    payment: {},
    loading: false
  },
  profile: {
    user: null,
    membership: null,
    settings: {}
  },
  checkin: {
    flights: [],
    passengers: [],
    boardingPass: null
  },
  auth: {
    token: null,
    isAuthenticated: false,
    user: null
  }
}
```

#### Cross-Flow Dependencies

- Booking flow → Profile (membership benefits)
- Check-in flow → Booking (reservation data)
- Profile → All flows (authentication, preferences)

### D. Routing Yapısı

#### Legacy React Router v5

```javascript
// 50+ routes defined in Routes.jsx
<Route path="/booking" component={AvailabilityContainer} exact />
<Route path="/booking/passenger" component={PassengerContainer} />
<Route path="/booking/payment" component={PaymentContainer} />
<Route path="/profile" component={ProfileContainer} exact />
<Route path="/profile/:section" component={ProfileSectionContainer} />
```

#### Auth/Role Guards

```javascript
// HOC pattern for route protection
const ProtectedRoute = ({ component: Component, ...rest }) => (
  <Route
    {...rest}
    render={(props) =>
      isAuthenticated() ? <Component {...props} /> : <Redirect to="/login" />
    }
  />
);
```

### E. UI Yapısı

#### Component Tree Analysis

```
App
├── Header (Navigation, UserMenu)
├── Router
│   ├── Booking
│   │   ├── Availability
│   │   ├── PassengerForm
│   │   └── Payment
│   ├── Profile
│   │   ├── ProfileCard
│   │   ├── MembershipStatus
│   │   └── SettingsForm
│   └── CheckIn
│       ├── FlightList
│       └── PassengerCheckIn
└── Footer
```

#### MUI/Theme Analysis

- **Legacy**: MUI v5 with custom theme provider
- **Next.js**: MUI v7 with Next.js integration and CSS-in-JS optimization

### F. Utilities & Cross-Cutting Concerns

#### Error Handling

```javascript
// Legacy: Manual error boundaries and Redux error state
class ErrorBoundary extends Component {
  componentDidCatch(error, errorInfo) {
    this.props.logError(error, errorInfo);
  }
}
```

#### Session Management

```javascript
// Legacy: Manual token refresh with axios interceptors
axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await refreshToken();
      return axios.request(error.config);
    }
    return Promise.reject(error);
  },
);
```

### G. Teknik Borç Analizi

#### Legacy Anti-Patterns

1. **Massive Components**: 1900+ line components (Availability.jsx)
2. **Manual State Management**: Redux without toolkit, excessive boilerplate
3. **Tight Coupling**: Components directly accessing Redux store
4. **No Type Safety**: Partial TypeScript implementation
5. **Performance Issues**: No code splitting, large bundle sizes
6. **Testing Gaps**: No unit tests, only E2E with Cypress
7. **Build Complexity**: Custom Webpack 4 configuration
8. **Dependency Issues**: Outdated packages, security vulnerabilities

---

## 2. PATH-BASED MIGRATION ANALİZİ

### A. Path Bazlı Git-Gel Stratejisi

#### Öncelik Sıralaması (Bağımsız Domainler Önce)

1. **Profile Domain** (/profile/\*) - En bağımsız, self-contained
2. **Services Domain** (/services, /gift-card) - Minimum bağımlılık
3. **Booking Management** (/booking-management/\*) - Read-heavy operations
4. **Check-in Domain** (/check-in/\*) - Time-sensitive but isolated
5. **Booking Flow** (/booking/\*) - En karmaşık, en sona

#### Nginx Reverse Proxy Konfigürasyonu

```nginx
# Phase 1: Profile migration
location /profile {
  proxy_pass http://pegasus-web-next:4000;
  proxy_set_header Host $host;
  proxy_set_header X-Real-IP $remote_addr;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_set_header X-Forwarded-Proto $scheme;
}

location /services {
  proxy_pass http://pegasus-web-next:4000;
}

# All other paths go to legacy
location / {
  proxy_pass http://pegasus-web:3000;
}
```

### B. Eski → Yeni Path Mapping Tablosu

| Eski Path             | Yeni Path             | Yeni Domain                  | UI Package               | API Package                  | State Strategy                      | Migration Priority |
| --------------------- | --------------------- | ---------------------------- | ------------------------ | ---------------------------- | ----------------------------------- | ------------------ |
| `/profile`            | `/profile`            | `domains/profile`            | `packages/design-system` | `packages/services/profile`  | Server Components + Client Boundary | 1 (High)           |
| `/profile/membership` | `/profile/membership` | `domains/profile`            | `packages/design-system` | `packages/services/profile`  | Server Components + Client Boundary | 1 (High)           |
| `/profile/settings`   | `/profile/settings`   | `domains/profile`            | `packages/design-system` | `packages/services/profile`  | Server Components + Client Boundary | 1 (High)           |
| `/profile/bookings`   | `/profile/bookings`   | `domains/profile`            | `packages/design-system` | `packages/services/profile`  | Server Components + Client Boundary | 1 (High)           |
| `/services`           | `/services`           | `domains/services`           | `packages/design-system` | `packages/services/services` | Server Components + Client Boundary | 2 (Medium)         |
| `/gift-card`          | `/gift-card`          | `domains/services`           | `packages/design-system` | `packages/services/services` | Server Components + Client Boundary | 2 (Medium)         |
| `/booking-management` | `/booking-management` | `domains/booking-management` | `packages/design-system` | `packages/services/booking`  | Server Components + Client Boundary | 3 (Medium)         |
| `/check-in`           | `/check-in`           | `domains/checkin`            | `packages/design-system` | `packages/services/checkin`  | Server Components + Client Boundary | 4 (Low)            |
| `/booking`            | `/booking`            | `domains/booking`            | `packages/design-system` | `packages/services/booking`  | Server Components + Client Boundary | 5 (Low)            |

### C. Yeni Projedeki Mimari Yerleşim

#### Domain Structure Example (Profile)

```
packages/domains/profile/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # /profile (Server Component)
│   │   ├── membership/
│   │   │   └── page.tsx               # /profile/membership
│   │   ├── settings/
│   │   │   └── page.tsx               # /profile/settings
│   │   └── bookings/
│   │       └── page.tsx               # /profile/bookings
│   ├── components/
│   │   ├── ProfileCard.tsx            # Client Component
│   │   ├── MembershipStatus.tsx        # Client Component
│   │   └── BookingHistory.tsx          # Client Component
│   ├── hooks/
│   │   ├── useProfile.ts              # Client state logic
│   │   └── useBookings.ts             # Client state logic
│   └── api/
│       └── profileApi.ts              # RTK Query endpoints
```

### D. Refactor Gereksinimleri

#### Component Refactor Pattern

```typescript
// Legacy: 1900+ line component
class Availability extends Component {
  // Massive component with mixed concerns
}

// New: Split into focused components
export default function AvailabilityPage() {
  return (
    <AvailabilityLayout>
      <SearchForm />
      <FlightResults />
      <FiltersPanel />
    </AvailabilityLayout>
  );
}
```

#### Hook Refactor Pattern

```typescript
// Legacy: Redux mapStateToProps
const mapStateToProps = (state) => ({
  profile: state.profile.user,
  loading: state.profile.loading,
  error: state.profile.error,
});

// New: Custom hook with RTK Query
export function useProfile() {
  const {
    data: profile,
    isLoading: loading,
    error,
  } = profileApi.useGetProfileQuery();

  return { profile, loading, error };
}
```

### E. State Yönetimi Migration Planı

#### Redux → Server Components + Minimal Client State

```typescript
// Legacy: Global Redux state
const initialState = {
  profile: null,
  loading: false,
  error: null,
};

// New: Server state (RTK Query) + Client state (Zustand)
// Server state: Automatic caching, synchronization
// Client state: UI state only (form inputs, modals, etc.)
```

#### Cross-App Authentication

```typescript
// Shared cookie-based authentication
// Both apps read from same HTTP-only cookie
// Token refresh handled centrally

// Legacy: localStorage token
localStorage.setItem('pegasus_auth_token', token);

// New: HTTP-only cookie + Zustand for UI state
Set-Cookie: pegasus_auth_token=xxx; HttpOnly; Secure; SameSite=Strict
```

### F. Cross-App Routing ve Back Navigation

#### Navigation Scenarios

```typescript
// Scenario 1: Legacy → Next.js
// User in /booking (legacy) clicks /profile (Next.js)
// Nginx routes to Next.js, seamless transition

// Scenario 2: Next.js → Legacy
// User in /profile (Next.js) clicks /booking (legacy)
// Nginx routes to legacy, maintains session

// Scenario 3: Back navigation
// Browser back button works correctly across apps
// History API managed properly
```

#### Query Parameter Preservation

```typescript
// Maintain search params across app boundaries
// Example: /booking?from=IST&to=LHR → /profile?return=/booking?from=IST&to=LHR
```

### G. Performance ve Observability Planı

#### Performance Optimizations

```typescript
// Next.js automatic optimizations
- Automatic code splitting
- Image optimization
- Font optimization
- Bundle analysis
- Core Web Vitals monitoring
```

#### Cross-App Analytics

```typescript
// Consistent tracking across both apps
// Same analytics library, same data format
// Cross-domain session tracking
```

### H. Risk Analizi ve Önceliklendirilmiş Migration Roadmap

#### Risk Matrix

| Risk                          | Probability | Impact | Mitigation                   |
| ----------------------------- | ----------- | ------ | ---------------------------- |
| Session inconsistency         | Medium      | High   | Shared cookie authentication |
| Performance regression        | Low         | Medium | Gradual rollout, monitoring  |
| Data synchronization          | Medium      | High   | RTK Query cache invalidation |
| User experience fragmentation | High        | Medium | Consistent UI components     |
| Deployment complexity         | Medium      | Medium | Automated CI/CD pipelines    |

---

## 3. ÜRETİLEN ÇIKTILAR

### A. Legacy Feature Extraction (Complete List)

#### Booking Domain Features

- Flight search with filters
- Multi-passenger booking
- Seat selection
- Payment processing
- Booking confirmation
- Booking modification
- Booking cancellation

#### Profile Domain Features

- User profile management
- Membership tier display
- Personal information updates
- Settings management
- Booking history
- Loyalty points display

#### Check-in Domain Features

- Flight check-in
- Baggage handling
- Seat selection during check-in
- Boarding pass generation
- Mobile boarding pass

#### Services Domain Features

- Additional services purchase
- Gift card purchase and redemption
- Travel insurance
- Upgrades and extras

### B. Domain Bazlı Gruplandırma

#### Independent Domains (Priority 1)

- Profile (self-contained, read-heavy)
- Services (transactional, isolated)

#### Semi-Dependent Domains (Priority 2-3)

- Booking Management (depends on booking data)
- Check-in (time-sensitive but isolated)

#### Core Domains (Priority 4-5)

- Booking Flow (complex, many dependencies)

### C. Detaylı Incremental Rewrite Roadmap

#### Phase 1: Discovery & Extraction (Weeks 1-4)

- [ ] Complete feature inventory
- [ ] API contract documentation
- [ ] Component dependency mapping
- [ ] State flow analysis
- [ ] Performance baseline measurement

#### Phase 2: Domain Migration (Weeks 5-20)

**Sprint 1-2: Profile Domain**

- [ ] Profile overview page
- [ ] Membership status
- [ ] Settings management
- [ ] Booking history
- [ ] Nginx configuration update

**Sprint 3-4: Services Domain**

- [ ] Services catalog
- [ ] Gift card functionality
- [ ] Payment integration
- [ ] Nginx configuration update

**Sprint 5-6: Booking Management**

- [ ] Booking list and search
- [ ] Booking modification
- [ ] Booking cancellation
- [ ] Nginx configuration update

**Sprint 7-8: Check-in Domain**

- [ ] Flight check-in flow
- [ ] Boarding pass generation
- [ ] Mobile check-in
- [ ] Nginx configuration update

**Sprint 9-10: Booking Flow**

- [ ] Flight search
- [ ] Passenger information
- [ ] Payment processing
- [ ] Confirmation flow
- [ ] Final Nginx configuration

#### Phase 3: Full Switch-over (Weeks 21-24)

- [ ] Legacy app read-only mode
- [ ] Final testing and validation
- [ ] Performance optimization
- [ ] Documentation update
- [ ] Team training

### D. Cross-App Routing Geri Dönüş Akış Senaryoları

#### Navigation Flow Diagram

```mermaid
graph TD
    A[User in Legacy /booking] --> B[Clicks /profile]
    B --> C[Nginx routes to Next.js]
    C --> D[Profile page loads]
    D --> E[User clicks back]
    E --> F[Browser goes to /booking]
    F --> G[Nginx routes to Legacy]
    G --> H[Booking page restores state]
```

#### State Preservation Strategy

```typescript
// Cross-app state preservation
// 1. URL state preservation
// 2. Session storage for temporary state
// 3. Server-side state synchronization
// 4. Consistent authentication
```

### E. Teknik Borç Listesi

#### High Priority Technical Debt

1. **Component Size**: Break down 1900+ line components
2. **State Management**: Migrate from Redux v3 to RTK Query
3. **Type Safety**: Complete TypeScript migration
4. **Testing**: Add unit and integration tests
5. **Performance**: Implement code splitting and lazy loading
6. **Security**: Update dependencies, implement CSP

#### Medium Priority Technical Debt

1. **Error Handling**: Implement comprehensive error boundaries
2. **Logging**: Centralized logging system
3. **Monitoring**: APM integration
4. **Documentation**: API and component documentation
5. **Accessibility**: WCAG 2.1 compliance

### F. Yeni Next.js Domain Mimarisi Önerisi

#### Monorepo Structure

```
pegasus-web-next/
├── apps/
│   ├── web/                    # Main Next.js app
│   └── storybook/              # Component documentation
├── packages/
│   ├── domains/                # Business domains
│   │   ├── profile/
│   │   ├── booking/
│   │   ├── checkin/
│   │   └── services/
│   ├── services/               # API & RTK Query clients
│   ├── store/                  # Redux Toolkit app state
│   ├── design-system/          # UI components
│   ├── state/                  # Zustand stores
│   └── config/                 # Shared config
└── docker/
    ├── hybrid/                 # Hybrid deployment
    └── production/             # Full Next.js deployment
```

### G. Nginx Reverse Proxy Co-Existence Mimarisi

#### Progressive Migration Configuration

```nginx
# Phase 1: Profile only
location /profile {
  proxy_pass http://pegasus-web-next:4000;
}

# Phase 2: Profile + Services
location /profile {
  proxy_pass http://pegasus-web-next:4000;
}
location /services {
  proxy_pass http://pegasus-web-next:4000;
}

# Phase 3: Profile + Services + Booking Management
location /profile {
  proxy_pass http://pegasus-web-next:4000;
}
location /services {
  proxy_pass http://pegasus-web-next:4000;
}
location /booking-management {
  proxy_pass http://pegasus-web-next:4000;
}

# Phase 4: All except core booking
location ~ ^/(profile|services|booking-management|check-in) {
  proxy_pass http://pegasus-web-next:4000;
}

# Phase 5: Full migration
location / {
  proxy_pass http://pegasus-web-next:4000;
}
```

### H. Risk + Mitigation Planı

#### High-Risk Scenarios

**1. Session Loss During Migration**

- **Risk**: Users logged out when switching between apps
- **Mitigation**: Shared HTTP-only authentication cookies
- **Testing**: Cross-app session validation

**2. Data Inconsistency**

- **Risk**: Different apps showing different data
- **Mitigation**: RTK Query cache invalidation, real-time sync
- **Testing**: Data consistency validation tests

**3. Performance Regression**

- **Risk**: Slower page loads during migration
- **Mitigation**: Performance monitoring, gradual rollout
- **Testing**: Core Web Vitals monitoring

**4. User Experience Fragmentation**

- **Risk**: Inconsistent UI/UX between apps
- **Mitigation**: Shared design system, component library
- **Testing**: Visual regression testing

#### Deployment Risk Mitigation

```yaml
# Blue-Green Deployment Strategy
staging:
  - Test migration paths
  - Validate cross-app functionality
  - Performance testing

production:
  - Gradual traffic shifting
  - Real-time monitoring
  - Instant rollback capability
```

---

## Sonuç

Bu kapsamlı migration planı, pegasus-web legacy React uygulamasının Next.js tabanlı yeni projeye path bazlı, adım adım taşınmasını sağlar. Stratejinin temel avantajları:

1. **Sürekli İşletim**: Her iki uygulamanın aynı anda çalışması
2. **Risk Azaltma**: Domain bazlı kademeli geçiş
3. **Performans**: Next.js modernizasyonunun faydaları
4. **Geliştirici Verimliliği**: Modern teknoloji stack'i
5. **Kullanıcı Deneyimi**: Kesintisiz geçiş deneyimi

Bu plan sayesinde 6 ay içinde tam migration tamamlanabilir ve modern, performanslı, bakımı kolay bir web uygulamasına sahip olunur.
