/**
 * Every owner detail on the site comes from this file, including the ones in the legal text.
 *
 * A value in [SQUARE BRACKETS] is a placeholder. The site shows it with a highlight, so that it
 * cannot be missed, and never turns it into a link. Replace the whole text, brackets included.
 */
export const site = {
  name: 'Hearing Companion',

  legalEntity: '[COMPANY LEGAL NAME]',
  postalAddress: '[ADDRESS]',
  supportEmail: '[SUPPORT EMAIL]',
  /** Apple's minimum terms ask for a telephone number in a custom license agreement. */
  supportPhone: '[SUPPORT PHONE]',
  privacyEmail: '[PRIVACY EMAIL]',
  governingLaw: '[STATE/COUNTRY]',
  effectiveDate: '[DATE]',

  /** The full https:// link. While this is a placeholder, the site says "Coming soon". */
  appStoreUrl: '[APP STORE LINK]',

  /** Only the host name, for example `hearingcompanion.example`. */
  domain: '[DOMAIN]',
  host: '[HOST]',

  /**
   * Shown in the privacy policy after the sentence on the website host's logs.
   * When you have checked the sentence with your host, replace it with an empty text: ''.
   */
  hostLogsReminder: '[OWNER TO CONFIRM WITH HOST]',
} as const satisfies Record<string, string>;

export type SiteKey = keyof typeof site;

/** True while the owner still has to fill in the value. */
export function isPlaceholder(value: string): boolean {
  return /^\[.*\]$/.test(value.trim());
}

/** Where the site lives. Uses example.com until there is a domain. */
export const siteUrl: string = isPlaceholder(site.domain) ? 'https://example.com' : `https://${site.domain}`;

/** Null until the app is released. */
export const appStoreUrl: string | null = isPlaceholder(site.appStoreUrl) ? null : site.appStoreUrl;

export const copyrightYear = 2026;
