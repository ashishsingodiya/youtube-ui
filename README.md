# FreeAPI YouTube UI

A YouTube-inspired UI built with React and Vite. This project focuses on layout, navigation, and reusable components for a video browsing experience.

## Live Demo

[projects.ashish.pro/youtube](https://projects.ashish.pro/youtube)

## Features

- Responsive app shell (header, sidebar, main content)
- Video grid and card components
- Category bar for quick filtering
- Clean component structure for easy reuse

## Tech Stack

- React
- Vite
- Tailwind CSS
- date-fns
- lucide-react

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)

### Install

```bash
npm install
```

### Run in Development

```bash
npm dev
```

### Build

```bash
npm build
```

### Preview Production Build

```bash
npm preview
```

## Project Structure

```text
src/
	api/
	assets/
		fonts/
	components/
		layout/
			CategoryBar.jsx
			Header.jsx
			MainLayout.jsx
			Sidebar.jsx
		video/
			VideoCard.jsx
			VideoGrid.jsx
	App.jsx
	main.jsx
```

## Scripts

- `dev` - start the dev server
- `build` - build for production
- `preview` - preview the production build
- `lint` - run ESLint
