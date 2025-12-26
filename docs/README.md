# Dahili Dokümantasyon (GitHub Pages)

Bu klasör, GitHub Pages üzerinden yayınlanan proje dokümantasyonunu içerir.

## 📁 Dosya Yapısı

- `index.md` - Ana Sayfa ve genel bakış.
- `getting-started.md` - Kurulum ve yerel geliştirme adımları.
- `architecture.md` - DDD prensipleri, Monorepo yapısı ve state yönetimi.
- `migration-strategy.md` - **[Birleştirilmiş]** Legacy'den Next.js'e geçiş planı ve path eşleşmeleri.
- `development.md` - Kod standartları ve Storybook rehberi.
- `testing.md` - Test stratejisi ve en iyi pratikler.

## 🛠️ Yerel Geliştirme

Dokümantasyonu yerel olarak önizlemek için (Jekyll gereklidir):

```bash
cd docs
bundle install
bundle exec jekyll serve
# http://localhost:4000 adresini açın
```

## 🚀 Dağıtım (Deployment)

Dağıtım, her `main` branch push'unda GitHub Actions üzerinden otomatik olarak gerçekleşir.
