# Quire website

The website for Quire, a PDF editor for Mac, Windows and Linux: https://quire.abhideep.shop

Built with Next.js, TypeScript and Tailwind CSS, and hosted on Vercel.

## Work on it

Needs Node.js 20.9 or later.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000. Before pushing, `npm run lint`, `npm run typecheck` and `npm run build` should pass.

## Where things are

- `app/`: the page, its title and description, fonts, icons and colours (`globals.css`)
- `components/`: one file per section of the page
- `lib/links.ts`: download links and install commands
- `lib/shortcuts.ts`: the keyboard shortcuts shown on the page
- `public/img/`: pictures

## Branches

- `main` is what visitors see. Vercel publishes it after each push.
- `downloads` holds the newest app files. Pushing it makes a [release](https://github.com/abhideepchoubey/quire-website/releases), where the download buttons point. Vercel skips it.
