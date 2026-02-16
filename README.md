# Tour — Next.js conversion

This repository is a minimal Next.js scaffold converted from the original PHP site.

Quick start

1. Install dependencies

```bash
cd /workspaces/Tour
npm install
```

2. Run development server

```bash
npm run dev
# open http://localhost:3000
```

Notes
- The original PHP content has been copied into `public/html/index.html` and is served by the Next.js `pages/index.js` via `dangerouslySetInnerHTML`.
- `vendor.css` and `vendor.js` are available in `public/` for static serving.
- This is an initial automated conversion; further refinements (converting PHP templates to React components, copying image assets, and converting all pages) are recommended.
