# Portfolio Project

A portfolio website showcasing multiple small web-based projects and tools built with Next.js, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Package Manager**: npm

## Project Structure

```
portfolio/
├── src/
│   ├── app/                 # Next.js App Router pages
│   ├── components/
│   │   └── ui/             # Reusable UI components
│   ├── projects/           # Individual project folders
│   │   ├── calculator/     # Example: Calculator project
│   │   ├── todo-app/       # Example: Todo application
│   │   └── ...
│   └── types/              # TypeScript type definitions
├── public/                 # Static assets
└── ...
```

## Development

### Getting Started
```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run start   # Start production server
npm run lint    # Run ESLint
```

### Adding New Projects

1. Create a new folder in `src/projects/[project-name]/`
2. Add your project components and logic
3. Export a main component from the project folder
4. Add project metadata for the homepage gallery

## Commands

- **Dev server**: `npm run dev`
- **Build**: `npm run build`
- **Lint**: `npm run lint`
- **Type check**: `npx tsc --noEmit`

## Architecture

Each mini-project is self-contained within its own folder under `src/projects/`. The main portfolio acts as a gallery and router to individual projects.

- Homepage (`/`) displays a gallery of all projects
- Each project is accessible at `/projects/[project-name]`
- Shared components and utilities are in `src/components/`
- TypeScript types are defined in `src/types/`