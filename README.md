# PLUMP

Static grocery storefront with a read-only Supabase product catalog.

## Vercel
Import this repository. Framework: Other. Root: repository root. No build command. Output: repository root.

## Supabase
Run supabase-setup.sql once. config.js contains only a public publishable key. Never put secret or service_role keys here. Public users can SELECT products only. Cart is stored locally; checkout is a preview, not a real order.

If the catalog cannot load, the local demo catalog is displayed. Product images live in assets/.
