/** The details of the site and its owner, including the ones in the legal text. */
export const site = {
  name: 'Hearing Companion',
  company: 'Qbatch',
  /** When the current privacy policy and terms start to apply. Change it when you change them. */
  effectiveDate: 'December 28, 2026',
} as const;

/** The full https:// link. While it is null, the site says "Coming soon to the App Store". */
export const appStoreUrl: string | null = null;

export const copyrightYear = 2026;
