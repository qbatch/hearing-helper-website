import { isPlaceholder, site, type SiteKey } from '../config/site';
import { statements } from '../data/statements';

const emailKeys: readonly SiteKey[] = ['supportEmail', 'privacyEmail'];

function escapeHtml(text: string): string {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

/** One owner detail as HTML: highlighted while it is a placeholder, and a link if it is an email address. */
export function ownerDetail(key: SiteKey): string {
  const value = site[key];
  const text = escapeHtml(value);
  if (isPlaceholder(value)) return `<span class="placeholder">${text}</span>`;
  if (emailKeys.includes(key)) return `<a href="mailto:${text}">${text}</a>`;
  return text;
}

/**
 * Replaces `{{name}}` in text that is already HTML. The names are the keys in `site.ts`
 * and `statements.ts`. An unknown name stops the build, so a typing error cannot be published.
 */
export function fillTokens(html: string): string {
  return html.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, name: string) => {
    if (name in statements) return escapeHtml(statements[name as keyof typeof statements]);
    if (name in site) return ownerDetail(name as SiteKey);
    throw new Error(`Unknown token {{${name}}}. Use a key from src/config/site.ts or src/data/statements.ts.`);
  });
}
