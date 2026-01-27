# Litmus Science Documentation

Documentation site for the Litmus Science platform, built with [Nextra](https://nextra.site).

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open http://localhost:3000 to view the docs.

## Build

```bash
# Build static site
npm run build

# Preview build
npm run start
```

## Deployment

This site is configured for static export (`output: 'export'` in next.config.mjs).

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Deploy automatically

### Manual Deployment

```bash
npm run build
# Upload contents of `out/` directory to your hosting provider
```

## Structure

```
pages/
├── index.mdx              # Home page
├── getting-started.mdx    # Quick start guide
├── tutorials/             # Step-by-step tutorials
├── case-studies/          # Real-world examples
├── api-reference/         # API documentation
└── guides/                # In-depth guides
```

## Adding Content

1. Create a new `.mdx` file in the appropriate directory
2. Add an entry to the `_meta.json` file in that directory
3. Write your content using MDX (Markdown + JSX)

## Nextra Components

```mdx
import { Callout, Cards, Card } from 'nextra/components'

<Callout type="info">
This is an info callout.
</Callout>

<Cards>
  <Card title="Card Title" href="/path" />
</Cards>
```

## License

Apache 2.0
