# Abdullah Al Siam

Founder and builder. Co-founder of eReport, founder of Hello Studios, and the person who built and sold Barishal Properties Limited.

This is my portfolio: a one-page site where my character plays with a yo-yo, then falls through the page as you scroll, past my projects, a flight path through my ventures, and a Dino runner in the footer.

Reach me at [siamabdullah.work@gmail.com](mailto:siamabdullah.work@gmail.com), on [LinkedIn](https://www.linkedin.com/in/siamisatwork/), [GitHub](https://github.com/dedsecisamood), [Facebook](https://www.facebook.com/siamisamood/) or [Instagram](https://www.instagram.com/siamisamood/).

Built with Next.js, React, TypeScript, CSS and GSAP. No database, no environment variables.

## Run it locally

You need Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000.

## Where things live

| What | File |
|---|---|
| Name, links, projects, experience | `content/portfolio.ts` |
| Big name in the hero | `components/hero/hero-title.tsx` |
| Role under the hero | `components/hero/hero-section.tsx` |
| About text | `components/about/about-section.tsx` |
| Character art | `public/images/siam-*.webp` |
| Pose head and hand positions | `components/descent/fall-artwork.ts` |
| Tab title and description | `app/layout.tsx` |

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`:

https://dedsecisamood.github.io/portfoliov1/

To build the static version yourself:

```sh
STATIC_EXPORT=1 NEXT_PUBLIC_BASE_PATH=/portfoliov1 npm run build
```

The site also runs on Vercel as a normal Next.js app with no settings.
