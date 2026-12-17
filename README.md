# Dhruva Tech contact cards

A small static site: a contact directory with one shareable contact page per person. No backend, no build step.

| File | What it is |
| --- | --- |
| `index.html` | The public page. `/` lists contacts, `/?p=rajan` shows one person's contact page. |
| `people.json` | **All the data.** Edit this to add, change or remove people. |
| `editor.html` | A form for editing people with a live preview. It exports a new `people.json`. |
| `app.js`, `styles.css` | Shared rendering and the Dhruva Tech theme. |
| `editor.js`, `editor.css` | The editor. |
| `vercel.json` | Lets `/rajan` work as well as `/?p=rajan` on Vercel. |

## Adding or editing a person

1. Open `editor.html` on the live site (or locally).
2. Select a person or click **+ Add person**. Edit their website and social profile URLs under **Links**, and their email and WhatsApp number under **Contact**. The preview on the right updates as you type.
3. Click **Download people.json**.
4. Replace `people.json` in this folder with the downloaded file and push to GitHub. Vercel redeploys in about 30 seconds.

Each person's page address is generated from their page address field, for example `/?p=rajan`. The editor only saves a draft in your own browser. Nobody else sees a change until step 4, so it is safe to leave `editor.html` public.

You can also edit `people.json` by hand, or directly on github.com (pencil icon), which redeploys the same way.

## Running it locally

`fetch` does not work from `file://`, so serve the folder:

```
python -m http.server 5173
```

Then open http://localhost:5173 and http://localhost:5173/editor.html.

## Publishing for free (Vercel)

1. Put this folder in a GitHub repository.
2. On vercel.com, **Add New → Project**, import the repository, and deploy with the defaults (no framework, no build command).
3. Optional: in the project's **Domains** settings, add `links.dhruvatech.com.np` and create the CNAME record it shows at your DNS provider.

GitHub Pages, Netlify and Cloudflare Pages work the same way. On GitHub Pages only the `/?p=slug` form of the link works.

## Photos

Use a full URL, or put the image in an `images/` folder here and write `images/name.jpg`. Square photos look best. Leave it empty to show initials.
