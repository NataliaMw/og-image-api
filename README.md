# og-image-api

A URL in, a 1200x630 Open Graph image out. Built with Next.js and `@vercel/og`, with a small playground to design the image and copy the link.

![The playground, with a live preview](./docs/playground.png)

![Dark theme example](./docs/example-dark.png)
![Light theme example](./docs/example-light.png)

Both examples above come straight out of `/api/og`.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the playground. There is no hosted demo: the endpoint runs on the Edge runtime and needs a server, so GitHub Pages cannot serve it.

```bash
npm test
npm run lint
npm run build
```

## The endpoint

```
GET /api/og
```

| Parameter     | Type   | Default       | Description                                                        |
|---------------|--------|---------------|--------------------------------------------------------------------|
| `title`       | string | `Hello World` | The main heading text                                              |
| `description` | string | *(empty)*     | Subtitle text                                                      |
| `theme`       | string | `light`       | `light` or `dark`                                                  |
| `accent`      | string | `#6366f1`     | Accent color as a 6 digit hex, `#` encoded as `%23` in the query. Anything else falls back to the default. |

```
/api/og?title=Launch%20Day&description=We%20are%20live!&theme=dark&accent=%23f43f5e
```

In a page:

```html
<meta property="og:image" content="https://your-domain.com/api/og?title=Hello&theme=dark&accent=%236366f1" />
```

In a Next.js app:

```tsx
export const metadata = {
  openGraph: {
    images: [{ url: "/api/og?title=My+Page&theme=dark&accent=%2310b981", width: 1200, height: 630 }],
  },
};
```

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/NataliaMw/og-image-api)

## What I would do next

Custom fonts and a logo parameter, so the image looks like your site and not like mine.

## License

MIT
