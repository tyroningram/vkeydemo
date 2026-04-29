/**
 * Copy of the original test snippet (broken): nested Elements + session secret.
 * Kept for comparison — do not use as-is.
 */
import React, { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { CheckoutElementsProvider } from '@stripe/react-stripe-js/checkout';
import { Elements } from '@stripe/react-stripe-js';
// import CheckoutForm from './components/CheckoutForm.jsx';

const AppBrokenExample = () => {
  const [clientSecret, setClientSecret] = useState('');

  useEffect(() => {
    // fetch session, then setClientSecret(data.stripeSession.client_secret)
  }, []);

  const stripePromise = null;

  return (
    <CheckoutElementsProvider stripe={stripePromise} options={{ clientSecret }}>
      {/* cs_test_... is invalid inside generic Elements */}
      <Elements stripe={stripePromise} options={{ clientSecret }}>
        {/* <CheckoutForm /> */}
      </Elements>
    </CheckoutElementsProvider>
  );
};

export default AppBrokenExample;
