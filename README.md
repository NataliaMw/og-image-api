# OG Image Generator API

A dynamic Open Graph image generator built with Next.js and `@vercel/og`. Generate beautiful, customizable OG images on the fly via a simple API endpoint, and preview them in a built-in playground UI.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to access the playground.

## API Usage

### Endpoint

```
GET /api/og
```

### Query Parameters

| Parameter     | Type   | Default       | Description                          |
|---------------|--------|---------------|--------------------------------------|
| `title`       | string | `Hello World` | The main heading text                |
| `description` | string | *(empty)*     | Subtitle / description text          |
| `theme`       | string | `light`       | `light` or `dark`                    |
| `accent`      | string | `#6366f1`     | Accent color as hex (e.g. `#f43f5e`) |

### Examples

**Basic usage:**

```
/api/og?title=My%20Blog%20Post
```

**Dark theme with custom accent:**

```
/api/og?title=Launch%20Day&description=We%20are%20live!&theme=dark&accent=%23f43f5e
```

**Use in HTML meta tags:**

```html
<meta property="og:image" content="https://your-domain.com/api/og?title=Hello&theme=dark&accent=%236366f1" />
```

**Use in a Next.js app:**

```tsx
export const metadata = {
  openGraph: {
    images: [
      {
        url: "/api/og?title=My+Page&theme=dark&accent=%2310b981",
        width: 1200,
        height: 630,
      },
    ],
  },
};
```

## Playground

Visit the root URL (`/`) to access the interactive playground where you can:

- Type a custom title and description
- Toggle between light and dark themes
- Pick from preset accent colors or use a custom one
- See a live preview of the generated image
- Copy the full URL to use in your projects

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/NataliaMw/og-image-api)

## Tech Stack

- **Next.js 15** (App Router, Edge Runtime)
- **@vercel/og** (Satori + Resvg for image generation)
- **Tailwind CSS 4** (Playground UI)
- **TypeScript**

## License

MIT
