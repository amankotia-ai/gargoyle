Public assets folder

Place static, non-imported assets here. Everything in this folder is served at the site root during dev and in the production build.

Suggested structure:
- images/ — photos and general images (e.g., images/hero.jpg)
- logos/ — brand marks (e.g., logos/logo.svg)
- icons/ — favicons and app icons (e.g., icons/favicon.ico)
- fonts/ — web fonts (e.g., fonts/Inter.woff2)

Referencing assets in code (Vite/React):
- Use absolute paths from the web root:

```jsx
// logo at public/logos/logo.svg
<img src="/logos/logo.svg" alt="Logo" />

// photo at public/images/hero.jpg
<img src="/images/hero.jpg" alt="Hero" />
```

Notes:
- Files in `public/` are not processed or hashed by the bundler; they are copied as-is.
- If you need bundling/optimization or hashed filenames, import assets from `src/` instead.

