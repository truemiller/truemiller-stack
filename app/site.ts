const configuredUrl = process.env.SITE_URL?.trim();
const url = configuredUrl ? URL.parse(configuredUrl) : null;

if (
	configuredUrl &&
	(!url || (url.protocol !== "https:" && url.protocol !== "http:") || url.href !== `${url.origin}/`)
) {
	throw new Error("SITE_URL must be an absolute HTTP or HTTPS origin, such as https://example.com.");
}

export const siteUrl = url ?? undefined;
