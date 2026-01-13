# My Project Access Hub

A centralized frontend application that provides recruiters and hiring managers with easy access to portfolio projects, offering direct links to both live demos and GitHub repositories.

## Features

- **Dynamic Routing**: Each project has a unique URL using project slugs
- **Centralized Metadata**: All project information managed in one place
- **Responsive Design**: Mobile-friendly interface using Tailwind CSS
- **Fast Performance**: Built with Next.js for optimal loading times
- **Clean UI**: Professional interface with clear CTAs for Live Demo and Source Code

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
project-access-hub/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles
│   │   ├── not-found.tsx       # 404 page
│   │   └── project/
│   │       └── [slug]/
│   │           └── page.tsx    # Dynamic project pages
│   ├── components/
│   │   └── ProjectCard.tsx     # Project card component
│   ├── data/
│   │   └── projects.ts         # Project metadata
│   └── types/
│       └── project.ts          # TypeScript types
├── public/                     # Static assets
└── package.json
```

## Adding New Projects

To add a new project, edit `src/data/projects.ts` and add a new entry to the `projects` array:

```typescript
{
  slug: 'project-slug',
  title: 'Project Title',
  description: 'Detailed description...',
  shortDescription: 'Brief description',
  technologies: ['Tech1', 'Tech2'],
  liveUrl: 'https://live-demo-url.com',
  githubUrl: 'https://github.com/username/repo',
  category: 'Category Name'
}
```

## Deployment on Vercel

1. Push your code to GitHub
2. Import the repository in Vercel
3. Vercel will auto-detect Next.js and configure build settings
4. Deploy!

Your project will be available at: `https://your-project.vercel.app`

Each project page will have a unique URL like:
- `https://your-project.vercel.app/project/feddebugllm`
- `https://your-project.vercel.app/project/employee-attendance-system`

## Customization

### Update Project URLs

Before deploying, update the `liveUrl` and `githubUrl` fields in `src/data/projects.ts` with your actual project URLs.

### Styling

Modify `tailwind.config.ts` to customize colors, fonts, and other design tokens.

### Metadata

Update SEO metadata in `src/app/layout.tsx` and individual page components.

## License

MIT

## Contact

Built for recruiters and hiring managers to easily explore my portfolio projects.