# NON — Lightning Store Template

A Next.js storefront starter for independent sellers. Replace the sample brand, catalog and media with your own, then connect a self-hosted [ACINQ phoenixd](https://github.com/ACINQ/phoenixd) server to create and verify Lightning invoices.

## Customize your store

1. Edit `config/storefront.json` to set the store name, contact email, tagline, hero copy, logo, media and category tiles.
2. Replace the sample products in `db/data.json`. Each product needs a unique `id`, `title`, `description`, numeric `price`, `currency`, and `image` path. Use images stored in `public/` and reference them as `/your-image.webp`.
3. Add your product and hero assets to `public/`. The included `.avif`, `.png`, and `.mp4` files are examples and can be replaced.
4. Update the localized legal and informational pages under `pages/es/` before opening the store to customers.

The sample catalog uses PEN. Set one currency for the store in `config/storefront.json`; product currencies must match. The checkout API reads product prices from `db/data.json` on the server, totals matching product IDs, and converts the store currency to sats with the configured rate. Browser-submitted prices are ignored.

## Phoenixd Lightning checkout

Run phoenixd separately and keep it on a private network. The Next.js server needs access to its API; browsers must never connect directly to phoenixd.

Set these server environment variables in the deployment environment (do not use `NEXT_PUBLIC_`):

```dotenv
PHOENIXD_URL=http://127.0.0.1:9740
PHOENIXD_PASSWORD=your_phoenixd_api_password
LIGHTNING_SATS_PER_CURRENCY_UNIT=100
```

Set `NEXT_PUBLIC_SITE_URL` to the store's canonical HTTPS origin to publish the correct host and sitemap URL in `robots.txt`.

`LIGHTNING_SATS_PER_CURRENCY_UNIT` is a merchant-managed quote rate in satoshis per one unit of the store currency. Update it as the market rate changes; the sample value is illustrative. Checkout is unavailable unless all three variables are set. Invoice creation uses phoenixd `POST /createinvoice`; payment status uses `GET /payments/incoming/{paymentHash}`. The payment hash is returned to the browser only to check its own invoice.

The checkout creates a 15-minute BOLT11 invoice and shows the amount, invoice text and a wallet deep link. A paid status confirms that phoenixd received the invoice amount. This starter does not persist orders, collect shipping details, or provide fulfillment, refunds, inventory, seller accounts, or an order ledger. Add those server-side before operating a production store.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Without phoenixd environment variables, the store and cart work, while checkout displays a clear setup error.

## Stack

- Next.js 13 Pages Router and React 18
- Catalog: `db/data.json`
- Store identity and homepage content: `config/storefront.json`
- Product assets: `public/`
- Cart: browser `localStorage`
- Lightning API proxy: `pages/api/lightning/`
