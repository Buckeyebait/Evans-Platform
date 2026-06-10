# Evan's Code — website

This is the website for **Evan's Code**, a custom website business serving small businesses across the US.

It's a plain website (HTML, CSS, and a little JavaScript). There's nothing to install and no server to run. Open `index.html` in any browser and it works.

---

## See it on your computer

Double-click `index.html`. It opens in your browser. That's it.

(If you want it to behave exactly like it will online, double-click `deploy/preview.command` instead — it serves the site at `http://localhost:8000`.)

---

## Put it online (free)

Run the file **`deploy/push-to-github.command`** (double-click it). It will:

1. Make sure the GitHub command-line tool is installed.
2. Ask you to sign in to GitHub once, in your browser.
3. Create the repo **Evans-Platform** on your account and upload the site.

After that, turn on free hosting:

1. Go to your new repo on github.com → **Settings** → **Pages**.
2. Under "Build and deployment", set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`, and Save.
3. Wait about a minute. Your site is live at `https://YOURUSERNAME.github.io/Evans-Platform/`.

To use your own domain (like `evanscode.com`) later, that's a setting on the same Pages screen — tell Claude and it'll walk you through it.

---

## Change the words and prices

Everything you'd want to edit is in **`index.html`**. Search for the text you see on the page and change it. Common edits:

- **Your email** — it's set to `evan@evanscode.dev` in two places (`index.html` and `scripts/main.js`). Change both to your real email.
- **Prices** — in `index.html`, look for the "PRICING" section.
- **Services and copy** — same file, find the section by its heading.

After any edit, run `deploy/push-to-github.command` again to publish the change.

---

## Add real projects to the "Work" section

Right now the Work section shows three example layouts drawn with code (no photos needed). When you have a real site to show:

1. Take a screenshot, save it in the `assets/` folder.
2. In `index.html`, find the `work-card` block you want to replace.
3. Swap the drawn mockup for your image. There's a comment in the file showing where.

Not sure how? Tell Claude "add this project to my Work section" and hand over the screenshot.

---

## Make the contact form land in your inbox (optional upgrade)

The form already works — it opens the visitor's email app with everything filled in, addressed to you. No setup required.

If you'd rather get submissions straight to your inbox without the visitor's mail app opening:

1. Make a free account at [formspree.io](https://formspree.io) and create a form. They give you a URL.
2. In `scripts/main.js`, set `FORM_ENDPOINT` to that URL.
3. Publish again.

---

## File map

| File | What it is |
|---|---|
| `index.html` | The whole page — all the words live here |
| `styles/main.css` | Colors, fonts, layout, the dark look |
| `scripts/main.js` | Menu, animations, the contact form |
| `assets/` | Logo icon and any images you add |
| `deploy/` | Double-click helpers to preview and publish |
