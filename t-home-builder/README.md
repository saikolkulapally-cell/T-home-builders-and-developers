# T- Home Builders and Developers — flat sale page

A single-page sale website for the 2 BHK and 3 BHK flats at T- Home Builders and Developers, Badangpet, Hyderabad. It is written in plain HTML, CSS and JavaScript, with no framework, build step or paid dependency. It can be hosted free on any static host.

The page is designed mobile-first and tested from 360 px to 1440 px wide. It keeps the important facts and the owner's contact details close to the top, and gives buyers a WhatsApp button, a phone link and an inquiry form.

## What is in this folder

```text
t-home-builder/
├─ index.html                  page shell, SEO tags and structured data
├─ css/
│  └─ styles.css               layout, type, colours, responsive rules and motion
├─ js/
│  ├─ content.js               all editable copy, facts, photos and contact data
│  └─ main.js                  rendering, interactions and motion
├─ assets/
│  ├─ images/                  exterior photos, placeholders, logo and share image
│  ├─ docs/                    note only; no public papers are linked
│  └─ fonts/                   self-hosted Newsreader, Fraunces and Public Sans files
├─ robots.txt
├─ sitemap.xml
└─ README.md
```

`index.html` contains the semantic page skeleton. The visible facts, prices, contact details and photo list are injected from `js/content.js`, so routine updates do not require editing the markup.

## Run it locally

A local server is better than double-clicking `index.html`, because the form and map behave more like production.

With Python installed:

```powershell
cd "C:\Users\Sai Charan\OneDrive\Documents\Default Project\t-home-builder"
python -m http.server 8000
```

Then open `http://localhost:8000/`.

Any small static server works. There is no `npm install`, no build command and no framework.

## Edit the property facts and copy

Open `js/content.js`. Every section is a named object:

| Section | What it controls |
| --- | --- |
| `site` | Page title, description, share image, site URL and footer disclaimer |
| `ui` | Navigation labels, the main WhatsApp button label, form messages and validation errors |
| `owner` | Ajay's phone, WhatsApp number, email and the negotiation contact |
| `hero` | Headline, support line, starting price, button labels, image alt text and caption |
| `photos` | Gallery images, captions, alt text and placeholder labels |
| `details` | The fact table and owner note under “Flat details” |
| `about` | About paragraphs and the second exterior photo |
| `building` | Building amenities and nearby-place groups |
| `location` | Address lines, map link and locality map |
| `contact` | Contact intro, form title and form endpoint |
| `footer` | Footer headings and small print |

The page re-renders from this file on reload. Do not put HTML in these strings; they are inserted as text for safety.

### Facts supplied for this listing

These facts came from the owner or the brief and are already used on the page:

- 2 BHK and 3 BHK flats.
- Built-up areas from 1,020 to 1,925 sq ft.
- Five floors.
- East- and west-facing flats.
- About two years old.
- Good furnishing.
- Starting price: ₹54 lakh, confirmed. The hero, details table, metadata, structured data and share image all use this figure.
- Parking: available.
- Maintenance: free.
- Lift and generator: available.
- Own parking, 24/7 security, lift and generator in the building.
- Negotiation contact: `9000 217 837`.
- Home loan contact: `9000 217 837`.
- Owner: Ajay, `9000 217 837`.
- PIN code: `500058`.
- Map pin: <https://maps.app.goo.gl/s6rpyNomc132pvK17>.
- Nearby places, as supplied by the owner:
  - Mount Carmel Global School, 2.5–3.5 km.
  - Chavan Hospitals, Balapur, about 1.0–1.5 km.
  - Bus stop near MVSR Engineering College, about 500–700 m.
  - G-Mart Super Market, about 0.5–1.0 km.

Do not treat other statements on the page as verified facts. Anything in square brackets is a placeholder, and the page says so in the surrounding copy.

### Placeholder checklist

Search `js/content.js`, `index.html`, `sitemap.xml`, `robots.txt` and this README for `[` and for `example.com` before publishing. Every item below still needs an answer or a deliberate decision.

| Placeholder | Where | What is needed |
| --- | --- | --- |
| `[SITE URL]` | `content.site.url` | Final `https://` address of the deployed page |
| Owner email | `content.owner.email` | Optional and blank. Add it only if you switch the form to email delivery |
| `example.com` | `index.html`, `sitemap.xml`, `robots.txt` | Replace with the same final site URL |
| Street address | Details, location and JSON-LD | Building number and street. The PIN code `500058` is known; the street address is not |
| Form endpoint | `content.contact.formEndpoint` | Optional and blank. The form uses the call and WhatsApp fallback |
| Placeholder gallery photos | `assets/images/placeholder-*.webp` | Real photos of the flat |

