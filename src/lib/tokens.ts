import { site } from '../config/site';
import { statements } from '../data/statements';
import { sitePath } from './paths';

const values: Record<string, string> = { ...site, ...statements };

function escapeHtml(text: string): string {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

/**
 * Finishes text that is already HTML: replaces `{{name}}`, and makes links such as `/privacy/`
 * work wherever the site is served. The names are the keys in `site.ts` and `statements.ts`.
 * An unknown name stops the build, so a typing error cannot be published.
 */
export function finishHtml(html: string): string {
  return html
    .replace(/\{\{\s*(\w+)\s*\}\}/g, (_, name: string) => {
      const value = values[name];
      if (value === undefined) {
        throw new Error(`Unknown token {{${name}}}. Use a key from src/config/site.ts or src/data/statements.ts.`);
      }
      return escapeHtml(value);
    })
    .replaceAll('href="/', `href="${sitePath('/')}`);
}
