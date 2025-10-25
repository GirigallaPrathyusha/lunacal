# Lunacal Assignment - Figma Design Recreation

This project recreates the Figma design provided in the assignment using Next.js, TypeScript, and Tailwind CSS.

## Features

- **Tab Widget**: Interactive tabs (About Me, Experiences, Recommended) with content switching
- **Gallery Widget**: Image gallery with navigation arrows and add image functionality
- **Responsive Design**: Optimized for laptop screens (768px+)
- **Dark Theme**: Matches the Figma design with dark gray backgrounds and proper contrast
- **Interactive Elements**: Hover effects, transitions, and clickable components

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Custom CSS-based icons

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── components/
    ├── TabWidget.tsx
    └── GalleryWidget.tsx
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Design Features

### Layout
- Left panel: Empty space (responsive for laptop view)
- Right panel: Contains both widgets with proper spacing

### Tab Widget
- Three clickable tabs with active state styling
- Scrollable content area with custom scrollbar
- Question mark icon and grid icon for visual consistency

### Gallery Widget
- Gallery title with question mark icon
- Add Image button with hover effects
- Navigation arrows (left/right) for image scrolling
- Three placeholder images with proper spacing

### Styling
- Dark theme with gray-800 backgrounds
- Green accent color for the top banner
- Proper shadows and rounded corners
- Responsive design for screens 768px and above

## Deployment

The project is ready for deployment on platforms like Vercel, Netlify, or Render.

## Assignment Requirements Met

✅ **UI Accuracy**: Matches Figma design colors, fonts, spacing, and shadows
✅ **Functionality**: Tab switching and gallery navigation work properly
✅ **Responsiveness**: Optimized for laptop screens (768px+)
✅ **Clean Code**: Well-structured TypeScript components with proper separation of concerns
✅ **Interactive Elements**: All buttons and tabs are functional with hover effects