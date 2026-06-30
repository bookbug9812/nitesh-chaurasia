// ─── IN-APP BROWSER (FB/Instagram) DETECTION & REDIRECT ────────────────────
// Facebook / Instagram apps open links in their own embedded WebView, jiski
// wajah se cookies, payment SDKs, popups, autofill, etc. proper kaam nahi
// karte. Ye util us in-app browser ko detect karke user ko real Chrome
// (Android) ya system browser (iOS) me bhej deta hai.

const isFacebookInAppBrowser = (): boolean => {
  const ua = navigator.userAgent || '';
  // FBAN/FBAV = Facebook app, Instagram = Instagram app
  return /FBAN|FBAV|FB_IAB|Instagram/i.test(ua);
};

const isAndroid = (): boolean => /Android/i.test(navigator.userAgent);
const isIOS = (): boolean => /iPhone|iPad|iPod/i.test(navigator.userAgent);

/**
 * Android: FB/Instagram in-app browser ko 'intent://' scheme use karke
 * seedha Chrome me force-redirect kar deta hai. Ye Android pe reliably
 * kaam karta hai kyunki intent:// URL OS-level handled hota hai, app ke
 * WebView ke andar nahi.
 */
const redirectAndroidToChrome = () => {
  const currentUrl = window.location.href;
  // Strip protocol for intent:// syntax
  const urlWithoutProtocol = currentUrl.replace(/^https?:\/\//, '');
  const intentUrl =
    `intent://${urlWithoutProtocol}#Intent;scheme=https;package=com.android.chrome;end`;
  window.location.href = intentUrl;
};

/**
 * iOS: Apple in-app browsers ko silently kisi doosre browser me redirect
 * karne ki permission nahi deti. Isliye yaha hum sirf flag return karte
 * hain — UI me ek "Open in Browser" button dikhana hoga jisko tap karne
 * par hum Safari me khol denge.
 */
const openInSafariIOS = () => {
  // window.open with _blank often breaks out of the in-app webview on iOS
  window.open(window.location.href, '_blank');
};

export interface InAppBrowserCheckResult {
  isInApp: boolean;
  platform: 'android' | 'ios' | 'other';
}

/**
 * Main entry point — call this as early as possible (e.g. in main.tsx).
 * Android: auto-redirects to Chrome immediately, returns isInApp: true.
 * iOS: does NOT auto-redirect (not possible), returns isInApp: true so
 *      caller can render an "Open in Browser" prompt.
 */
export const checkAndHandleInAppBrowser = (): InAppBrowserCheckResult => {
  if (!isFacebookInAppBrowser()) {
    return { isInApp: false, platform: 'other' };
  }

  if (isAndroid()) {
    redirectAndroidToChrome();
    return { isInApp: true, platform: 'android' };
  }

  if (isIOS()) {
    return { isInApp: true, platform: 'ios' };
  }

  return { isInApp: true, platform: 'other' };
};

export const openInExternalBrowser = () => {
  if (isIOS()) {
    openInSafariIOS();
  } else {
    redirectAndroidToChrome();
  }
};
