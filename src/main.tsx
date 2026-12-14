import { isAuthCallback, completeAuthCallback } from './features/auth/callback';

// Process the registered origin callback before React or MSAL can consume it.
if (isAuthCallback(window.location)) {
  await completeAuthCallback();
} else {
  await import('./bootstrap');
}
