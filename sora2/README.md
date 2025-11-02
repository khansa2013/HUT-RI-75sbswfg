# Sora 2 - AI Video Generation Website

A modern, beautiful AI video generation website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Modern UI/UX**: Beautiful gradient backgrounds with smooth animations
- **Video Generation Interface**: Interactive form with customizable parameters
  - Text prompt input
  - Duration selection (3-60 seconds)
  - Aspect ratio options (16:9, 9:16, 1:1, 4:3)
  - Style selection (Realistic, Cinematic, Animated, Artistic)
- **Progress Tracking**: Real-time progress bar during video generation
- **Example Gallery**: Showcase of example generated videos
- **Features Section**: Highlights of platform capabilities
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - State management

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd sora2
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
sora2/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main page with all sections
│   ├── globals.css     # Global styles
│   └── favicon.ico     # Favicon
├── public/             # Static assets
├── package.json        # Dependencies and scripts
└── tsconfig.json       # TypeScript configuration
```

## Key Sections

### Hero Section
- Eye-catching headline with gradient text
- Call-to-action buttons
- Responsive design

### Video Generation Interface
- Text prompt textarea
- Parameter controls (duration, aspect ratio, style)
- Generate button with loading states
- Progress bar with percentage

### Example Gallery
- Grid layout of example videos
- Gradient thumbnails
- Hover effects

### Features Section
- 6 key features in a responsive grid
- Clean card design with hover effects

## Customization

### Colors
The website uses a purple/pink gradient theme. To customize colors, edit the gradient classes in `app/page.tsx`:
- `from-purple-500 to-pink-500` - Primary gradient
- `from-slate-900 via-purple-900 to-slate-900` - Background gradient

### Content
- Update example videos in the `exampleVideos` array
- Modify features in the `features` array
- Change metadata in `app/layout.tsx`

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## License

This project is open source and available under the MIT License.

## Notes

This is a frontend demonstration of an AI video generation interface. The video generation functionality is simulated with a progress bar. To implement actual video generation, you would need to integrate with an AI video generation API or service.
