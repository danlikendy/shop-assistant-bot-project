# Shop assistant

An npm workspace combines a storefront, a backend API and a bot. This example explores a retry after a lost acknowledgement.

[Interactive example](https://danlikendy.github.io/shop-assistant-bot-project/) · [Code reference](package.json)

## Local development

```sh
npm install
npm run dev:api
# in two additional terminals from the repository root
npm run dev:web
npm run dev:bot
```

npm run build covers the API and storefront. Test bot behavior separately with development credentials kept outside version control.

## Example

A repeated checkout request should reuse the same operation identifier. Compare the result of applying every retry with applying one operation per identifier. The example runs entirely in the browser and uses synthetic inputs.
