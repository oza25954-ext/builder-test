---
layout: default
title: Path Migration Mapping
---

# Path Migration Mapping Table

## Detailed Legacy → Next.js Route Mapping

[← Ana Sayfa](./index.html) | [Migration Plan](./migration-plan.html) | [Migration Documentation](./migration-documentation.html)

## Complete Path Mapping Table

| #                             | Eski Path (Legacy)                | Yeni Path (Next.js)                | Yeni Domain                  | UI Package               | API Package                     | State Strategy                      | Migration Priority | Complexity | Dependencies       |
| ----------------------------- | --------------------------------- | ---------------------------------- | ---------------------------- | ------------------------ | ------------------------------- | ----------------------------------- | ------------------ | ---------- | ------------------ |
| **PROFILE DOMAIN**            |
| 1                             | `/profile`                        | `/profile`                         | `domains/profile`            | `packages/design-system` | `packages/data-access/profile`  | Server Components + Client Boundary | 1 (High)           | Low        | Auth service       |
| 2                             | `/profile/membership`             | `/profile/membership`              | `domains/profile`            | `packages/design-system` | `packages/data-access/profile`  | Server Components + Client Boundary | 1 (High)           | Low        | Profile API        |
| 3                             | `/profile/personal-information`   | `/profile/personal-information`    | `domains/profile`            | `packages/design-system` | `packages/data-access/profile`  | Server Components + Client Boundary | 1 (High)           | Medium     | Validation service |
| 4                             | `/profile/settings`               | `/profile/settings`                | `domains/profile`            | `packages/design-system` | `packages/data-access/profile`  | Server Components + Client Boundary | 1 (High)           | Low        | Settings API       |
| 5                             | `/profile/bookings`               | `/profile/bookings`                | `domains/profile`            | `packages/design-system` | `packages/data-access/profile`  | Server Components + Client Boundary | 1 (High)           | Medium     | Booking API        |
| 6                             | `/profile/travel-documents`       | `/profile/travel-documents`        | `domains/profile`            | `packages/design-system` | `packages/data-access/profile`  | Server Components + Client Boundary | 1 (High)           | Medium     | Document service   |
| **SERVICES DOMAIN**           |
| 7                             | `/services`                       | `/services`                        | `domains/services`           | `packages/design-system` | `packages/data-access/services` | Server Components + Client Boundary | 2 (Medium)         | Low        | Catalog API        |
| 8                             | `/services/extra-baggage`         | `/services/extra-baggage`          | `domains/services`           | `packages/design-system` | `packages/data-access/services` | Server Components + Client Boundary | 2 (Medium)         | Medium     | Payment API        |
| 9                             | `/services/seat-selection`        | `/services/seat-selection`         | `domains/services`           | `packages/design-system` | `packages/data-access/services` | Server Components + Client Boundary | 2 (Medium)         | Medium     | Seat map API       |
| 10                            | `/services/travel-insurance`      | `/services/travel-insurance`       | `domains/services`           | `packages/design-system` | `packages/data-access/services` | Server Components + Client Boundary | 2 (Medium)         | Low        | Insurance API      |
| 11                            | `/gift-card`                      | `/gift-card`                       | `domains/services`           | `packages/design-system` | `packages/data-access/services` | Server Components + Client Boundary | 2 (Medium)         | Medium     | Gift card API      |
| 12                            | `/gift-card/purchase`             | `/gift-card/purchase`              | `domains/services`           | `packages/design-system` | `packages/data-access/services` | Server Components + Client Boundary | 2 (Medium)         | Medium     | Payment API        |
| 13                            | `/gift-card/balance`              | `/gift-card/balance`               | `domains/services`           | `packages/design-system` | `packages/data-access/services` | Server Components + Client Boundary | 2 (Medium)         | Low        | Gift card API      |
| **BOOKING MANAGEMENT DOMAIN** |
| 14                            | `/booking-management`             | `/booking-management`              | `domains/booking-management` | `packages/design-system` | `packages/data-access/booking`  | Server Components + Client Boundary | 3 (Medium)         | Medium     | Booking API        |
| 15                            | `/booking-management/search`      | `/booking-management/search`       | `domains/booking-management` | `packages/design-system` | `packages/data-access/booking`  | Server Components + Client Boundary | 3 (Medium)         | Medium     | Search API         |
| 16                            | `/booking-management/details/:id` | `/booking-management/details/[id]` | `domains/booking-management` | `packages/design-system` | `packages/data-access/booking`  | Server Components + Client Boundary | 3 (Medium)         | Low        | Booking API        |
| 17                            | `/booking-management/modify/:id`  | `/booking-management/modify/[id]`  | `domains/booking-management` | `packages/design-system` | `packages/data-access/booking`  | Server Components + Client Boundary | 3 (Medium)         | High       | Availability API   |
| 18                            | `/booking-management/cancel/:id`  | `/booking-management/cancel/[id]`  | `domains/booking-management` | `packages/design-system` | `packages/data-access/booking`  | Server Components + Client Boundary | 3 (Medium)         | Medium     | Refund API         |
| 19                            | `/boarding-pass`                  | `/boarding-pass`                   | `domains/booking-management` | `packages/design-system` | `packages/data-access/booking`  | Server Components + Client Boundary | 3 (Medium)         | Low        | Document API       |
| 20                            | `/boarding-pass/retrieve`         | `/boarding-pass/retrieve`          | `domains/booking-management` | `packages/design-system` | `packages/data-access/booking`  | Server Components + Client Boundary | 3 (Medium)         | Low        | Document API       |
| **CHECK-IN DOMAIN**           |
| 21                            | `/check-in`                       | `/check-in`                        | `domains/checkin`            | `packages/design-system` | `packages/data-access/checkin`  | Server Components + Client Boundary | 4 (Low)            | Medium     | Check-in API       |
| 22                            | `/check-in/flights`               | `/check-in/flights`                | `domains/checkin`            | `packages/design-system` | `packages/data-access/checkin`  | Server Components + Client Boundary | 4 (Low)            | Low        | Flight API         |
| 23                            | `/check-in/passenger`             | `/check-in/passenger`              | `domains/checkin`            | `packages/design-system` | `packages/data-access/checkin`  | Server Components + Client Boundary | 4 (Low)            | Medium     | Passenger API      |
| 24                            | `/check-in/payment`               | `/check-in/payment`                | `domains/checkin`            | `packages/design-system` | `packages/data-access/checkin`  | Server Components + Client Boundary | 4 (Low)            | Medium     | Payment API        |
| 25                            | `/check-in/boarding-pass`         | `/check-in/boarding-pass`          | `domains/checkin`            | `packages/design-system` | `packages/data-access/checkin`  | Server Components + Client Boundary | 4 (Low)            | Low        | Document API       |
| 26                            | `/check-in/seat-selection`        | `/check-in/seat-selection`         | `domains/checkin`            | `packages/design-system` | `packages/data-access/checkin`  | Server Components + Client Boundary | 4 (Low)            | Medium     | Seat API           |
| **BOOKING FLOW DOMAIN**       |
| 27                            | `/booking`                        | `/booking`                         | `domains/booking`            | `packages/design-system` | `packages/data-access/booking`  | Server Components + Client Boundary | 5 (Low)            | High       | Availability API   |
| 28                            | `/booking/results`                | `/booking/results`                 | `domains/booking`            | `packages/design-system` | `packages/data-access/booking`  | Server Components + Client Boundary | 5 (Low)            | High       | Search API         |
| 29                            | `/booking/passenger`              | `/booking/passenger`               | `domains/booking`            | `packages/design-system` | `packages/data-access/booking`  | Server Components + Client Boundary | 5 (Low)            | High       | Passenger API      |
| 30                            | `/booking/payment`                | `/booking/payment`                 | `domains/booking`            | `packages/design-system` | `packages/data-access/booking`  | Server Components + Client Boundary | 5 (Low)            | High       | Payment API        |
| 31                            | `/booking/payment-success`        | `/booking/payment-success`         | `domains/booking`            | `packages/design-system` | `packages/data-access/booking`  | Server Components + Client Boundary | 5 (Low)            | Medium     | Booking API        |
| 32                            | `/booking/seat-selection`         | `/booking/seat-selection`          | `domains/booking`            | `packages/design-system` | `packages/data-access/booking`  | Server Components + Client Boundary | 5 (Low)            | High       | Seat API           |
| 33                            | `/booking/ancillary-services`     | `/booking/ancillary-services`      | `domains/booking`            | `packages/design-system` | `packages/data-access/booking`  | Server Components + Client Boundary | 5 (Low)            | Medium     | Services API       |
| **KIOSK DOMAIN**              |
| 34                            | `/kiosk`                          | `/kiosk`                           | `domains/kiosk`              | `packages/design-system` | `packages/data-access/kiosk`    | Server Components + Client Boundary | 6 (Low)            | Medium     | Kiosk API          |
| 35                            | `/kiosk/check-in`                 | `/kiosk/check-in`                  | `domains/kiosk`              | `packages/design-system` | `packages/data-access/kiosk`    | Server Components + Client Boundary | 6 (Low)            | High       | Check-in API       |
| 36                            | `/kiosk/payment`                  | `/kiosk/payment`                   | `domains/kiosk`              | `packages/design-system` | `packages/data-access/kiosk`    | Server Components + Client Boundary | 6 (Low)            | High       | Payment API        |
| 37                            | `/kiosk/boarding-pass`            | `/kiosk/boarding-pass`             | `domains/kiosk`              | `packages/design-system` | `packages/data-access/kiosk`    | Server Components + Client Boundary | 6 (Low)            | Medium     | Printer API        |
| **UTILITY PAGES**             |
| 38                            | `/login`                          | `/login`                           | `domains/auth`               | `packages/design-system` | `packages/data-access/auth`     | Server Components + Client Boundary | 1 (High)           | Low        | Auth API           |
| 39                            | `/register`                       | `/register`                        | `domains/auth`               | `packages/design-system` | `packages/data-access/auth`     | Server Components + Client Boundary | 1 (High)           | Medium     | Auth API           |
| 40                            | `/forgot-password`                | `/forgot-password`                 | `domains/auth`               | `packages/design-system` | `packages/data-access/auth`     | Server Components + Client Boundary | 1 (High)           | Low        | Auth API           |
| 41                            | `/reset-password`                 | `/reset-password`                  | `domains/auth`               | `packages/design-system` | `packages/data-access/auth`     | Server Components + Client Boundary | 1 (High)           | Low        | Auth API           |
| 42                            | `/search-widget`                  | `/search-widget`                   | `domains/search`             | `packages/design-system` | `packages/data-access/search`   | Server Components + Client Boundary | 2 (Medium)         | Medium     | Search API         |
| 43                            | `/trip-finder`                    | `/trip-finder`                     | `domains/search`             | `packages/design-system` | `packages/data-access/search`   | Server Components + Client Boundary | 2 (Medium)         | Medium     | Search API         |
| 44                            | `/flexible-search`                | `/flexible-search`                 | `domains/search`             | `packages/design-system` | `packages/data-access/search`   | Server Components + Client Boundary | 2 (Medium)         | High       | Search API         |
| 45                            | `/help`                           | `/help`                            | `domains/help`               | `packages/design-system` | `packages/data-access/help`     | Server Components + Client Boundary | 3 (Medium)         | Low        | CMS API            |
| 46                            | `/contact`                        | `/contact`                         | `domains/help`               | `packages/design-system` | `packages/data-access/help`     | Server Components + Client Boundary | 3 (Medium)         | Low        | Contact API        |
| 47                            | `/terms`                          | `/terms`                           | `domains/legal`              | `packages/design-system` | `packages/data-access/legal`    | Server Components + Client Boundary | 4 (Low)            | Low        | CMS API            |
| 48                            | `/privacy`                        | `/privacy`                         | `domains/legal`              | `packages/design-system` | `packages/data-access/legal`    | Server Components + Client Boundary | 4 (Low)            | Low        | CMS API            |
| 49                            | `/cookies`                        | `/cookies`                         | `domains/legal`              | `packages/design-system` | `packages/data-access/legal`    | Server Components + Client Boundary | 4 (Low)            | Low        | CMS API            |
| 50                            | `/accessibility`                  | `/accessibility`                   | `domains/legal`              | `packages/design-system` | `packages/data-access/legal`    | Server Components + Client Boundary | 4 (Low)            | Low        | CMS API            |

