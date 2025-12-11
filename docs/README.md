# Documentation

Bu klasör Jekyll ile GitHub Pages'de yayınlanan dokümantasyonu içerir.

## Yerel Geliştirme

```bash
# Ruby ve Bundler yüklü olmalı
cd docs

# Bağımlılıkları yükle
bundle install

# Jekyll sunucusunu başlat
bundle exec jekyll serve

# Tarayıcıda aç: http://localhost:4000
```

## GitHub Pages'e Deploy

GitHub Actions workflow'u ile manuel olarak deploy edilebilir:

1. GitHub repository'de **Actions** sekmesine git
2. **Deploy Documentation to GitHub Pages** workflow'unu seç
3. **Run workflow** butonuna tıkla
4. Branch seç (main veya develop)
5. **Run workflow** butonuna tıkla

Workflow otomatik olarak:

- Jekyll site'ı build eder
- GitHub Pages'e deploy eder

## Dokümantasyon Yapısı

- `index.md` - Ana sayfa
- `getting-started.md` - Hızlı başlangıç
- `development.md` - Geliştirme rehberi
- `testing.md` - Test rehberi
- `dependencies.md` - Dependency yönetimi
- `architecture.md` - Mimari detayları
- `migration-overview.md` - Migration dokümanlarına hızlı bakış
- `migration-plan.md` - Path bazlı migration planı
- `migration-documentation.md` - Migration dokümantasyonu
- `implementation-plan.md` - Implementasyon planı
- `incremental-migration-roadmap.md` - Sprint bazlı 24 haftalık yol haritası
- `path-migration-mapping.md` - Eski → yeni tüm path eşleştirmeleri
- `cross-app-navigation-strategies.md` - Uygulamalar arası yönlendirme stratejileri
- `nginx-coexistence-architecture.md` - Hibrit deployment mimarisi
- `risk-analysis-mitigation-plan.md` - Risk analizi ve mitigasyon planı
- `_config.yml` - Jekyll konfigürasyonu

## Jekyll Tema

Proje `jekyll-theme-cayman` temasını kullanmaktadır.
