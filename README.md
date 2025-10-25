# react-bun-tailwind

Minimal React + TypeScript + TailwindCSS starter configured for Bun + Vite.

Quick start

1. Install dependencies with Bun:

```bash
bun install
```

2. Start the dev server:

```bash
bun run dev
```

3. Build for production:

```bash
bun run build
```

Fonts

This project can use local fonts placed under `src/assets/fonts`. I added a setup that expects the following files (place them into the folder):

- `Satoshi-Variable.woff2` (variable Satoshi)
- `Satoshi-Regular.woff2` (regular Satoshi)
- `LouisGeorgeCafe-Regular.woff2` (Louis George Cafe)

Example CSS in `src/index.css` already includes `@font-face` rules and sets `Satoshi Variable` as the default body font. If you don't have the font files you can:

- Download Satoshi from FontShare or the vendor and copy the .woff2 files to `src/assets/fonts`.
- Download Louis George Cafe (commercial) from its vendor and place the .woff2 file in the same folder.
- Alternatively use a web provider (if available) or the `@fontsource` packages.

If you want me to download and add the font files for you, paste the font files here or grant the URLs and I'll attempt to fetch them (note: respect license terms).

Notes

- This project uses Vite as the bundler and dev server. Bun can run the npm scripts via `bun run <script>` after `bun install`.
- If you prefer to run the Vite binary directly you can use `npx vite` or `bunx vite`.