---

## Migration Sequence Strategy

### Phase 1: Foundation (Weeks 1-4)

**Priority 1 - High Impact, Low Complexity**

- Auth pages (login, register, password reset)
- Profile domain (all profile-related pages)
- **Rationale**: Self-contained, high traffic, low dependencies

### Phase 2: Services & Utilities (Weeks 5-8)

**Priority 2 - Medium Impact, Low-Medium Complexity**

- Services domain (gift cards, extra services)
- Search utilities (search widget, trip finder)
- **Rationale**: Transactional but isolated, good for testing

### Phase 3: Management & Support (Weeks 9-12)

**Priority 3 - Medium Impact, Medium Complexity**

- Booking management
- Help & contact pages
- **Rationale**: Read-heavy operations, moderate dependencies

### Phase 4: Check-in Operations (Weeks 13-16)

**Priority 4 - Medium Impact, Medium-High Complexity**

- Check-in domain
- Legal pages
- **Rationale**: Time-sensitive but operationally isolated

### Phase 5: Core Booking (Weeks 17-20)

**Priority 5 - High Impact, High Complexity**

- Main booking flow
- **Rationale**: Most complex, highest dependencies, final milestone

### Phase 6: Specialized Features (Weeks 21-24)

**Priority 6 - Low Impact, High Complexity**

