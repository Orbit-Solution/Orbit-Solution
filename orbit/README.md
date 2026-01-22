# Orbit Solution - Professional Website

A modern, conversion-focused website for Orbit Solution, a software startup providing digital solutions to small and medium businesses in Sri Lanka.

## Features

### Pages
- **Home** - Hero section, services overview, testimonials, stats, and CTAs
- **Services** - Detailed service descriptions with 6 main offerings
- **About Us** - Company mission, vision, values, team, and journey
- **Portfolio** - Project showcase with problem-solution-result format
- **Pricing** - 3 pricing packages with detailed comparisons and add-ons
- **Contact** - Contact form, business info, and Google Maps integration

### Services Offered
1. Website Development (Business sites, E-commerce, Landing pages)
2. Custom Software & Web Applications (Inventory, CRM, Booking systems)
3. Mobile App Development (Android, iOS, Cross-platform)
4. Digital Marketing (Social media, Google Ads, Branding)
5. SEO & Optimization (Local SEO, Speed optimization, Rankings)
6. Maintenance & Support (24/7 support, Security, Hosting)

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Fonts**: Poppins (headings) + Inter (body)

## Design

### Color Palette
- **Primary**: Dark Blue/Navy (#0066ff)
- **Accent**: Orange (#ff9100)
- **Alternative**: Cyan (#00c3ff)
- **Background**: White/Light Grey

### Features
- Fully responsive (mobile-first design)
- Modern UI with smooth animations
- SEO-friendly structure
- Fast loading performance
- Clean and minimal aesthetic

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open your browser and visit:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx      # Main navigation with dropdown
│   └── Footer.jsx      # Footer with links and social
├── pages/
│   ├── Home.jsx        # Homepage with hero and sections
│   ├── Services.jsx    # Services page with details
│   ├── About.jsx       # About page with company info
│   ├── Portfolio.jsx   # Portfolio with project cards
│   ├── Pricing.jsx     # Pricing packages and comparison
│   └── Contact.jsx     # Contact form and info
├── App.jsx             # Main app with routing
├── main.jsx            # Entry point
└── index.css           # Global styles and Tailwind
```

## Customization

### Update Company Information

1. **Contact Details** - Edit `src/components/Footer.jsx` and `src/pages/Contact.jsx`
2. **Phone/Email** - Search for `+94771234567` and `info@orbitsolution.lk`
3. **WhatsApp** - Update WhatsApp links with actual number
4. **Social Links** - Update social media URLs in Footer component

### Add Your Logo

Replace the placeholder logo in:
- `src/components/Navbar.jsx` (line with "OS" text)
- `src/components/Footer.jsx` (line with "OS" text)

### Update Colors

Edit `tailwind.config.js` to change the color scheme.

### Add Images

Replace placeholder images:
- Hero section images
- Portfolio project screenshots
- Update `/api/placeholder/` URLs with actual image paths

## Deployment

### Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to Netlify

## Key Components

### Reusable Components
- **Navbar** - Sticky navigation with mobile menu
- **Footer** - Multi-column footer with links and info
- **Service Cards** - Reusable service display cards
- **Pricing Cards** - Package comparison cards

### Features
- Smooth scroll to sections
- Mobile-responsive navigation
- Animated elements on scroll
- Contact form with validation
- Service filtering in portfolio
- Interactive pricing comparison

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2024 Orbit Solution. All rights reserved.

## Support

For questions or support:
- Email: info@orbitsolution.lk
- Phone: +94 77 123 4567
- WhatsApp: +94 77 123 4567
