# My Portfolio Website

A one-page portfolio. All the text lives in **data.js**, so you never need to touch the design code.

## 1. Edit your details (on your Mac)

1. Unzip the folder.
2. Open `data.js` in any text editor (VS Code, Xcode or TextEdit in plain-text mode).
3. Replace everything in `[square brackets]` with your real info.
4. Put your CV in `assets/` and name it `Jamil-Resume.pdf` (or change `cvFile` in data.js).
5. Put app screenshots in `assets/projects/` and list them in each project's `screenshots`,
   for example `screenshots: ["assets/projects/s2k-1.png", "assets/projects/s2k-2.png"]`. Up to 2 per project.
6. Double-click `index.html` to preview it in your browser.

## 2. Put it online free with GitHub Pages

1. Sign in at github.com.
2. Click **+ → New repository**.
3. Name it exactly **yourusername.github.io** (your own GitHub username), set it to **Public**, and click Create.
4. Click **uploading an existing file**, drag in everything inside this folder (index.html, data.js, assets, README.md), then click **Commit changes**.
5. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
6. Wait 1 to 2 minutes, then open **https://yourusername.github.io**

## 3. Updating later

Open the repo on GitHub, click `data.js`, click the pencil icon, edit, and **Commit changes**.
The site updates in about a minute. New screenshots: open `assets/projects`, then **Add file → Upload files**.

## 4. After it is live

- In `index.html`, change `og:image` to the full address, e.g.
  `https://yourusername.github.io/assets/og-image.png`, so LinkedIn and WhatsApp show the preview image.
- Add the link to your LinkedIn (Contact info and Featured), GitHub profile, Instagram bio and CV.
- Custom domain later: buy one (about $10 a year), then add it under **Settings → Pages → Custom domain**.

## Tips

- Use real numbers only (downloads, ratings, crash-free rate).
- Get client permission before naming their app. Otherwise describe it, e.g. "Fitness app for a US client".
- Testimonials must be real reviews, copied word for word.
- Set any list in data.js to `[]` to hide that section.
