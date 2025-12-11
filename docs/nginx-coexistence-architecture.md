---
layout: default
title: Nginx Co-Existence Architecture
---

# Nginx Reverse Proxy Co-Existence Architecture

## Hybrid Deployment Strategy for Legacy React + Next.js

[← Ana Sayfa](./index.html) | [Migration Plan](./migration-plan.html) | [Migration Documentation](./migration-documentation.html)

## Architecture Overview

### Deployment Topology

```mermaid
graph TB
    Internet[Internet Users] --> LB[Load Balancer]
    LB --> Nginx[Nginx Reverse Proxy]
    Nginx -->|/profile*| NextJS[pegasus-web-next:4000]
    Nginx -->|/services*| NextJS
    Nginx -->|/booking-management*| NextJS
    Nginx -->|/*| Legacy[pegasus-web:3000]

    NextJS --> Redis[Redis Cache]
    Legacy --> Redis
    NextJS --> DB[(Database)]
    Legacy --> DB
    NextJS --> API[Backend APIs]
    Legacy --> API
```

### Container Architecture

```yaml
# docker-compose.hybrid.yml
version: "3.8"
services:
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/hybrid:/etc/nginx/conf.d
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - pegasus-web
      - pegasus-web-next

  pegasus-web:
    build: ./pegasus-web
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - API_URL=https://api.example.com

  pegasus-web-next:
    build: ./pegasus-web-next
    ports:
      - "4000:4000"
    environment:
      - NODE_ENV=production
      - API_URL=https://api.example.com
      - REDIS_URL=redis://redis:6379
```

---

## Phase-Based Nginx Configuration

### Phase 0: Baseline (All Legacy)

