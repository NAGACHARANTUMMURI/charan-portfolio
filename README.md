
# Portfolio
Run: `npm install`, `npm run dev`. Deploy: `npm run build`, publish `dist/` (Vercel or Netlify).

Add to `public/`, then rebuild:
- `charan_resume.pdf`
- `profile.jpg`
- `certificates/`: hackerrank-software-engineer.pdf, freecodecamp-responsive-web.pdf, hackerrank-sql.pdf, hackerrank-css.pdf, lpu-dsa-cpp.pdf, codec-training.pdf, codec-internship.pdf, codec-lor.pdf

Contact form: get a free key at web3forms.com and set `VITE_WEB3FORMS_KEY` in `.env` (and in your host's settings).

## Deploy
1. Create an empty GitHub repository, then run:
   `git init && git add . && git commit -m "Portfolio" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`
2. In Vercel, import the repository and add `VITE_WEB3FORMS_KEY`.
3. Custom domain: add it under Settings, Domains, then copy the DNS records Vercel shows to your registrar.
4. Redeploy. Canonical URL, share image and sitemap follow the production domain (set `SITE_URL` to override).

Photo: `profile.jpg`, `.png` or `.webp`. Certificates may be `.pdf`, `.jpg` or `.png`.
=======
# charan-portfolio
