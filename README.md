# CD Studio website

The CD Studio website, built with Next.js (App Router) and Tailwind CSS. Every
page is static. It is deployed on Vercel.

## Run it

```bash
pnpm install
pnpm dev
```

Before committing, run `pnpm lint` and `pnpm build`.

## Change the content

| What                                     | Where                                                      |
| ---------------------------------------- | ---------------------------------------------------------- |
| Projects, featured projects              | `lib/projects.ts`                                          |
| Services                                 | `lib/services.ts`                                          |
| About page, client logos                 | `lib/about.ts`                                             |
| Case studies                             | `lib/caseStudies.ts` and `components/case-studies`         |
| Form questions and choices               | `lib/projectForm.ts`                                       |
| Colours and type styles                  | `app/globals.css`                                          |
| Social preview image                     | `app/opengraph-image.png`                                  |

Search the code for `PLACEHOLDER` to find copy and images that still need the
real thing.

## The contact form

The form posts to a Cloudflare Worker, which sends the email with Resend. See
[workers/contact/README.md](workers/contact/README.md). Without
`NEXT_PUBLIC_CONTACT_ENDPOINT` the form cannot send.

## The palette switcher

It appears on previews and in development, never on the live site. Once a
palette is chosen, delete `components/layout/PaletteSwitcher.tsx`, its use in
`app/layout.tsx`, `NEXT_PUBLIC_SHOW_PALETTES` in `next.config.ts`, and the
unused palettes in `app/globals.css`.
