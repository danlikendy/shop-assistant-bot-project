# Shop assistant

An npm workspace combines a storefront, a backend API and a bot.

[What survives a cart reload?](https://danlikendy.github.io/shop-assistant-bot-project/) · [Implementation](web/src/cart.ts)

## Local development

```sh
npm install
npm run dev:api
# in two additional terminals from the repository root
npm run dev:web
npm run dev:bot
```

npm run build covers the API and storefront. Test bot behavior separately with development credentials kept outside version control.

## Inspect a saved cart

The storefront reads saved items before every cart update. One malformed quantity can change the subtotal, so the reader checks each record separately.

Open the [interactive example](https://danlikendy.github.io/shop-assistant-bot-project/) with its default inputs. Zero and fractional quantities fail the positive safe integer check. Two shirts and one bag survive, worth 2,500 rubles. A quoted quantity such as "2" also fails because it is text.

Loading preserves duplicate rows. Adding an item through the storefront instead looks up the first matching SKU and size. These checks cannot establish the correct selling price. A checkout service must verify it separately.