- Kiosk domain
- **Rationale**: Specialized hardware integration, can be parallel

---

## Technical Implementation Details

### State Strategy Breakdown

#### Server Components (Recommended for most pages)

```typescript
// Example: Profile page
export default async function ProfilePage() {
  const profile = await getProfile(); // Server-side data fetching
  const membership = await getMembership();

  return (
    <ProfileLayout>
      <ProfileCard profile={profile} />
      <MembershipStatus membership={membership} />
    </ProfileLayout>
  );
}
```

#### Client Boundary (For interactive components)

```typescript
'use client';

export function ProfileForm({ initialData }: { initialData: Profile }) {
  const [formData, setFormData] = useState(initialData);
  const updateProfile = useUpdateProfileMutation();

  return (
    <form onSubmit={handleSubmit}>
      {/* Interactive form elements */}
    </form>
  );
}
```

### API Package Structure

#### Profile API Example

```typescript
// packages/data-access/src/api/profileApi.ts
export const profileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<Profile, void>({
      query: () => "/profile",
      providesTags: [{ type: "Profile", id: "CURRENT" }],
    }),
    updateProfile: builder.mutation<Profile, Partial<Profile>>({
      query: (data) => ({
        url: "/profile",
        method: "PUT",
        body: data,
      }),
      invalidatesTags: [{ type: "Profile", id: "CURRENT" }],
    }),
  }),
});
```

