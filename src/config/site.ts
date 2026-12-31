/** The details of the site and its owner, including the ones in the legal text. */
export const site = {
  name: 'Said Aloud',
  company: 'Qbatch',
  /** When the current privacy policy and terms start to apply. Change it when you change them. */
  effectiveDate: 'December 31, 2026',
} as const;

/** The "Apple ID" of the app in App Store Connect. The app has the same one in `AppStorePage.swift`. */
const appStoreId = '6854122144';

/** Set it to true on release day. Until then the link leads nowhere, and the site says "Coming soon to the App Store". */
const isOnAppStore: boolean = false;

export const appStoreUrl = isOnAppStore ? `https://apps.apple.com/app/id${appStoreId}` : null;

export const copyrightYear = 2026;
