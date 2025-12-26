---
layout: default
title: Migration Stratejisi
---

# Migration Stratejisi: Legacy → Next.js

Bu doküman, mevcut legacy React uygulamasının modern Next.js mimarisine geçiş stratejisini özetler.

## 🎯 Hedefler

- **Zero Downtime**: Path bazlı yönlendirme ile kademeli geçiş.
- **Modern Stack**: React 19, Next.js 16 ve RTK Query kullanımına geçiş.
- **Performans**: Core Web Vitals değerlerinde %30+ iyileştirme.

## 🏗️ Hibrit Mimari

Geçiş sürecinde kademeli bir yaklaşım izlenmektedir. Bir ağ geçidi (Caddy), trafiği URL yoluna göre Legacy veya Next.js uygulamasına yönlendirir.

```mermaid
graph LR
    User([Kullanıcı]) --> Gateway[Caddy Gateway]
    Gateway -->|"/profile/*"| NextApp[Next.js App]
    Gateway -->|"Diğer Rotalar"| LegacyApp[Legacy App]
```

## 📅 Yol Haritası (Özet)

Migration süreci 5 ana fazda planlanmıştır:

1. **Temel Altyapı**: Auth, Paylaşılan Layoutlar, CI/CD.
2. **Profil ve Araçlar**: Kullanıcı profili, ayarlar, arama widgetları.
3. **Yönetim ve Destek**: Rezervasyon yönetimi, yardım merkezi.
4. **Check-in İşlemleri**: Uçuş check-in, biniş kartları.
5. **Rezervasyon Akışı**: Uçuş arama, seçim, ödeme.

## 📍 Detaylı Path Migration Mapping (Tahmini)

> [!NOTE]
> Aşağıdaki tablo, legacy uygulamadan Next.js'e taşınması planlanan rotaların detaylı analizini içerir. Bu bilgiler **tahminidir** ve migration sürecinde güncellenecektir.

| Modül / Özellik      | Legacy Path           | Migration Önceliği | Karmaşıklık | Bağımlılıklar   | Teknik Not                            |
| :------------------- | :-------------------- | :----------------- | :---------- | :-------------- | :------------------------------------ |
| **Auth - Login**     | `/login`              | P1 (Kritik)        | Orta        | Session Sync    | Cookie tabanlı auth geçişi.           |
| **Auth - Register**  | `/register`           | P1 (Kritik)        | Orta        | Form Validation | Yeni tasarım sistemi ile yenilenecek. |
| **Profil - Genel**   | `/profile/*`          | P1 (Kritik)        | Orta        | User API        | RTK Query ile veri çekme.             |
| **BolBol Puan**      | `/profile/points`     | P1 (Kritik)        | Yüksek      | BolBol Service  | Karmaşık puan hesaplamaları.          |
| **Hediye Kartı**     | `/gift-card`          | P2 (Yüksek)        | Düşük       | Static Pages    | Contentful veya CMS entegrasyonu.     |
| **Uçuş Hizmetleri**  | `/services`           | P2 (Yüksek)        | Düşük       | CMS             | Tanıtım sayfaları.                    |
| **Üyelik İşlemleri** | `/membership`         | P2 (Yüksek)        | Orta        | User API        | Profil alt sayfası.                   |
| **Yardım Merkezi**   | `/help`               | P3 (Orta)          | Düşük       | FAQ Service     | -                                     |
| **Kampanyalar**      | `/campaigns`          | P3 (Orta)          | Orta        | CMS             | Dinamik içerik yönetimi.              |
| **Rezervasyonlarım** | `/booking-management` | P3 (Orta)          | Yüksek      | Booking API     | PNR sorgulama ve liste.               |
| **Check-in**         | `/check-in/*`         | P4 (Düşük)         | Yüksek      | DCS / API       | Check-in akış yönetimi.               |
| **Uçuş Arama**       | `/booking/flight`     | P5 (Kritik)        | Çok Yüksek  | Search API      | En karmaşık modül.                    |
| **Yolcu Seçimi**     | `/booking/passengers` | P5 (Kritik)        | Çok Yüksek  | Booking Store   | State yönetimi ağırlıklı.             |
| **Ödeme**            | `/booking/payment`    | P5 (Kritik)        | Çok Yüksek  | Payment GW      | En yüksek güvenlikli katman.          |

## 📊 Sayfa ve Endpoint Analizi (Tahmini)

Sayfaların migrate edilmesi için gereken temel API endpointleri ve kapsam analizi:

| Sayfa / Modül        | Tahmini Endpointler                        | Teknik Detay                                 |
| :------------------- | :----------------------------------------- | :------------------------------------------- |
| **Giriş / Üyelik**   | `/api/auth/login`, `/api/auth/register`    | JWT ve Cookie yönetimi gereklidir.           |
| **Profil Sayfası**   | `/api/user/profile`, `/api/user/points`    | BolBol puan entegrasyonu kritiktir.          |
| **Rezervasyonlarım** | `/api/bookings/list`, `/api/bookings/{id}` | Filtreleme ve detay görünümleri içerir.      |
| **Uçuş Arama**       | `/api/availability/search`                 | Yüksek trafik ve cache yönetimi önemlidir.   |
| **Ödeme Adımı**      | `/api/payment/process`, `/api/payment/3ds` | Güvenlik ve hata yönetimi en üst düzeydedir. |

