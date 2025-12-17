# FixMyTV

A modern Next.js website with Server-Side Rendering (SSR) for TV and satellite services.

## Features

- ✅ Next.js 15.1+ with App Router
- ✅ Server-Side Rendering (SSR) by default
- ✅ Tailwind CSS with CSS variables for easy theming
- ✅ Arabic language support (RTL) with Cairo font
- ✅ Modern, responsive design with animations
- ✅ Black & Orange gradient theme
- ✅ Framer Motion animations
- ✅ Images from Unsplash

## Services

1. **تركيب ريسيفيرات ودشوش** - Installation of receivers and satellite dishes
2. **تصليح شاشات** - Screen/TV repair services
3. **اشتراكات bein SPORTS** - bein SPORTS subscriptions

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Customization

All theme colors are defined in `styles/globals.css` using CSS variables. Update these variables to change the entire site's color scheme:

- `--color-primary`: Primary brand color
- `--color-secondary`: Secondary color
- `--color-accent`: Accent color
- `--color-background`: Background color
- `--color-surface`: Surface/card background
- `--color-text`: Main text color
- `--color-text-muted`: Muted text color

## Project Structure

```
├── app/                    # App Router pages (SSR by default)
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── contact/           # Contact page
│   └── services/          # Service pages
├── components/            # Reusable components
├── styles/               # Global styles with CSS variables
└── public/               # Static assets
```

## Tech Stack

- **Next.js 15.1+** - Latest React framework with App Router
- **React 18.3** - UI library
- **TypeScript 5.7+** - Type safety
- **Tailwind CSS 3.4+** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Cairo Font** - Arabic font from Google Fonts
- **Server Components** - Automatic SSR (Server-Side Rendering)
