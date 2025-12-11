# Lincoln Corners Pakistan - Maintenance App

A standalone Next.js application for displaying a maintenance page when the main website is undergoing updates.

## Features

- Modern, responsive maintenance page
- Lincoln Corners Pakistan branding (logo and US Flag)
- Social media links (Facebook, Instagram)
- Dark mode support
- Lightweight and fast

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development Mode

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the maintenance page.

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Deployment

This app can be deployed to any hosting platform that supports Next.js:

### Vercel (Recommended)
1. Push the code to a Git repository
2. Import the project in Vercel
3. Deploy

### Other Platforms
- Netlify
- AWS
- Digital Ocean
- Custom server

### Static Export (Optional)
If you want to export as static HTML:

1. Update `next.config.js`:
```js
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}
```

2. Run build:
```bash
npm run build
```

3. The static files will be in the `out/` directory

## Customization

### Update Social Links
Edit `app/page.tsx` and modify the href attributes in the social media links section.

### Update Logo
Replace the logo files in the `public/` directory with your own.

### Update Content
Edit `app/page.tsx` to change the heading, message, or any other content.

## Structure

```
lc-maintenance/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Maintenance page
│   └── globals.css         # Global styles
├── public/
│   ├── Logo.png            # Lincoln Corners logo
│   ├── US_Flag.svg         # US Embassy flag
│   ├── f.svg               # Facebook icon
│   └── instagram.svg       # Instagram icon
├── package.json
├── next.config.js
├── tsconfig.json
├── tailwind.config.ts
└── postcss.config.js
```
