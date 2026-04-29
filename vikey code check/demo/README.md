# Stripe embedded checkout demo

This demo fixes the `IntegrationError` you get when passing a Checkout Session client secret (`cs_test_...`) into `<Elements>`. Session secrets must be used with **Embedded Checkout** (`EmbeddedCheckoutProvider` + `EmbeddedCheckout`), not with the Payment Element `<Elements>` tree.

## Run

1. Copy `.env.example` to `.env` and add your Stripe **test** secret and publishable keys.
2. From this folder:

```bash
npm install
npm run dev
```

3. Open [http://localhost:5173](http://localhost:5173). The API runs on port `4242`; Vite proxies `/api/*` to it.

## What changed vs the broken snippet

- Removed the nested `<Elements options={{ clientSecret }}>` wrapper.
- Uses only `EmbeddedCheckoutProvider` and `EmbeddedCheckout` with the session `client_secret` from `checkout.sessions.create({ ui_mode: 'embedded', ... })`.

If you need a custom form with `PaymentElement`, create a **PaymentIntent** on the server and pass `paymentIntent.client_secret` (`pi_..._secret_...`) instead of a Checkout Session secret.
