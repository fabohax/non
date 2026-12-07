# NON — Lightning Store Template

## Product brief

NON is a reusable storefront starter for independent sellers. Each store owner can replace the brand content, catalog, product images and hero media, then configure the deployment to create Lightning invoices through their own ACINQ `phoenixd` server.

## Current capabilities

- Store identity, homepage copy, category tiles and media paths are defined in `config/storefront.json`.
- Product names, descriptions, prices, variants and asset paths are defined in `db/data.json`.
- Product assets are served from `public/`.
- The cart is stored in browser `localStorage`.
- The server validates product IDs and quantities against the catalog, computes the total, and creates a BOLT11 invoice through phoenixd.
- The checkout can query phoenixd for the status of that invoice.

## Configuration

The store uses one fiat currency, set in `config/storefront.json`. Catalog item currencies must match. The operator provides `PHOENIXD_URL`, `PHOENIXD_PASSWORD`, and `LIGHTNING_SATS_PER_CURRENCY_UNIT` as private server environment variables. The sat conversion rate is maintained by the store operator.

## Out of scope

The starter does not provide seller accounts or multi-tenant hosting, product upload UI, persistent orders, customer/shipping details, inventory, fulfillment, refunds, or a maintained exchange-rate feed. Those require additional application and operational work before production commerce.

## Purchase flow

`Catalog → product page → local cart → server-priced Lightning invoice → phoenixd payment status`

A confirmed invoice indicates payment receipt. It does not create a persistent order or trigger fulfillment.
