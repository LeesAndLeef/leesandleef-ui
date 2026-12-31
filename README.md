# Lees & Leaf

Storefront for a natural wine & olive oil shop, built from the Lees & Leaf design canvas.

It talks to the [Lees & Leaf API](../leesandleef-api), which serves the catalog, prices the cart, and handles accounts and orders. Start the API first (see its README), then:

```sh
yarn
yarn dev   # reads secrets/config.json (see Config); Vite proxies /api to the API, so the cart and session cookies work
```

## Dev container

The repo has a dev container (`.devcontainer/`) with Node 22, Yarn 4.10.3 (from `packageManager`, through Corepack), the GitHub CLI, SOPS and age, and the Biome, ESLint and SOPS extensions. In VS Code, run **Dev Containers: Reopen in Container** with Docker running. The first start installs the packages into a Docker volume, so the container's Linux `node_modules` never mixes with your Mac's.

Inside the container, `yarn dev` serves the storefront on port 5173, forwarded to your machine. Keep the API running on your machine as usual: the container reaches it at `host.docker.internal:3000`, which the development config's `apiProxyTarget` points at.

## Config

There are no `.env` files. Settings live in JSON files in `secrets/`:

| File                                  | What it is                                        | In git                    |
| ------------------------------------- | ------------------------------------------------- | ------------------------- |
| `secrets/config.development.enc.json` | development values, encrypted with SOPS and age   | yes                       |
| `secrets/config.production.enc.json`  | production values, encrypted with SOPS and age    | yes                       |
| `secrets/config.json`                 | the decrypted values: the only file the app reads | no, local to each machine |

`vite.config.ts` reads `secrets/config.json` in every mode (`yarn dev` and `yarn build`) if it exists. It keeps `apiProxyTarget` and `devAllowedHosts` for the dev server and passes only `apiUrl`, `assetsUrl`, `stripePublishableKey` and `turnstileSiteKey` to the app, by name, where code reads them from `settings` in `src/settings.ts`. Nothing comes from environment variables. A missing key, or a missing `config.json`, falls back to the defaults below.

### Your age key