### Cross-Domain Dependencies

#### Dependency Matrix

| Domain             | Depends On                     | Impact Level |
| ------------------ | ------------------------------ | ------------ |
| Profile            | Auth                           | High         |
| Services           | Payment                        | Medium       |
| Booking Management | Booking, Profile               | High         |
| Check-in           | Booking, Profile               | High         |
| Booking            | Availability, Payment, Profile | Critical     |
| Kiosk              | Check-in, Payment              | Medium       |

### Nginx Configuration Evolution

#### Phase 1 Configuration

```nginx
# Profile domain migration
location ~ ^/(profile|login|register|forgot-password|reset-password) {
  proxy_pass http://pegasus-web-next:4000;
  proxy_set_header Host $host;
  proxy_set_header X-Real-IP $remote_addr;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_set_header X-Forwarded-Proto $scheme;
}

# All other paths to legacy
location / {
  proxy_pass http://pegasus-web:3000;
}
```

#### Phase 2 Configuration

```nginx
# Add services domain
location ~ ^/(profile|login|register|forgot-password|reset-password|services|gift-card|search-widget|trip-finder|flexible-search) {
  proxy_pass http://pegasus-web-next:4000;
}

# Remaining paths to legacy
location / {
  proxy_pass http://pegasus-web:3000;
}
```

#### Final Configuration

```nginx
# All paths to Next.js
location / {
  proxy_pass http://pegasus-web-next:4000;
}
```

---

## Risk Assessment by Path

### High-Risk Paths

1. **Booking Flow** (`/booking/*`) - Core business logic
2. **Payment Processing** (`/payment`, `/check-in/payment`) - Financial transactions
3. **Check-in** (`/check-in/*`) - Time-sensitive operations

### Medium-Risk Paths

1. **Profile Management** (`/profile/*`) - User data
2. **Booking Management** (`/booking-management/*`) - Post-booking operations
3. **Services** (`/services/*`) - Additional revenue streams

### Low-Risk Paths

1. **Static Pages** (`/terms`, `/privacy`) - Informational content
2. **Help Pages** (`/help`, `/contact`) - Support functions
3. **Search Utilities** (`/search-widget`) - Lead generation

---

## Testing Strategy per Migration Phase

### Phase 1 Testing

- Cross-app authentication validation
- Profile data consistency
- Session management testing
- Performance benchmarking

### Phase 2 Testing

- Transaction integrity
- Payment flow validation
- Search functionality testing
- API response consistency

### Phase 3-6 Testing

- End-to-end user journey testing
- Cross-domain data synchronization
- Load testing for high-traffic paths
- Accessibility compliance validation

---

## Success Metrics

### Technical Metrics

- Page load time (< 2 seconds)
- First Contentful Paint (< 1.5 seconds)
- Bundle size reduction (> 30%)
- Error rate reduction (> 50%)

### Business Metrics

- Conversion rate maintenance
- User session continuity
- Support ticket reduction
- Development velocity improvement

This comprehensive mapping table provides a clear roadmap for the incremental migration, ensuring minimal disruption to users while modernizing the technology stack.
