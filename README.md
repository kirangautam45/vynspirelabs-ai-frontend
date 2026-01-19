# Blog App

A modern, full-featured blog application built with Next.js 16, React 19, and TypeScript. Features user authentication, rich text editing, and a clean responsive UI.

## Features

- **Authentication** - User registration and login with client-side auth guards
- **Rich Text Editor** - TipTap-powered editor with formatting support and link embedding
- **Post Management** - Create, edit, view, and delete blog posts
- **Search & Filter** - Search posts by title/content and filter by author
- **Infinite Scroll** - Lazy loading of posts for better performance
- **Dark/Light Mode** - Theme switching support
- **Responsive Design** - Mobile-first UI with Tailwind CSS
- **SEO Optimized** - Metadata for all pages with dynamic generation for posts
- **Error Handling** - Error boundaries and 404 pages for better UX
- **Loading States** - Skeleton loaders and suspense boundaries

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **UI**: React 19, Tailwind CSS 4
- **State Management**: Zustand
- **Forms**: React Hook Form + Yup validation
- **Rich Text**: TipTap Editor
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone https://github.com/kirangautam45/vynspirelabs-ai-frontend.git
cd vynspirelabs-ai-frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | API base URL | `https://jsonplaceholder.typicode.com` |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth pages (login, register)
│   ├── (protected)/       # Protected pages (dashboard, posts)
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── not-found.tsx      # 404 page
├── components/
│   ├── editor/            # Rich text editor components
│   ├── forms/             # Form components (login, register, post)
│   ├── layout/            # Header, Footer
│   ├── posts/             # Post-related components
│   └── ui/                # Reusable UI components
├── hooks/                 # Custom React hooks
├── lib/
│   ├── api/               # API client and endpoints
│   ├── validations/       # Yup schemas
│   └── utils.ts           # Utility functions
├── providers/             # React context providers
├── store/                 # Zustand stores
└── types/                 # TypeScript type definitions
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## API

The app uses [JSONPlaceholder](https://jsonplaceholder.typicode.com) as a mock API for posts. User authentication is handled client-side with localStorage.

## License

MIT
