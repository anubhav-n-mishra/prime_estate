# PrimeEstate - Real Estate Website

A modern, fully responsive real estate website built with React, TypeScript, Vite, and Tailwind CSS v4. Features beautiful animations powered by Framer Motion and a comprehensive design system.

## 🚀 Features

- **Modern Tech Stack**: React 18, TypeScript, Vite
- **Tailwind CSS v4**: Custom theme with dark mode support
- **Framer Motion**: Smooth, professional animations
- **Responsive Design**: Mobile-first approach
- **Component Architecture**: Reusable, modular components
- **Type-Safe**: Full TypeScript support

## 📦 Project Structure

```
estate/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ElegantShape.tsx # Animated background shapes
│   │   ├── PropertyCard.tsx # Property listing card
│   │   └── StatCard.tsx     # Statistics display card
│   ├── lib/                 # Utility functions
│   │   └── utils.ts         # cn() helper for class merging
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles with Tailwind v4
├── .github/
│   └── copilot-instructions.md  # Project setup guide
└── package.json
```

## 🛠️ Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling with custom theme
- **Framer Motion** - Animations
- **Lucide React** - Icon library
- **clsx + tailwind-merge** - Utility for className management

## 🎨 Components Overview

### ElegantShape
Animated background shape component with customizable gradient, size, rotation, and animation delay. Used in the hero section for visual appeal.

**Props:**
- `className` - Additional CSS classes
- `delay` - Animation delay in seconds
- `width` / `height` - Shape dimensions
- `rotate` - Rotation angle
- `gradient` - Tailwind gradient class

### PropertyCard
Displays property listings with image, details, and pricing.

**Props:**
- `imageUrl` - Property image URL
- `name` - Property name
- `location` - Property location
- `price` - Property price
- `beds` - Number of bedrooms
- `baths` - Number of bathrooms
- `sqft` - Square footage

### StatCard
Displays statistics with icon and label, includes animation on scroll.

**Props:**
- `icon` - React node for the icon
- `value` - Statistic value (e.g., "5,000+")
- `label` - Description label
- `delay` - Animation delay

## 🎨 Tailwind v4 Theme

The project uses a comprehensive theme with CSS variables for easy customization:

### Color Palette
- **Primary**: Dark charcoal (`oklch(0.205 0 0)`)
- **Background**: Pure white (light) / Dark charcoal (dark)
- **Card**: White with subtle borders
- **Muted**: Light gray tones for secondary text
- **Accent**: Consistent with brand colors

### Dark Mode
Toggle dark mode by adding `.dark` class to a parent element. All components automatically adapt using CSS variables.

### Custom Utilities
- Border radius variants: `radius-sm`, `radius-md`, `radius-lg`, `radius-xl`
- Custom color system using OKLCH color space
- Comprehensive dark mode support

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

Dependencies are already installed. If you need to reinstall:

```bash
npm install
```

### Development

```bash
# Start development server
npm run dev
```

Visit `http://localhost:5173` to view the application.

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 Customization Guide

### Changing Colors

Edit the CSS variables in `src/index.css`:

```css
:root {
  --primary: oklch(0.205 0 0);      /* Your primary color */
  --background: oklch(1 0 0);       /* Background color */
  /* ... other colors */
}
```

### Adding New Components

1. Create component in `src/components/YourComponent.tsx`
2. Import and use in `App.tsx` or other components
3. Follow existing patterns for props and TypeScript types

### Modifying Properties Data

Update the `properties` array in `App.tsx`:

```tsx
const properties: PropertyCardProps[] = [
  {
    imageUrl: "your-image-url",
    name: "Property Name",
    location: "City, State",
    price: "$X,XXX,XXX",
    beds: 4,
    baths: 3,
    sqft: "3,500",
  },
  // ... more properties
];
```

## 🎯 Key Features Implemented

### Sections
1. **Hero Section** - Animated hero with floating shapes
2. **Stats Section** - Key metrics with icons
3. **Featured Properties** - Property listings grid
4. **Services Section** - Service offerings
5. **About Section** - Company information
6. **Contact Section** - Contact form and details
7. **Footer** - Site links and information

### Animations
- Fade-up animations on scroll
- Floating shapes in hero section
- Hover effects on cards and buttons
- Smooth page transitions

### Responsive Design
- Mobile-first approach
- Breakpoints: `sm`, `md`, `lg`, `xl`
- Flexible grid layouts
- Touch-friendly interactions

## 📄 License

This project is created for demonstration purposes.

## 🤝 Contributing

This is a template project. Feel free to customize and extend it for your needs!

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