[SOPS](https://getsops.io) encrypts the files for the [age](https://age-encryption.org) public keys listed in `.sops.yaml`. Create your key once (`brew install age sops` on a Mac; the dev container has both):

```sh
mkdir -p ~/.config/sops/age
age-keygen -pq=false -o ~/.config/sops/age/keys.txt
chmod 600 ~/.config/sops/age/keys.txt
export SOPS_AGE_KEY_FILE="$HOME/.config/sops/age/keys.txt"
```

Keep `keys.txt` out of the repo and back it up: without it the files can't be decrypted. `age-keygen -y ~/.config/sops/age/keys.txt` prints its public key. The dev container mounts `~/.config/sops/age` read-only where SOPS looks for it, so create the key before building the container: Docker won't start it while that folder is missing. On its first start the dev container decrypts the development file into `secrets/config.json` if there isn't one yet.

To give someone else access, add their public key to `.sops.yaml` and run `sops updatekeys` on each file. The production file has its own rule, so a deploy key can read production only.

### Editing

Change a value in the encrypted file, then decrypt it into `secrets/config.json` again and restart `yarn dev`:

```sh
EDITOR="code --wait" sops edit secrets/config.development.enc.json
sops decrypt --output-type json --output secrets/config.json secrets/config.development.enc.json
```

The [SOPS extension](https://marketplace.visualstudio.com/items?itemName=signageos.signageos-vscode-sops) also opens the encrypted files decrypted and encrypts them again on save; leave its `sops.defaults.ageKeyFile` setting empty so it uses the mounted key. Use `--output`, not `>`: `>` leaves an empty file behind when decryption fails.

### Settings

| Key                    | What it is                                                                                                          | Default                 |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `apiUrl`               | API base path the client calls                                                                                      | `/api/v1`               |
| `assetsUrl`            | prefix for `/assets` image paths; the API origin in production                                                      | empty (proxied by Vite) |
| `stripePublishableKey` | Stripe publishable key (`pk_test_…`), from the same Stripe sandbox as the API; required for card payments           | none                    |
| `turnstileSiteKey`     | Cloudflare Turnstile site key for the human check on login and signup                                               | none: no check          |
| `apiProxyTarget`       | development only: where Vite proxies `/api` and `/assets` (`http://host.docker.internal:3000` in the dev container) | `http://localhost:3000` |
| `devAllowedHosts`      | development only: extra hosts the dev server answers, such as `.trycloudflare.com` for a tunnel                     | none                    |

The first four end up in the public JavaScript, so never put a secret key here. Stripe's secret and webhook keys and Turnstile's secret key belong to the API.

### CI and production

CI uses no age key and decrypts nothing: without `secrets/config.json` its build uses the defaults. A local `yarn build` uses your own `secrets/config.json`.

Netlify builds with `./scripts/netlify-build.sh` and publishes `dist` (both set in `netlify.toml`). The script downloads `sops` 3.13.3, stops if its SHA-256 doesn't match, decrypts the production file into `secrets/config.json` with the age private key in Netlify's secret `SOPS_AGE_KEY` variable, and runs `yarn build`. That key is Netlify's own, not Render's, and is listed only in the production rule of `.sops.yaml`. Dependabot doesn't update the pinned `sops` version; bump it and its checksum by hand.

## Human check (Cloudflare Turnstile)

Login and signup check that the visitor is a person with [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/), which is free. Cloudflare's box sits above the submit button and checks the visitor as soon as the form opens: most people see "Verifying…" turn into "Success!", and those Cloudflare is unsure about are asked to tick "Verify you are human". The button stays disabled until Cloudflare approves. On submit the form sends Cloudflare's token to the API as `turnstileToken`, then asks the box for a fresh one, since each token works once.

The browser alone can't stop bots, because a bot can call the API without opening the page. The API must verify each token with Cloudflare using the secret key and refuse the login or signup when it fails: until it does, a missing or fake token still gets through.

To turn it on, create a widget in the Cloudflare dashboard (Turnstile → Add widget, Managed mode, hostname `localhost` plus the production host) and put its keys in:

| Key        | Where                                                         |
| ---------- | ------------------------------------------------------------- |
| Site key   | this app's config as `turnstileSiteKey` (public)              |
| Secret key | the API's `.env` as `TURNSTILE_SECRET_KEY`, never in this app |

Without `turnstileSiteKey` there is no check and the forms work as before.

To try each outcome, swap in one of Cloudflare's test keys, keeping the site key and the secret key a matching pair: the test site keys produce a dummy token that only the test secret keys accept, so a test site key with your real secret gets a 403 on every login. Restart `yarn dev` after editing the config; restart the API after changing its `.env`.

| `turnstileSiteKey` (here)  | `TURNSTILE_SECRET_KEY` (API)          | What happens                                                                     |
| -------------------------- | ------------------------------------- | -------------------------------------------------------------------------------- |
| `1x00000000000000000000AA` | `1x0000000000000000000000000000000AA` | "Success!" and the button turns on: login works                                  |
| `3x00000000000000000000FF` | `1x0000000000000000000000000000000AA` | the button turns on once you tick "Verify you are human"                         |
| `2x00000000000000000000AB` | any                                   | "Verification failed": the button stays off                                      |
| `1x00000000000000000000AA` | `2x0000000000000000000000000000000AA` | "Success!", but the API refuses the token: "We couldn't confirm you're a person" |
| `1x00000000000000000000AA` | `3x0000000000000000000000000000000AA` | the API reports the token as already used, with the same message                 |

Never deploy the test keys: they let everyone through.

With a real key you can see it work in DevTools → Network: logging in calls `challenges.cloudflare.com`, and the `login` request's payload carries a `turnstileToken`. The widget's Analytics page in the Cloudflare dashboard counts the checks.

## Routes

| Path             | Page                                  |
| ---------------- | ------------------------------------- |
| `/`              | Home                                  |
| `/wine`          | Wines (`?type=Red`, `?q=search`)      |
| `/wine/:id`      | Wine                                  |
| `/olive-oil`     | Olive oils                            |
| `/olive-oil/:id` | Olive oil                             |
| `/growers/:id`   | Grower profile                        |
| `/club`          | Club / subscription                   |
| `/quiz`          | Taste quiz → mixed-six recommendation |
| `/cart`          | Cart                                  |
| `/checkout`      | Four-step checkout and confirmation   |
| `/login`         | Log in                                |
| `/signup`        | Create an account                     |
| `/account`       | Details and delivery address          |

## Structure

- `src/styles/` — `global.css` (design tokens, type, patterns, shared classes) and `colors.ts`. The `:root` of `global.css` defines every colour once (base palette, alpha variants such as `--ink-a20`, illustration colours, product glass colours); `COLORS` in `colors.ts` lists the same tokens in the same order as `var(--…)` strings for TS and TSX; No hard-coded colours elsewhere: CSS uses `var(--…)`, TS uses `COLORS.x`
- `src/services/` — the API layer. `HttpClient.ts` is the only axios instance (base URL, cookies via `withCredentials`, every failure turned into an `ApiError`); `BaseService.ts` turns API responses into models; one singleton service per feature in `<feature>/` (site, wine, oil, clubPlan, grower, article, search, quiz, cart, auth, account, order, newsletter); endpoint paths in `constants.ts`
- `src/constants.ts` — fixed app lists shared across folders: wine types, oil sizes and the default size, club frequency labels, shipping thresholds. Lists used by one folder sit in its own `constants.ts` (catalog region groups and grapes in `pages/Wines/`, oil levels in `pages/OliveOils/`, grower regions in `pages/Growers/`)
- `src/components/` — components only, grouped by concern: `layout/` (header, footers, logo), `ui/` (breadcrumb, quantity stepper, summary row, italicized text), `product/` (wine and oil cards, cart line thumbnails, and the pieces both product pages share: hero, gallery, heading, option picker, buy row, perks, related products), `wine/` (wine page detail tabs, drink window, grower quote and gallery, plus the wine catalog's price filter, sort and view tools, quiz promo and empty state), `oil/` (oil page gallery and the olive oil page sections: hero, pairings, harvest day, cultivars, tasting set, article link, storage), `illustrations/` (bottle, tin, scenes, with the scene parts in `illustrations/scene/`), `cart/` (cart sections, the page shell Cart and Checkout share, toast, checkout progress), and one folder per page's sections: `home/`, `article/` (with `article/bodies/`), `checkout/`, `club/`, `grower/`; each with its stylesheet next to it. Component and page folders hold only components, CSS modules, `types.ts` and `constants.ts`; a component file contains only its component
- `src/hooks/` — standalone hooks at the root (`useCountdown`, `useKeyedState`, `useReadProgress`), the generic `useGetData` (queries) and `useMutateData` (mutations), and one folder per API feature with its React Query hooks. Catalog hooks (`wine/useWines`, `wine/useWine`, `oil/useOils`, `grower/useGrowers`, `article/useArticles`, `site/useSite`, `quiz/useQuiz`, `product/useProducts`) use Suspense and return data directly; the others (`cart/useCart`, `search/useSearch`, `account/useAccount`, …) return the query result. Cart writes put the returned priced cart straight into the cache
- `src/lib/` — every plain function: `catalogQueries.ts` (query options for every catalog list and `prefetchCatalog()`, run at startup), `queryClient.ts` (React Query defaults; a 401 logs the account out of the cache), `links.ts` (adds `path` to API wines, oils, club plans and cart items), `assets.ts` (turns API picture paths into URLs), `apiPath.ts` (encodes ids into endpoint paths), `pickByIds.ts` (featured items by id), `paths.ts` (`winePath()`, `oilPath()`), `wine.ts` and `oil.ts` (default vintage and size, vintage and size options, product page tags and gallery shots), `growers.ts` (`stockLabel()`, `nextGrower()`), `site.ts` (ship country lists), `club.ts` (the shipping FAQ answer), `search.ts` (the results summary), `productPlace.ts` (region and place labels), `orderNumber.ts`, `currency.ts` (`formatCurrency()` with `Intl.NumberFormat` in `DEFAULT_CURRENCY`; `{ cents: true }` for cart and checkout amounts), `countdown.ts`, `nav.ts` (`isNavActive()`), `italics.ts`, `toggle.ts`, `tabs.ts`, `tone.ts`, `submitHandler.ts`, `scene/` (illustration helpers), `cart.ts` (line keys, the added-to-cart message)
- `src/pages/` — one folder per route page. Each page holds its own code (route lookup, redirects, page state and layout) and composes sections from `src/components/<concern>/`; its own stylesheet, if any, sits next to it. There are no `*View` wrappers
- `src/state/` — client-only UI state in Zustand stores: `useCartNotice` (the added-to-cart toast), `useReturnTo` (where to go after logging in). The cart itself is on the API, which prices it: −10% on 6+ wines, promo `HARVEST10`, free EU delivery from €120, Club plans ship free

Checkout needs an account and places real orders on the API. Payment is Stripe's Payment Element: `CheckoutPayments` provides it, and `usePendingOrder()` places the order with `usePlaceOrder()` as soon as the payment step opens, and on Pay now `useCheckoutPay()` confirms the payment with the `clientSecret` the API returned, reusing that order if the customer tries again. Set `stripePublishableKey` in the config to take card payments; without Stripe keys the development API marks card orders paid at once.

Pictures are illustrations drawn in code (`src/components/illustrations/Scene.tsx`, one file per part in `src/components/illustrations/scene/`), seeded by each caption so they stay the same between visits. To use real photography, swap a `<Scene>` for an `<img>` in the same container.