There is no measured floor plan and no public title deed, approved plan or occupancy certificate in this project. Those sections are deliberately not part of the page; buyers should ask Ajay directly.

## Replace the photos

The hero photo is `assets/images/hero-aerial.webp`, converted from the supplied `hero-aerial.jpg`. Change `--hero-image` at the top of `css/styles.css` to swap it, and update the matching preload `href` in `index.html` if the file name changes. The mobile and desktop background positions are set in the same CSS file.

The two exterior photos were supplied by the owner and are already compressed to WebP:

- `exterior-street-448.webp`, `-640.webp`, `-896.webp`
- `exterior-front-480.webp`, `-800.webp`, `-1200.webp`

The interior gallery images are generated placeholders. Replace these files with real photos of the same flat, keeping the file names so the page continues to work:

- `placeholder-living.webp`
- `placeholder-kitchen.webp`
- `placeholder-bedroom.webp`
- `placeholder-balcony.webp`

Or change the paths in `content.photos.items`.

When adding photos:

1. Resize the long edge to about 1200–1600 px; do not upload 5–10 MB phone originals.
2. Export as WebP at roughly 75–82 quality.
3. Keep the correct width and height in `content.js` so the layout does not jump.
4. Write specific alt text that describes what is visible. Do not write “image” or stuff keywords.
5. Remove the placeholder wording from the caption, `kind` and alt text once a real photo is in place.
6. If you add a new gallery item, copy the whole object and add matching widths. The gallery does not require a fixed number of photos.

### Logo files

The supplied logo is kept as `assets/images/logo-source.jpg`. The web versions are:

- `logo-mark.png` — the T-and-buildings emblem, transparent, used in the header.
- `logo-lockup-dark.png` — the full lockup for light backgrounds, used when a share image or another light surface needs it.
- `logo-lockup-light.png` — the full lockup with cream lettering, used in the footer.
- `favicon.png` and `apple-touch-icon.png` — the emblem on a cream tile.

The header shows the emblem beside the two-line name from `content.site.brandLines`. The footer shows the full light lockup and the location. To change the name, edit `content.site.name` and `content.site.brandLines`; to replace the logo, regenerate the PNG files from the supplied artwork and keep the same file names.

## Connect the inquiry form

Out of the box, the form validates the fields, blocks the honeypot, and then opens WhatsApp to Ajay with the buyer's name, phone, visit time and message already written. The buyer must press send in WhatsApp for Ajay to receive it. This is the chosen setup for this listing, with no third-party form service.

If you later want inquiries by email:

