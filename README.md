# Happy Valentine's Day - Luxury Interactive Experience

A premium, cinematic Valentine's Day website built with React, Next.js, Tailwind CSS, and Framer Motion. Designed to feel intentional, confident, and emotionally refined.

## Features

✨ **Luxury Design**
- Deep rose, soft pink, and champagne gold color palette
- Glassmorphism panels with subtle glows and soft shadows
- Apple-level UI polish throughout

🎬 **Cinematic Animations**
- Animated hero with floating particles and light sparkles
- Letter-by-letter name animation
- Smooth micro-interactions on every element
- Typewriter effect for secret message reveal

🎵 **Background Music**
- Auto-playing Afro-R&B instrumental (Tems-style vibe)
- Floating music control button (mute/unmute)
- Respects browser autoplay policies

📜 **Scroll Experience**
- "Why You're My Val" section with animated cards
- "The Vibe" section with animated abstract visuals
- Locked secret message with unlock interaction
- Final moment with heart burst animation

📱 **Fully Responsive**
- Mobile-first design approach
- Optimized for all screen sizes
- Touch-friendly interactions

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm/pnpm installed

### Installation

1. **Install dependencies:**
```bash
pnpm install
# or
npm install
```

2. **Add background music (optional):**
   - Place your Afro-R&B instrumental audio file at `public/afro-rb-instrumental.mp3`
   - If no file is provided, the music player will gracefully degrade

3. **Customize the content:**
   - Open `components/SecretMessage.tsx` and update the `fullMessage` variable with your custom message
   - Modify card text in `components/WhyYourMyVal.tsx`
   - Update colors in `app/globals.css` if desired

### Running Locally

```bash
pnpm dev
# or
npm run dev
```

Visit `http://localhost:3000` to see your Valentine's experience!

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy"

Vercel will automatically detect Next.js and optimize your deployment.

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Connect your GitHub repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `.next`

### Deploy Anywhere

The project is fully static-compatible. You can:
1. Run `npm run build`
2. Deploy the `.next` folder to any static host
3. Use services like GitHub Pages, Firebase Hosting, etc.

## Customization Guide

### Colors
Edit the CSS variables in `app/globals.css`:
```css
--primary: 340 70% 50%;      /* Rose/Red */
--accent: 50 90% 65%;        /* Champagne Gold */
```

### Messages
- **Secret Message**: `components/SecretMessage.tsx` line 33
- **Section Titles**: Update individual component files
- **Card Content**: `components/WhyYourMyVal.tsx`

### Animations
- All animations use Framer Motion
- Adjust `transition` properties for speed
- Modify `animate` values for different effects

### Music
Replace `public/afro-rb-instrumental.mp3` with your chosen track.

## Technical Stack

- **Framework**: Next.js 16
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Scroll Detection**: react-intersection-observer
- **Icons**: Lucide React
- **Font**: Geist (Google Fonts)

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (iOS 12+)
- Mobile browsers: Optimized for touch

## Notes

- The site respects browser autoplay policies. Music will only play after user interaction.
- All animations are GPU-accelerated for smooth 60fps performance
- The design uses semantic HTML for accessibility
- Responsive breakpoints: mobile (default) → tablet (md) → desktop (lg)

## Hard Constraints Honored

✅ No "I love you" language  
✅ No proposal phrasing  
✅ No cringe love paragraphs  
✅ No childish emoji spam  
✅ Premium, calm, and confident aesthetic

---

**Made with intention.** 💫

For questions or customization help, feel free to modify any component or reach out!
