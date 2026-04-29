import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';

/**
 * Fixed pattern: Checkout Session `client_secret` (cs_...) must use Embedded Checkout,
 * not nested <Elements>. For a full runnable app (Vite + API), use the `demo/` folder.
 */
const App = () => {
  const [clientSecret, setClientSecret] = useState('');
  const [stripePromise, setStripePromise] = useState(null);

  useEffect(() => {
    const fetchCheckoutSession = async () => {
      try {
        const response = await fetch('/api/create-checkout-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({}),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Request failed');

        setClientSecret(data.clientSecret);
        setStripePromise(
          loadStripe(data.publishableKey, {
            ...(data.stripe_account ? { stripeAccount: data.stripe_account } : {}),
          })
        );
      } catch (error) {
        console.error('Error:', error);
      }
    };

    fetchCheckoutSession();
  }, []);

  if (!clientSecret || !stripePromise) {
    return (
      <div>
        <h1>Checkout</h1>
        <p>Loading… (needs backend that returns embedded session client_secret)</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Checkout</h1>
      <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret }}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
};

export default App;
