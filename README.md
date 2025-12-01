# CloudSync Pro - SaaS Landing Page

A modern, futuristic SaaS product landing page built with React.js and Tailwind CSS.

## Features

- 🎨 Modern, clean UI with glass-morphism effects
- 🎯 Fully responsive design
- ⚡ Built with Vite for fast development
- 🎭 Smooth animations and transitions
- 💳 Interactive pricing toggle (Monthly/Annual)
- 📧 Contact form with validation
- 🎪 Modal popup for "Get Started" CTA
- ⭐ Testimonials section
- 🎨 Custom color scheme: Blue (#1A73E8), White, Dark Gray (#1A1A1A)

## Tech Stack

- **React.js** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
CloudSync/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Navigation bar
│   │   ├── Hero.jsx         # Hero section
│   │   ├── Features.jsx     # Features section
│   │   ├── Pricing.jsx      # Pricing section with toggle
│   │   ├── Testimonials.jsx # Testimonials section
│   │   ├── ContactForm.jsx  # Contact/Signup form
│   │   ├── Modal.jsx        # Modal popup
│   │   └── Footer.jsx       # Footer component
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Sections

1. **Hero Section** - Main tagline "Sync Smarter. Work Faster." with CTA
2. **Features Section** - Highlights key features (Automated Backups, Secure Cloud Storage, Collaboration Tools)
3. **Pricing Section** - Three plans (Basic, Pro, Enterprise) with Monthly/Annual toggle
4. **Testimonials Section** - Customer testimonials
5. **Contact Form** - Signup/Contact form
6. **Footer** - Links and company information

## Dynamic Interactions

- **Pricing Toggle**: Switch between Monthly and Annual pricing plans
- **Modal Popup**: "Get Started" button opens a signup modal
- **Hover Effects**: Smooth scale and color transitions on cards and buttons
- **Smooth Scrolling**: Navigation links smoothly scroll to sections

## Customization

### Colors

Edit `tailwind.config.js` to change the color scheme:

```js
colors: {
  primary: '#1A73E8',  // Your primary color
  dark: '#1A1A1A',      // Your dark background
}
```

### Content

All content is in the component files. Edit the respective component to update:
- Pricing plans in `src/components/Pricing.jsx`
- Features in `src/components/Features.jsx`
- Testimonials in `src/components/Testimonials.jsx`

## License

This project is open source and available for use.