1. Create a free form at [Formspree](https://formspree.io/) or another service that accepts a normal HTML form POST and returns JSON.
2. Copy the form endpoint, for example `https://formspree.io/f/abcdwxyz`.
3. Set `content.contact.formEndpoint` to that URL in `js/content.js`.
4. Set `content.owner.email` to Ajay's real email for the mailto fallback.
5. Submit a test inquiry on the live page and confirm the email arrives.

The page also adds two hidden fields to the POST:

- `_subject`: “Flat inquiry from T- Home Builders and Developers website”
- `source`: “T- Home Builders and Developers website”

If you use a different service, check its field names and response requirements. The form sends `multipart/form-data` with `Accept: application/json`.

If the form endpoint is unset and an owner email is set, the submit button opens the buyer's email app with the message filled in. If neither is set, the page shows direct phone and WhatsApp links instead. The honeypot field is hidden from people and should stay empty.

The form asks for a name, phone, optional email, preferred visit date and time, and a message. It does not ask for financial information. Do not add Aadhaar, PAN, bank details or payment fields.

## Set the site URL and SEO

Before publishing, replace the placeholder URL everywhere:

1. `content.site.url` in `js/content.js`.
2. The canonical link, Open Graph `og:url`, `og:image` and Twitter `twitter:image` in `index.html`.
3. The JSON-LD `url` and image URLs in `index.html`.
4. `sitemap.xml` and `robots.txt`.

The share image is `assets/images/og-preview.jpg` at 1200 × 630 px. It contains the supplied exterior photo, the logo, the price and the flat sizes. If the price changes, regenerate the image or remove the price from it.

The JSON-LD is a `RealEstateListing` with an `Apartment`, address locality, PIN code, floor-size range, facing, floors, furnishing, age, parking, lift, generator, maintenance, offer price and seller. Keep it consistent with `content.js`. It intentionally leaves out a street address, RERA number and document claims because those are not known.

After deployment, check the page in:

- Google's Rich Results Test.
- Facebook Sharing Debugger.
- WhatsApp link preview.
- LinkedIn Post Inspector.

Search engines may take time to pick up the page. Submitting `sitemap.xml` in Google Search Console speeds this up.

## Deploy free

Any static host works because there is no server code.

### Netlify Drop

1. Go to <https://app.netlify.com/drop>.
2. Drag the whole `t-home-builder` folder onto the page.
3. Rename the generated site or connect a domain.
4. Set the final URL in the files listed above.
5. Redeploy after the URL changes.

### Cloudflare Pages

1. Create a Pages project and upload the folder, or connect a Git repository.
2. Leave the build command empty.
3. Set the output directory to the folder that contains `index.html`.
4. Add the custom domain, then update the URL placeholders.

### GitHub Pages

1. Put the contents of `t-home-builder` in a repository.
2. Enable Pages for the branch, with the folder root as the source.
3. Use the resulting `https://<user>.github.io/<repo>/` URL in all placeholders.
4. The relative asset paths work from a subfolder. The canonical, Open Graph and sitemap URLs must be absolute.

Do not upload the original full-size owner photos or any private documents to a public repository.

## Before publishing: verification checklist

- [x] Name confirmed: “T- Home Builders and Developers”, including the space after “T-”.
- [x] Owner number confirmed: `9000 217 837`; WhatsApp is on `+91 90002 17837`.
- [x] Negotiation and home-loan contact confirmed as `9000 217 837`.
- [x] Starting price confirmed at ₹54 lakh and used consistently in the hero, details table, metadata, structured data and share image.
- [ ] Confirm which flat type and floor the confirmed price applies to.
- [x] Parking, maintenance, lift, generator, home-loan contact and security details confirmed.
- [x] Nearby place names and distances confirmed.
- [ ] Confirm what “good furnishing” includes.
- [ ] Replace or approve the interior placeholder images.
- [ ] Add the full street address only if the owner wants it public. The PIN code is already shown as `500058`.
- [x] Form delivery chosen: direct phone and WhatsApp fallback; no email endpoint required.
- [ ] Update the canonical, Open Graph, Twitter, sitemap and robots URLs.
- [ ] Check the map pin still opens the correct building.
- [ ] Read the disclaimer with the owner and keep it accurate.
- [x] Open the site at 360, 390, 768, 1024 and 1440 px wide. No overflow, and the price stays visible without scrolling.
- [ ] Test with a keyboard: skip link, menu, gallery, lightbox and form.
- [ ] Test on a real phone: tap targets, sticky WhatsApp bar, swipe in the lightbox and the phone links.
- [x] Run Lighthouse: 100 Accessibility, 100 Best Practices and 100 SEO in the latest build.
- [x] Confirm there are no console errors.

## Design and accessibility notes

- Headings use Newsreader, the hero headline uses Fraunces, and body text uses Public Sans. All three are self-hosted WOFF2 files from Google Fonts. A small Noto Sans subset supplies the ₹ glyph.
- The palette is warm cream, sand, charcoal, sage and terracotta. The only gradients are the hero's legibility scrim and its 80 px fade into the page background. There are no glows, blobs, pills, emoji or decorative icon fonts.
- Corners are 4–8 px. Spacing follows a 4 px scale.
- The hero uses a filled terracotta “Book a site visit” button and an outlined cream “See the flats” button. The main WhatsApp action is also filled, and the form submit is outlined.
- The gallery opens a modal lightbox with Escape, arrow keys, Home/End, on-screen controls and touch swipe. Focus returns to the photo that opened it.
- The form has visible labels, inline errors, a status live region, a honeypot and a direct-contact fallback.
- Images below the fold use `loading="lazy"` and explicit width/height. The hero is a CSS background image, preloaded with high fetch priority and described to screen readers with `role="img"` and the alt text from `content.hero.alt`.
- Motion uses short `opacity` and `transform` transitions: a hero entrance, scroll reveals, button and link feedback, gallery zoom, menu drop, lightbox fades and form feedback. All of it is disabled by `prefers-reduced-motion`.
- The page sets no analytics cookies. The form service and Google Maps embed may set their own cookies; mention this in a privacy note if the owner needs one.

## Content and legal caution

This is a listing page, not a title check. The owner is responsible for the accuracy of the price, area, floor, facing, furnishing, parking, maintenance and loan contacts. Never promise loan approval, clear title or government approval on the owner's behalf.

Documents are not published on this page. If a buyer asks for title papers, approvals or a RERA number, direct them to Ajay. Do not add a document badge or claim unless the owner supplies the paper and approves publication.

## Credits

- Exterior photographs and logo artwork: supplied by the owner.
- Typefaces: Newsreader, Fraunces and Public Sans, Google Fonts, SIL Open Font License.
- Map embed: Google Maps.
- Placeholder illustrations: generated for this project and safe to replace.
