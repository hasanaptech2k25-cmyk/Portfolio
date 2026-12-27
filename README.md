# Portfolio
Needs Node 20+. Run `npm install`, then `npm run dev`. `npm run build` outputs `dist/` for Netlify or Vercel.

Edit `src/data/site.js` (name, links, email, photo, CV) and `src/data/content.js` (skills, services, projects).
Also change the name in `index.html` (title).

## Connect the contact form
1. Create a free form at formspree.io.
2. Paste its URL into `formEndpoint` in `src/data/site.js`.
3. Send a test message.
Without it, the form opens the visitor's email app (if `email` is set).
