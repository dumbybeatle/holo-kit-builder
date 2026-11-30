// Public site origin used for canonical URLs, og:url, JSON-LD and the sitemap.
// Verified as the connected primary custom domain. Change it here only.
export const SITE_URL = "https://dumbybeatle.com";

export const absUrl = (path: string) => new URL(path, SITE_URL).href;
