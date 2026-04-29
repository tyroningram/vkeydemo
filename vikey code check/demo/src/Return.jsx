import React from 'react';

/** Optional route target for Stripe return_url (see server.mjs). */
export default function Return() {
  const params = new URLSearchParams(window.location.search);
  const sessionId = params.get('session_id');

  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Returned from checkout</h1>
      {sessionId ? (
        <p>
          Session ID: <code>{sessionId}</code>
        </p>
      ) : (
        <p>No session_id in URL.</p>
      )}
      <a href="/">Back to checkout demo</a>
    </main>
  );
}
