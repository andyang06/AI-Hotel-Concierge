# The Lumiere - AI Hotel Concierge

A luxurious, mobile-first web application for The Lumiere boutique hotel in San Francisco. This AI-powered concierge app provides guests with an elegant chat interface, curated experiences marketplace, and personalized guest profile.

## 🎨 Design Philosophy

The Lumiere embodies ultra-premium hospitality design with:

- **Typography**: Playfair Display (serif) for headings, Inter (sans-serif) for body text
- **Color Palette**: 
  - Warm Stone/Cream (#F2F2EF) - Primary background
  - Charcoal/Onyx (#1c1c1c) - Primary text
  - Champagne Gold (#C5A059) - Accent color
- **Aesthetic**: Sharp corners, minimalist layout, thin borders, backdrop blurs

## ✨ Features

### 1. Landing View
- Full-screen luxury hotel lobby background
- Room number display with connection status
- Elegant entrance to the main application

### 2. AI Concierge (Lumi)
- Sophisticated AI assistant powered by Google Gemini
- Natural conversation for hotel services and local recommendations
- Elegant chat interface with custom loading animations
- Real-time message history

### 3. Curated Marketplace
- High-end experiences and services
- Filter by: All, Experience, Service, Dining
- One-tap reservations with visual confirmation
- Premium photography and elegant card layouts

### 4. Guest Profile
- Digital membership card design
- Room details and checkout information
- Platinum member status display
- Mobile key status indicator

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A Google Gemini API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd AI-Hotel-Concierge
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Add your Google Gemini API key to `.env`:
```
VITE_GEMINI_API_KEY=your_api_key_here
```

5. Start the development server:
```bash
npm run dev
```

6. Open your browser to `http://localhost:5173`

## 🏗️ Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI**: Google Generative AI (@google/generative-ai)
- **Fonts**: Playfair Display, Inter (via Google Fonts)

## 📱 Mobile-First Design

The application is optimized for mobile devices with:
- Responsive layouts that adapt to all screen sizes
- Touch-friendly interactions
- Fixed bottom navigation for easy thumb access
- Smooth transitions and animations
- Hidden scrollbars for a cleaner look

## 🎭 Guest Information

**Default Guest Profile:**
- Name: Alexander Mercer
- Room: 402
- Status: Platinum
- Hotel: The Lumiere, San Francisco

## 🛍️ Curated Experiences

1. **Sunset Bay Charter** - $125
   - Private luxury yacht experience

2. **Extended Sanctuary** - $45
   - Late checkout until 4 PM

3. **In-Suite Couples Massage** - $280
   - Exclusive spa experience

4. **The Pinnacle Tasting Menu** - $180
   - Seven-course culinary journey

## 🤖 AI Assistant (Lumi)

Lumi is your sophisticated AI concierge with:
- Elevated vocabulary and refined tone
- Hotel service booking capabilities
- Local San Francisco recommendations
- 24/7 availability

## 🔧 Development

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📝 Project Structure

```
src/
├── components/
│   ├── Landing.tsx       # Splash screen
│   ├── Navigation.tsx    # Bottom tab navigation
│   ├── Concierge.tsx     # AI chat interface
│   ├── Curated.tsx       # Marketplace
│   ├── Account.tsx       # Guest profile
│   └── LoadingDots.tsx   # Custom loader
├── types.ts              # TypeScript interfaces
├── data.ts               # Static data and constants
├── App.tsx               # Main app component
├── main.tsx             # Entry point
└── index.css            # Global styles
```

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:

```javascript
colors: {
  stone: { cream: '#F2F2EF' },
  charcoal: '#1c1c1c',
  gold: { champagne: '#C5A059' }
}
```

### Typography

Update font imports in `index.html` and modify `tailwind.config.js`:

```javascript
fontFamily: {
  serif: ['"Playfair Display"', 'serif'],
  sans: ['Inter', 'sans-serif'],
}
```

### Experiences

Modify the experiences in `src/data.ts`:

```typescript
export const experienceItems: ExperienceItem[] = [
  // Add your custom experiences here
];
```

## 🔐 Environment Variables

- `VITE_GEMINI_API_KEY`: Your Google Gemini API key (required for AI chat)

## 📄 License

See LICENSE file for details.

## 🙏 Acknowledgments

- Google Fonts for Playfair Display and Inter
- Unsplash for premium imagery
- Google Gemini for AI capabilities
- Lucide React for elegant icons

---

Built with ❤️ for luxury hospitality
