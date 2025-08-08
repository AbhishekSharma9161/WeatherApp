# WeatherApp 🌤️

A modern, responsive React weather application that provides real-time weather information for cities worldwide. Built with TypeScript, Vite, TailwindCSS, and shadcn/ui components.

![WeatherApp Screenshot](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Vite](https://img.shields.io/badge/Vite-6-purple) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-teal)

## ✨ Features

### 🌍 **Real Weather Data**
- Current weather conditions for any city worldwide
- 5-day weather forecast with detailed daily information
- Real-time data from Open-Meteo API (no API key required)
- Temperature, humidity, wind speed, pressure, and visibility

### 🔍 **Smart City Search**
- Autocomplete suggestions with 50+ major cities
- Comprehensive coverage of Indian and US cities
- State/country information for better identification
- Click-to-select or type-and-search functionality

### 🎨 **Modern Design**
- Beautiful gradient backgrounds and card layouts
- Dark/Light mode toggle with system preference detection
- Responsive design for all screen sizes
- Smooth animations and hover effects
- Glassmorphism UI elements

### 📱 **User Experience**
- Fast loading with optimized API calls
- Error handling with user-friendly messages
- Accessible design with proper ARIA labels
- Mobile-first responsive layout

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite 6 for fast development and building
- **Styling**: TailwindCSS 3 with custom design system
- **UI Components**: shadcn/ui with Radix UI primitives
- **Icons**: Lucide React for consistent iconography
- **Weather API**: Open-Meteo API (free, no key required)
- **State Management**: React hooks for local state
- **Routing**: React Router 6 for SPA navigation

## 📁 Project Structure

```
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   └── ...
│   │   └── weather/         # Weather-specific components
│   │       ├── weather-dashboard.tsx
│   │       ├── city-autocomplete.tsx
│   │       ├── real-forecast.tsx
│   │       ├── mode-toggle.tsx
│   │       └── theme-provider.tsx
│   ├── pages/
│   │   ├── Index.tsx        # Main weather dashboard page
│   │   └── NotFound.tsx     # 404 page
│   ├── services/
│   │   ├── real-weather.ts  # Weather API service
│   │   └── weather.ts       # Weather data types
│   ├── hooks/
│   │   ├── use-mobile.tsx   # Mobile detection hook
│   │   └── use-toast.ts     # Toast notifications
│   ├── lib/
│   │   └── utils.ts         # Utility functions
│   ├── styles/
│   │   └── globals.css      # Global styles and CSS variables
│   └── types/
│       └── api.ts           # Type definitions
├── public/                  # Static assets
├── index.html              # Entry HTML file
├── package.json            # Dependencies and scripts
├── tailwind.config.ts      # TailwindCSS configuration
├── tsconfig.json          # TypeScript configuration
└── vite.config.ts         # Vite configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd weather-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

### Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run typecheck  # Run TypeScript type checking
npm test          # Run tests with Vitest
npm run format.fix # Format code with Prettier
```

## 🌐 Supported Cities

The app includes autocomplete suggestions for 50+ major cities:

### 🇺🇸 United States (25+ cities)
New York, Los Angeles, Chicago, Houston, Phoenix, Philadelphia, San Antonio, San Diego, Dallas, San Jose, Austin, Jacksonville, San Francisco, Columbus, Charlotte, Indianapolis, Seattle, Denver, Boston, Nashville, Detroit, Portland, Las Vegas, Miami, Atlanta

### 🇮🇳 India (30+ cities)  
Delhi, Mumbai, Bangalore, Hyderabad, Ahmedabad, Chennai, Kolkata, Surat, Pune, Jaipur, Lucknow, Kanpur, Nagpur, Indore, Thane, Bhopal, Visakhapatnam, Patna, Vadodara, Ghaziabad, Ludhiana, Agra, Nashik, Faridabad, Meerut, Rajkot, Varanasi

### 🌍 International
London, Tokyo, Paris, Sydney, Berlin, Dubai, Singapore, Toronto, Moscow, Beijing, Madrid, Rome, Istanbul, Bangkok, Cairo, São Paulo

## 🎨 Customization

### Theme Colors
Modify theme colors in `src/styles/globals.css`:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 222.2 47.4% 11.2%;
  /* ... more variables */
}
```

### Adding More Cities
Add cities to `src/components/weather/city-autocomplete.tsx`:

```typescript
const popularCities: City[] = [
  {
    name: 'Your City',
    country: 'COUNTRY_CODE',
    state: 'State/Region',
    lat: latitude,
    lon: longitude
  },
  // ... existing cities
];
```

### Weather API
The app uses Open-Meteo API which is free and doesn't require an API key. To switch to a different weather service, modify `src/services/real-weather.ts`.

## 📱 Responsive Design

The application is fully responsive and optimized for:

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: 1024px+
- **Large screens**: 1440px+

## 🔧 Configuration

### Vite Configuration
The app uses Vite for fast development and optimized building. Configuration is in `vite.config.ts`.

### TailwindCSS
Utility-first CSS framework with custom design tokens. Configuration in `tailwind.config.ts`.

### TypeScript
Strict TypeScript configuration for better code quality and developer experience.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Static Hosting
The built files in `dist/` can be deployed to any static hosting service:

- **Vercel**: Connect your Git repository
- **Netlify**: Drag and drop the `dist` folder  
- **GitHub Pages**: Use GitHub Actions for automatic deployment
- **AWS S3**: Upload `dist` contents to S3 bucket

### Environment Variables
No environment variables required as the app uses a free weather API.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Open-Meteo](https://open-meteo.com/) for free weather API
- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Lucide](https://lucide.dev/) for consistent icons
- [TailwindCSS](https://tailwindcss.com/) for utility-first CSS

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Made with ❤️ and ☀️ by the WeatherApp team**
