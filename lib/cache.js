// Lets Vercel's CDN cache a server-rendered page so most visits don't wait on
// Contentful. Pages are served from cache for 5 minutes, then the stale copy
// keeps being served for up to a day while a fresh one renders in the
// background. A Contentful edit therefore shows up within about 5 minutes.
//
// Only call this for responses that are the same for every visitor: never on
// the `en-CA` language redirect, which depends on the Accept-Language header.
export function cachePage(res) {
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400');
}
