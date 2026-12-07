# NON — Lightning Store Template

NON is a customizable store template for independent creators and sellers. The default catalog and images are sample content. Store owners customize `config/storefront.json`, `db/data.json`, and files under `public/` to add their own brand and products.

## Lightning payments

The application connects to a self-hosted ACINQ `phoenixd` server from Next.js API routes. Keep the node API on a private network and configure `PHOENIXD_URL`, `PHOENIXD_PASSWORD`, and `LIGHTNING_SATS_PER_CURRENCY_UNIT` only as server environment variables.

The server creates individual BOLT11 invoices and checks incoming invoice status by payment hash. Product prices are read from the server catalog and the store operator maintains the fiat-to-sat conversion rate. The browser never receives the Phoenixd password.

## Limitations

This repository is a single-store template, not a multi-tenant marketplace. It has no seller dashboard or asset upload interface. It stores carts in local storage and does not create persistent orders, capture shipping details, maintain inventory, or dispatch paid orders. Add those capabilities before using it as a production commerce backend.

See `README.md` for customization and local setup instructions.
