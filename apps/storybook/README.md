# Storybook

Bu proje, UI component'lerini görselleştirmek ve test etmek için Storybook kullanmaktadır.

## 🚀 Başlatma

```bash
# Root dizinden
pnpm storybook

# Veya doğrudan bu dizinden
pnpm storybook
```

Storybook [http://localhost:6006](http://localhost:6006) adresinde çalışacaktır.

## 📦 Build

Production build için:

```bash
pnpm build-storybook
```

Build çıktısı `storybook-static/` dizininde oluşturulur.

## 🎨 Tema

Storybook, Pegasus temasını kullanır. Tüm story'ler `PegasusThemeProvider` ile sarmalanır ve Material UI v7 component'leri Pegasus brand renkleri ile render edilir.

## 📝 Story Dosyaları

Story dosyaları `src/stories/` dizininde bulunur:

- `Button.stories.ts` - Button component stories
- `Page.stories.ts` - Page component stories

## 🔧 Yapılandırma

Storybook yapılandırması `.storybook/` dizininde bulunur:

- `main.ts` - Storybook ana yapılandırması
- `preview.ts` - Global decorators ve parameters

## 📚 Daha Fazla Bilgi

- [Storybook Documentation](https://storybook.js.org/docs)
- [Storybook for Next.js](https://storybook.js.org/docs/get-started/nextjs)
