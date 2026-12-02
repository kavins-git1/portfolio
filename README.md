# Kavin S | Portfolio

A static portfolio built with HTML, CSS, and vanilla JavaScript. The folder includes the portrait, arc reactor and two technology orbits, violet comet cursor, skills and certificates, project previews, and downloadable résumé. No build step, npm install, backend, database, or environment variables are required.

## Preview on Windows

1. Right-click the ZIP and choose **Extract All**.
2. Open the extracted **Kavin-S-Portfolio** folder and double-click **index.html**.
3. If a browser limits a feature when opening local files, test it on a preview URL or run `py -m http.server 8000` from that folder and open http://localhost:8000/ (Python is optional).

## Deploy on Vercel (GitHub method)

1. Create a GitHub repository. Copy the **contents** of this folder into the repository root, so `index.html`, `assets/`, and `vercel.json` are at the top level. Keep the repository private unless you want the source itself to be public.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Set **Framework Preset** to **Other**. Use the directory containing `index.html` as **Root Directory**. The output directory is the root (`.`); leave build and install commands blank. There are no environment variables.
4. Choose **Deploy** and test the resulting URL. Start with the résumé download, both project links, and the motion toggle.

Official build settings: https://vercel.com/docs/builds

## Before sharing a public link

The owner-only access of the ChatGPT preview does not carry over to another host. Verify your deployment's access settings. The files include your portrait, résumé, public profiles, and the email address used by the contact form. Anyone with access to the deployed page can read that address from the source. The form opens an email draft in the visitor’s email app; it does not send or store messages by itself.

## Quick edits

- **Text, navigation and project cards:** `index.html`. To add a project, duplicate a complete `<article class="project …">` inside `.project-grid`, update the card and heading IDs, then replace the content, image, and links.
- **Profile photo:** `assets/kavin-profile.webp`.
- **Résumé:** `assets/Kavin-S-Resume.pdf`.
- **Comet cursor:** `comet-cursor.js` and `comet-cursor.css`. Use **Motion: off** on the site to pause the effect.
- **Technology icons:** `assets/skills/`. Devicon license is included in that folder.