```nginx
# nginx/conf.d/00-baseline.conf
upstream legacy {
    server pegasus-web:3000;
}

upstream nextjs {
    server pegasus-web-next:4000;
}

server {
    listen 80;
    server_name pegasus.example.com;

    # All traffic to legacy
    location / {
        proxy_pass http://legacy;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Phase 1: Profile Domain Migration

```nginx
# nginx/conf.d/01-profile-migration.conf
server {
    listen 80;
    server_name pegasus.example.com;

    # Profile domain to Next.js
    location ~ ^/(profile|login|register|forgot-password|reset-password) {
        proxy_pass http://nextjs;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        # Handle Next.js specific headers
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Forwarded-Server $host;
    }

    # All other traffic to legacy
    location / {
        proxy_pass http://legacy;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Phase 2: Services Domain Migration

```nginx
# nginx/conf.d/02-services-migration.conf
server {
    listen 80;
    server_name pegasus.example.com;

    # Profile + Services to Next.js
    location ~ ^/(profile|login|register|forgot-password|reset-password|services|gift-card|search-widget|trip-finder|flexible-search) {
        proxy_pass http://nextjs;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Forwarded-Server $host;
    }

    # Legacy paths
    location / {
        proxy_pass http://legacy;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Phase 3: Booking Management Migration

```nginx
# nginx/conf.d/03-booking-management-migration.conf
server {
    listen 80;
    server_name pegasus.example.com;

    # Migrated domains to Next.js
    location ~ ^/(profile|login|register|forgot-password|reset-password|services|gift-card|search-widget|trip-finder|flexible-search|booking-management|boarding-pass|help|contact) {
        proxy_pass http://nextjs;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Forwarded-Server $host;
    }

    # Core booking and check-in still legacy
    location / {
        proxy_pass http://legacy;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Phase 4: Check-in Domain Migration

```nginx
# nginx/conf.d/04-checkin-migration.conf
server {
    listen 80;
    server_name pegasus.example.com;

    # Most domains migrated
    location ~ ^/(profile|login|register|forgot-password|reset-password|services|gift-card|search-widget|trip-finder|flexible-search|booking-management|boarding-pass|help|contact|check-in|terms|privacy|cookies|accessibility) {
        proxy_pass http://nextjs;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Forwarded-Server $host;
    }

    # Core booking flow still legacy
    location / {
        proxy_pass http://legacy;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Phase 5: Full Migration

```nginx
# nginx/conf.d/05-full-migration.conf
server {
    listen 80;
    server_name pegasus.example.com;

    # All traffic to Next.js
    location / {
        proxy_pass http://nextjs;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Forwarded-Server $host;
    }
}
```

---

## Advanced Configuration Features

### SSL/TLS Configuration

```nginx
# nginx/conf.d/ssl.conf
server {
    listen 443 ssl http2;
    server_name pegasus.example.com;

    ssl_certificate /etc/nginx/ssl/pegasus.crt;
    ssl_certificate_key /etc/nginx/ssl/pegasus.key;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512;
    ssl_prefer_server_ciphers off;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;

    # HSTS
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Include migration-specific config
    include /etc/nginx/conf.d/migration/*.conf;
}
```

### Health Check Configuration

```nginx
# nginx/conf.d/health-check.conf
upstream legacy {
    server pegasus-web:3000 max_fails=3 fail_timeout=30s;
}

upstream nextjs {
    server pegasus-web-next:4000 max_fails=3 fail_timeout=30s;
}

# Health check endpoints
location /health/legacy {
    access_log off;
    proxy_pass http://legacy/health;
}

location /health/nextjs {
    access_log off;
    proxy_pass http://nextjs/api/health;
}
```

### Caching Strategy

```nginx
# nginx/conf.d/cache.conf
# Static assets from Next.js
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
    proxy_pass http://nextjs;
    expires 1y;
    add_header Cache-Control "public, immutable";
    add_header X-Cache-Status "STATIC";
}

# API responses with different cache times
location ~ ^/api/(profile|services) {
    proxy_pass http://nextjs;
    proxy_cache api_cache;
    proxy_cache_valid 200 5m;
    proxy_cache_valid 404 1m;
    add_header X-Cache-Status $upstream_cache_status;
}

# No caching for dynamic content
location ~ ^/(booking|check-in|payment) {
    proxy_pass http://legacy;
    proxy_no_cache 1;
    proxy_cache_bypass 1;
    add_header X-Cache-Status "DYNAMIC";
}
```

### Rate Limiting

```nginx
# nginx/conf.d/rate-limit.conf
# Rate limiting for API endpoints
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
limit_req_zone $binary_remote_addr zone=auth:10m rate=5r/s;

# Apply rate limiting
location ~ ^/api/(login|register|forgot-password) {
    limit_req zone=auth burst=5 nodelay;
    proxy_pass http://nextjs;
}

location ~ ^/api/ {
    limit_req zone=api burst=20 nodelay;
    proxy_pass http://nextjs;
}
```

---

## Cross-App Session Management

### Cookie Configuration

```nginx
# nginx/conf.d/session.conf
# Ensure cookies work across both apps
location / {
    # Forward authentication cookies
    proxy_pass $upstream;
    proxy_cookie_path / "/; Secure; HttpOnly; SameSite=Strict";

    # Handle session affinity if needed
    ip_hash;
}
```

### Header Management

```nginx
# nginx/conf.d/headers.conf
# Security headers
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';" always;

# CORS headers for API
location ~ ^/api/ {
    add_header Access-Control-Allow-Origin "https://pegasus.example.com";
    add_header Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS";
    add_header Access-Control-Allow-Headers "Authorization, Content-Type";
    add_header Access-Control-Allow-Credentials "true";
}
```

---

## Monitoring and Logging

### Access Log Configuration

```nginx
# nginx/conf.d/logging.conf
# Custom log format for migration tracking
log_format migration '$remote_addr - $remote_user [$time_local] '
                    '"$request" $status $body_bytes_sent '
                    '"$http_referer" "$http_user_agent" '
                    'upstream=$upstream_addr '
                    'response_time=$upstream_response_time '
                    'cache_status=$upstream_cache_status';

access_log /var/log/nginx/migration_access.log migration;
error_log /var/log/nginx/migration_error.log warn;
```

### Monitoring Endpoints

```nginx
# nginx/conf.d/monitoring.conf
# Nginx status page
location /nginx_status {
    stub_status on;
    access_log off;
    allow 127.0.0.1;
    deny all;
}

# Migration status endpoint
location /migration-status {
    access_log off;
    return 200 '{"phase":"3","migrated_paths":["profile","services","booking-management"],"legacy_paths":["booking","check-in"]}';
    add_header Content-Type application/json;
}
```

---

## Deployment Automation

### Configuration Management Script

```bash
#!/bin/bash
# scripts/migrate-phase.sh

PHASE=$1
LEGACY_PORT=3000
NEXTJS_PORT=4000

case $PHASE in
    0)
        echo "Deploying Phase 0: All Legacy"
        docker-compose -f docker-compose.hybrid.yml up -d
        cp nginx/conf.d/00-baseline.conf nginx/conf.d/migration.conf
        ;;
    1)
        echo "Deploying Phase 1: Profile Migration"
        cp nginx/conf.d/01-profile-migration.conf nginx/conf.d/migration.conf
        ;;
    2)
        echo "Deploying Phase 2: Services Migration"
        cp nginx/conf.d/02-services-migration.conf nginx/conf.d/migration.conf
        ;;
    3)
        echo "Deploying Phase 3: Booking Management Migration"
        cp nginx/conf.d/03-booking-management-migration.conf nginx/conf.d/migration.conf
        ;;
    4)
        echo "Deploying Phase 4: Check-in Migration"
        cp nginx/conf.d/04-checkin-migration.conf nginx/conf.d/migration.conf
        ;;
    5)
        echo "Deploying Phase 5: Full Migration"
        cp nginx/conf.d/05-full-migration.conf nginx/conf.d/migration.conf
        ;;
    *)
        echo "Usage: $0 {0|1|2|3|4|5}"
        exit 1
        ;;
esac

# Reload Nginx
docker-compose exec nginx nginx -s reload

# Health check
sleep 10
curl -f http://localhost/health/legacy || exit 1
curl -f http://localhost/health/nextjs || exit 1

echo "Phase $PHASE deployment completed successfully"
```

### Rollback Strategy

```bash
#!/bin/bash
# scripts/rollback.sh

PREVIOUS_PHASE=$1
echo "Rolling back to Phase $PREVIOUS_PHASE"

# Restore previous configuration
cp nginx/conf.d/0$PREVIOUS_PHASE-*.conf nginx/conf.d/migration.conf

# Reload Nginx
docker-compose exec nginx nginx -s reload

# Verify rollback
sleep 5
curl -f http://localhost/nginx_status || exit 1

echo "Rollback to Phase $PREVIOUS_PHASE completed"
```

---

## Performance Optimization

### Connection Pooling

```nginx
# nginx/conf.d/performance.conf
upstream legacy {
    server pegasus-web:3000 max_fails=3 fail_timeout=30s;
    keepalive 32;
}

upstream nextjs {
    server pegasus-web-next:4000 max_fails=3 fail_timeout=30s;
    keepalive 32;
}

# Connection pooling
location / {
    proxy_pass $upstream;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    proxy_connect_timeout 5s;
    proxy_send_timeout 10s;
    proxy_read_timeout 10s;
}
```

### Compression

```nginx
# nginx/conf.d/compression.conf
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_proxied any;
gzip_comp_level 6;
gzip_types
    text/plain
    text/css
    text/xml
    text/javascript
    application/json
    application/javascript
    application/xml+rss
    application/atom+xml
    image/svg+xml;
```

---

## Testing Strategy

### Load Testing Configuration

```yaml
# tests/load-test.yml
scenarios:
  - name: Mixed Traffic Test
    weight: 100
    flow:
      - get:
          url: https://pegasus.example.com/profile
      - think: 2
      - get:
          url: https://pegasus.example.com/booking
      - think: 3
      - get:
          url: https://pegasus.example.com/services
```

### Health Check Tests

```bash
#!/bin/bash
# tests/health-check.sh

echo "Testing health endpoints..."

# Test legacy health
curl -f http://localhost/health/legacy || echo "❌ Legacy health check failed"

# Test Next.js health
curl -f http://localhost/health/nextjs || echo "❌ Next.js health check failed"

# Test migrated paths
curl -f http://localhost/profile || echo "❌ Profile path failed"
curl -f http://localhost/services || echo "❌ Services path failed"

# Test legacy paths
curl -f http://localhost/booking || echo "❌ Booking path failed"

echo "Health check completed"
```

This comprehensive nginx configuration ensures smooth co-existence of both applications during the migration period, with proper session management, monitoring, and rollback capabilities.
