import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from '@stripe/react-stripe-js';
import Return from './Return.jsx';

/**
 * Checkout Session client secrets (cs_...) work with Embedded Checkout only.
 * Do not pass them to <Elements> — that API expects pi_..._secret_... or seti_..._secret_...
 */
export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  if (path === '/return') {
    return <Return />;
  }
  const [clientSecret, setClientSecret] = useState('');
  const [publishableKey, setPublishableKey] = useState(
    () => import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || ''
  );
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function createSession() {
      try {
        const response = await fetch('/api/create-checkout-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({}),
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || response.statusText);
        }

        if (cancelled) return;

        if (data.publishableKey) {
          setPublishableKey(data.publishableKey);
        }
        setClientSecret(data.clientSecret);
      } catch (e) {
        if (!cancelled) setError(e.message || String(e));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    createSession();
    return () => {
      cancelled = true;
    };
  }, []);

  const stripePromise =
    publishableKey && clientSecret ? loadStripe(publishableKey) : null;

  if (loading) {
    return (
      <main style={shell}>
        <p>Creating checkout session…</p>
      </main>
    );
  }

  if (error) {
    return (
      <main style={shell}>
        <h1 style={{ marginTop: 0 }}>Demo setup</h1>
        <p style={{ color: '#f87171' }}>{error}</p>
        <p style={{ opacity: 0.85, maxWidth: 520 }}>
          Add <code>STRIPE_SECRET_KEY</code> and{' '}
          <code>STRIPE_PUBLISHABLE_KEY</code> to <code>demo/.env</code> (see{' '}
          <code>.env.example</code>), then run <code>npm run dev</code> again.
        </p>
      </main>
    );
  }

  if (!stripePromise || !clientSecret) {
    return (
      <main style={shell}>
        <p>Missing client secret or publishable key.</p>
      </main>
    );
  }

  return (
    <main style={shell}>
      <h1 style={{ marginTop: 0, fontSize: '1.25rem', fontWeight: 600 }}>
        Embedded Checkout (session <code>cs_...</code>)
      </h1>
      <p style={{ opacity: 0.8, marginBottom: '1.25rem', maxWidth: 560 }}>
        Uses <code>EmbeddedCheckoutProvider</code> + <code>EmbeddedCheckout</code>{' '}
        only — no nested <code>Elements</code> with a PaymentIntent secret.
      </p>
      <div
        style={{
          borderRadius: 12,
          overflow: 'hidden',
          background: '#fff',
          minHeight: 400,
        }}
      >
        <EmbeddedCheckoutProvider
          stripe={stripePromise}
          options={{ clientSecret }}
        >
          <EmbeddedCheckout />
        </EmbeddedCheckoutProvider>
      </div>
    </main>
  );
}

const shell = {
  maxWidth: 640,
  margin: '0 auto',
  padding: '2rem 1rem',
};
