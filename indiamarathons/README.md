# indiamarathons.com

A static site for marathons and running events across India, co-branded with
Perfect Fitness Solutions Pvt Ltd (pfsindia.in).

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The single-page site |
| `js/events.js` | Race data. Edit this to add upcoming and recent races |
| `images/` | Race and coach photos (copied from the pfsindia repo) |
| `.htaccess` | HTTPS and www redirects for Apache hosting |
| `robots.txt`, `sitemap.xml` | Search engine files |

## Adding a race

Open `js/events.js`. Add an object to `upcoming` (or `recent` once a race has run):

```js
{
  name: "Event name",
  date: "2027-01-31",          // YYYY-MM-DD, or just the year for recent races
  city: "City, State",
  distances: ["5K", "10K", "Half Marathon"],
  url: "https://pfsindia.in/events.html",   // registration link
  image: "images/Morni.jpg"                  // optional
}
```

Only add details you have confirmed.

## Deploying

The site is plain HTML, CSS (Tailwind via CDN) and JavaScript. It needs no build step.

1. Point the `indiamarathons.com` domain (and `www`) at the hosting account.
   Add DNS records at the registrar (A record to the server IP, or the host's CNAME).
2. Upload the contents of this folder to the document root for that domain.
   Keep `.htaccess` in the root. Apache must allow `.htaccess` overrides (`AllowOverride All`).
3. Enable an SSL certificate for both `indiamarathons.com` and `www.indiamarathons.com`
   (Let's Encrypt is fine). The `.htaccess` file forces HTTPS.
4. Submit `https://indiamarathons.com/sitemap.xml` in Google Search Console.

## Notes

- The domain `indiamarathons.com` must be registered by the team. It is not
  set up by this code.
- The header and footer link to pfsindia.in for registration and coaching.
  Those links are the main cross-link between the two sites.
- The PFS logo is loaded from `profitsports.in`, the same as on pfsindia.in.
  Copy it into `images/` if you want the site to work without that host.
