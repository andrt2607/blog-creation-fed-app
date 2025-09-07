# Blog Creation App

A modern, feature-rich blog creation and management application built with Next.js 15 and TypeScript. This app provides a multi-step blog creation wizard and a clean interface for viewing and managing blog posts.

## ✨ Features

### 🖋️ Multi-Step Blog Creation Wizard
- **Step 1**: Blog metadata (title, author)
- **Step 2**: Summary and category selection
- **Step 3**: Content creation with rich text area
- **Step 4**: Review and submit with data validation

### 📚 Blog Management
- **Blog List**: Grid-based layout showing all blog posts with previews
- **Blog Details**: Full post view with formatted content
- **Local Storage**: Persistent data storage in browser
- **Categories**: Organized content with predefined categories (Tech, Lifestyle, Business)

### 🎨 User Experience
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Progress Tracking**: Visual step indicator in creation wizard
- **Form Validation**: Real-time validation with Zod schema
- **Error Handling**: Comprehensive error pages (404, 500, global errors)
- **Clean Navigation**: Intuitive routing between pages

## 🛠️ Tech Stack

### Core Framework
- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety and developer experience
- **Turbopack** - Fast development builds

### Styling & UI
- **Tailwind CSS 4** - Utility-first CSS framework
- **Poppins** - Google Fonts integration
- **Custom Components** - Reusable UI component library

### Development Tools
- **ESLint** - Code linting and formatting
- **Zod** - Runtime type validation and schema validation
- **UUID** - Unique identifier generation

### Data Management
- **Local Storage** - Browser-based data persistence
- **Custom Storage Utils** - Abstracted storage operations

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Available Scripts

```bash
# Development server with Turbopack
npm run dev

# Production build with Turbopack
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── error.tsx          # Global error boundary
│   ├── not-found.tsx      # 404 page
│   ├── global-error.tsx   # Critical error handler
│   ├── blog/              # Blog detail pages
│   └── create/            # Blog creation wizard
├── components/            # Reusable React components
│   ├── ui/               # Base UI components
│   ├── BlogList.tsx      # Blog listing component
│   └── BlogWizard.tsx    # Multi-step form component
├── types/                # TypeScript type definitions
├── utils/                # Utility functions
│   ├── storage.ts        # Local storage operations
│   └── id.ts            # UUID generation
└── globals.css           # Global styles
```

## 🎯 Key Components

### BlogWizard
Multi-step form component with:
- Form state management across steps
- Real-time validation with Zod
- Progress tracking and navigation
- Data persistence on submission

### BlogList
Display component featuring:
- Responsive grid layout
- Blog post cards with metadata
- Category badges and date formatting
- Navigation to detailed views

### Storage Utilities
Local storage abstraction with:
- CRUD operations for blog posts
- Error handling and validation
- Browser compatibility checks

## 📱 Pages

- **/** - Home page with blog list and navigation
- **/create** - Multi-step blog creation wizard
- **/blog/[id]** - Individual blog post details
- **/404** - Custom not found page
- **/500** - Error boundary page

## 🔧 Configuration

### Path Aliases
- `@/*` maps to `./src/*` (configured in tsconfig.json)

### TypeScript
- Strict mode enabled
- Custom type definitions for blog data structures
- Zod integration for runtime validation

### Tailwind CSS
- Version 4 with modern features
- Custom color palette
- Responsive design utilities

## 📚 Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [React Documentation](https://react.dev) - learn React concepts
- [TypeScript Handbook](https://www.typescriptlang.org/docs/) - TypeScript guide
- [Tailwind CSS](https://tailwindcss.com/docs) - utility-first CSS framework
- [Zod Documentation](https://zod.dev) - TypeScript-first schema validation
