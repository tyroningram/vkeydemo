import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import Stripe from 'stripe';

const stripeSecret = process.env.STRIPE_SECRET_KEY;
const publishableKey = process.env.STRIPE_PUBLISHABLE_KEY;
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

if (!stripeSecret) {
  console.warn(
    '[demo] Missing STRIPE_SECRET_KEY. Create demo/.env — see demo/.env.example'
  );
}

const app = express();
app.use(cors({ origin: frontendUrl }));
app.use(express.json());

app.post('/create-checkout-session', async (req, res) => {
  if (!stripeSecret) {
    return res.status(500).json({
      error:
        'Set STRIPE_SECRET_KEY in demo/.env (see .env.example). Use a test secret key.',
    });
  }

  try {
    const stripe = new Stripe(stripeSecret);

    const session = await stripe.checkout.sessions.create({
      ui_mode: 'embedded',
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: { name: 'Demo product' },
            unit_amount: 1099,
          },
          quantity: 1,
        },
      ],
      return_url: `${frontendUrl}/return?session_id={CHECKOUT_SESSION_ID}`,
    });

    res.json({
      clientSecret: session.client_secret,
      publishableKey: publishableKey || null,
      stripeAccount: req.body?.stripe_account ?? undefined,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Checkout session failed' });
  }
});

const port = Number(process.env.PORT || 4242);
app.listen(port, () => {
  console.log(`[demo] API http://localhost:${port}`);
});
