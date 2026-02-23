# ArcGIS React App - GeoViz

A modern, responsive web GIS application built with **React**, **Vite**, and **ArcGIS API for JavaScript**. This proof-of-concept showcases map visualization, basemap switching, and interactive map controls.

## Features

### 📍 Interactive Map
- Full-screen responsive map powered by ArcGIS MapView
- Centered on India with zoom level 5
- Smooth interactions and animations

### 🗺️ Basemap Controls
- **Basemap Gallery**: Browse and select from a curated collection of basemaps
- **Basemap Toggle**: Quick switch between topographic and street views
- **Live State Tracking**: Header button reflects gallery open/closed state via `aria-pressed`

### 🧭 Navigation Controls
- **Home Button**: Returns map to default center and zoom
- **Zoom In/Out**: Precise zoom controls with bounds checking
- **Locate Me**: Uses browser geolocation to center map on user location

### 🔍 Search Widget
- Full-featured search bar in top-right corner
- Integrated with ArcGIS world geocoding service
- Auto-zoom to search results

### 🎨 Modern UI/UX
- Gradient header with professional styling
- Responsive button group organization (nav, basemap, utilities)
- Smooth transitions and hover effects
- Mobile-friendly responsive design
- Full-viewport layout (no scrollbars)

## Tech Stack

- **Frontend**: React 19 + Vite 6
- **Maps**: ArcGIS Core 4.32
- **Components**: Calcite Components 3.0
- **Styling**: Custom CSS with responsive design
- **Build**: Vite with ESLint

## Project Structure

```
src/
├── App.jsx              # Main app component with map setup
├── App.css              # App layout (full-height flex)
├── main.jsx            # React entry point
├── components/
│   └── Header.jsx      # Navigation header with map controls
└── styles/
    └── basemap.css     # Basemap gallery styling
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/D-Kodes/ArcGis_reactapp.git
cd ArcGis_reactapp

# Install dependencies
npm install
```

### Development

```bash
# Start dev server with HMR
npm run dev
```

Open [http://localhost:5174](http://localhost:5174) in your browser.

### Build for Production

```bash
# Build optimized bundle
npm run build

# Preview production build
npm run preview
```

## Available Scripts

- `npm run dev` - Start Vite dev server
- `npm run build` - Create optimized production build
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint code quality checks

## Key Components

### Header.jsx
Interactive header bar featuring:
- Company branding (GeoViz)
- Map control buttons (Home, Zoom, Locate)
- Basemap gallery toggle button with active state indicator
- User profile display

### App.jsx
Main application setup:
- MapView initialization centered on India
- Dynamic widget imports (Search, BasemapToggle, BasemapGallery, Expand)
- Proper cleanup on component unmount

## Configuration

### Map Settings
- **Center**: [78.9629, 20.5937] (India)
- **Default Zoom**: 5
- **Default Basemap**: arcgis-topographic

### Available Basemaps
- ArcGIS Topographic
- Streets
- Streets (Night)
- Terrain
- USGS Topo
- And more from ArcGIS basemap gallery

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Learning Resources

### ArcGIS JavaScript API
- [Official Documentation](https://developers.arcgis.com/javascript/latest/)
- [API Reference](https://developers.arcgis.com/javascript/latest/api-reference/)
- [Samples & Code](https://developers.arcgis.com/javascript/latest/sample-code/)

### React & Vite
- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)

## Future Enhancements

- [ ] Custom layer management
- [ ] Feature popup customization
- [ ] Drawing tools
- [ ] Measurement tools
- [ ] 3D scene support
- [ ] Offline data storage
- [ ] Print functionality
- [ ] Layer filtering and querying

## License

This project is open source and available for educational and commercial use.

## Author

**Dinesh** - GIS/Web Developer

---

**Last Updated**: February 2026
