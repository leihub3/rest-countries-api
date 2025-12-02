# REST Countries API with color theme switcher

This is a solution to the [REST Countries API with color theme switcher challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/rest-countries-api-with-color-theme-switcher-5cacc469fec04111f7b848ca).

## Overview

### The challenge

Users should be able to:

- See all countries from the API on the homepage
- Search for a country using an `input` field
- Filter countries by region
- Click on a country to see more detailed information on a separate page
- Click through to the border countries on the detail page
- Toggle the color scheme between light and dark mode

### Built with

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Material-UI (MUI)](https://mui.com/) - UI component library
- [React](https://reactjs.org/) - JavaScript library
- REST Countries API - [restcountries.com](https://restcountries.com/)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## Project Structure

```
├── app/
│   ├── country/
│   │   └── [code]/
│   │       └── page.tsx      # Country detail page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Homepage
├── components/
│   ├── Header.tsx            # Header with theme switcher
│   └── ThemeProvider.tsx     # Theme context provider
├── lib/
│   └── api.ts                # API functions
├── types/
│   └── country.ts            # TypeScript types
└── package.json
```

## Features

- **Homepage**: Displays all countries in a responsive grid layout
- **Search**: Real-time search functionality to find countries by name
- **Filter**: Filter countries by region (Africa, Americas, Asia, Europe, Oceania)
- **Country Details**: Detailed view with comprehensive country information
- **Border Navigation**: Click on border countries to navigate between related countries
- **Dark/Light Mode**: Toggle between light and dark themes with persistent storage
- **Responsive Design**: Mobile-first approach with breakpoints for all screen sizes

## API

This project uses the [REST Countries API](https://restcountries.com/) to fetch country data.

## License

This project is open source and available under the MIT License.
