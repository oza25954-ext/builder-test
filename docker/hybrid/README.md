# Hybrid Docker Setup

Bu yapılandırma hem `pegasus-web` (legacy) hem de `pegasus-web-next` (Next.js) uygulamalarını birlikte çalıştırır ve Nginx reverse proxy ile yönetir.

## Özellikler

- **Legacy App**: `pegasus-web` uygulaması port 3000'de çalışır
  - Mevcut Dockerfile kullanılır: `docker/legacy/Dockerfile`
- **Next App**: `pegasus-web-next` uygulaması port 4000'de çalışır
  - Mevcut Dockerfile kullanılır: `docker/next/Dockerfile`
- **Nginx**: Port 8080'de reverse proxy olarak çalışır
- **Routing**: `/profile` path'i ve alt path'leri Next.js uygulamasına yönlendirilir
- **Diğer tüm path'ler**: Legacy uygulamasına yönlendirilir

## Kullanım

### Ortam Değişkenleri

`.env` dosyası oluşturarak aşağıdaki değişkenleri ayarlayabilirsiniz:

```env
BUILD_ENV=local
NEXT_PUBLIC_API_URL=http://localhost:4000/api
API_URL=http://s1.ext.pozitron.com/butterfly-server
NGINX_PORT=8080
```

### Çalıştırma

```bash
cd docker/hybrid
docker-compose up -d
```

### Logları Görüntüleme

```bash
docker-compose logs -f
```

### Durdurma

```bash
docker-compose down
```

### Yeniden Build

```bash
docker-compose build --no-cache
docker-compose up -d
```

## Servisler

- **legacy**: Legacy pegasus-web uygulaması (port 3000)
- **next**: Next.js pegasus-web-next uygulaması (port 4000)
- **nginx**: Nginx reverse proxy (port 8080)

## Routing

- `/profile` ve `/profile/*` → Next.js uygulamasına yönlendirilir
- Diğer tüm path'ler → Legacy uygulamasına yönlendirilir

## Health Checks

Tüm servisler health check ile izlenir:
- Legacy: `http://localhost:3000`
- Next: `http://localhost:4000`
- Nginx: `http://localhost/health`

