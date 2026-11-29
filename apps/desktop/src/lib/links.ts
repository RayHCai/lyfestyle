/** A link to another document: `page:<uuid>`. */
export const PAGE = /^page:([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;

const EXTERNAL = new Set(['http:', 'https:', 'mailto:']);

/**
 * Where a link in a document leads: another document, or a web or mail address to open outside
 * the app. Anything else (`javascript:`, relative paths, `file:`) leads nowhere, since document
 * text comes from the agent and from other devices.
 */
export function linkTarget(href: string): { page: string } | { url: string } | null {
    const page = PAGE.exec(href)?.[1];
    if (page) return { page: page.toLowerCase() };
    try {
        const url = new URL(href);
        return EXTERNAL.has(url.protocol) ? { url: url.href } : null;
    } catch {
        return null;
    }
}