## � Modül Bazlı Teknik Analiz (Tahmini)

Migration sürecinde her modül için dikkat edilmesi gereken teknik borçlar ve kritik noktalar:

- **Common/Shared Layouts**: Header ve Footer'ın her iki uygulamada birebir aynı görünmesi için Pegasus Design System bileşenleri kullanılmalı, renk ve font tutarlılığı (`design tokens`) korunmalıdır.
- **Form Yönetimi**: Legacy uygulamadaki karmaşık form mantıkları (örn: Rezervasyon akışı), Next.js tarafında `react-hook-form` ve `zod` şemaları ile sıfırdan, temiz bir şekilde kurgulanmalıdır.
- **API Katmanı**: Legacy API'ler genelde monolitik yapıdadır. Next.js tarafında bu veriler RTK Query ile normalize edilmeli ve "domain" bazlı parçalanmalıdır.
- **Hata Yönetimi**: Uygulamalar arası geçişte hata sayfaları (404, 500) gateway seviyesinde ortaklaştırılmalı veya her iki uygulamada görsel olarak eşlenmelidir.

## 🔗 Uygulamalar Arası Geçiş (Cross-App Navigation)

Next.js ve Legacy uygulamaların kesintisiz (seamless) bir kullanıcı deneyimi sunması için:

1. **Shared Auth/Session**: Login bilgisi ana domain (`flypgs.com`) üzerinden paylaşılan cookieler ile yönetilir. Legacy uygulamada başlayan oturum Next.js tarafında otomatik tanınır.
2. **Gateway (Caddy) Kuralları**:
   - `flypgs.com/profile/*` -> Next.js (:3001)
   - `flypgs.com/*` (diğerleri) -> Legacy (:3000)
3. **Hard vs Soft Navigation**:
   - Next.js içindeki navigasyonlarda `client-side routing` kullanılır.
   - Uygulamalar arası (Next -> Legacy veya tersi) geçişlerde tarayıcı tam sayfa yenileme (`window.location`) yapar. Bu geçiş sırasında "top bar" gibi sabit alanların hızla yüklenmesi kritik öneme sahiptir.

## 🛡️ Risk Analizi ve Mitigasyon

- **Oturum Devamlılığı**: Paylaşılan cookieler ile uygulamalar arası geçişte login durumu korunur.
- **Görsel Tutarlılık**: Her iki uygulama da Pegasus Design System tokenlarını kullanır.
- **Veri Senkronizasyonu**: RTK Query, yeni uygulamada güncel veri durumunu yönetir.
- **Geri Dönüş (Rollback) Planı**: Bir modülde sorun çıkması durumunda, Caddy üzerindeki yönlendirme kuralı değiştirilerek trafik anında tekrar Legacy uygulamaya çekilebilir.
- **Performans Regresyonu**: Hibrit yapıda gateway üzerinden geçen trafik için gecikme (latency) ölçümleri yapılmalı ve Core Web Vitals sürekli takip edilmelidir.

## 👨‍💻 Geliştiriciler İçin Migration Rehberi

Yeni bir sayfayı veya modülü migrate ederken şu adımları ve kuralları takip edin:

### 1. Hazırlık ve Yönlendirme

- **Path Kontrolü**: Migrate edilecek sayfanın path'ini belirleyin ve `Caddyfile` içerisinde Next.js uygulamasına (`:3001`) yönlendirildiğinden emin olun.
- **Domain Yapısı**: Yeni kodu `packages/domains/{domain-adı}` altında DDD prensiplerine uygun olarak kurgulayın.

### 2. Navigasyon Kuralları

- **Next.js İçindeki Bağlantılar**: Eğer hedef sayfa Next.js tarafına migrate edilmişse `next-intl`'den gelen `Link` bileşenini kullanın.
- **Legacy Sayfalara Bağlantılar**: Eğer hedef sayfa henüz migrate edilmemişse (Legacy'deyse), standart `<a>` tag'i kullanın. Bu, tarayıcının gateway üzerinden legacy uygulamaya yönlenmesini sağlar.

### 3. State ve Veri Yönetimi

- **Auth Durumu**: Kullanıcı login bilgisini `localStorage` ve paylaşılan cookieler üzerinden kontrol edin.
- **API Endpointleri**: Legacy API'leri kullanırken `@pegasus/services` altındaki `baseApi`'yi `injectEndpoints` ile genişletin.

### 4. Görsel Bileşenler

- **Design System**: Yeni sayfada asla ham CSS veya ad-hoc bileşen kullanmayın. Her zaman `@pegasus/design-system` paketindeki bileşenleri ve temayı tercih edin.

### 5. Test ve Doğrulama

- **Hibrit Modda Test**: Geliştirme yaparken `pnpm dev:gateway` komutunu kullanarak iki uygulamanın birbiriyle iletişimini mutlaka test edin.
- **Storybook**: Yazdığınız UI bileşenlerini Storybook'ta dokümante edin.

---

[← Ana Sayfa](./index.html)
