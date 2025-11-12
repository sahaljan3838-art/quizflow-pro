# Overview

QuizMaster is a professional quiz application designed for certification exam preparation across multiple categories including ACCA (Chartered Accountancy), CA (Chartered Accountant), ISSB (Inter Services Selection Board), and MDCAT (Medical & Dental College Admission Test). The application provides a structured quiz experience with 50 questions per test, tracking user progress and results. Built as a full-stack web application, it uses a modern React frontend with Express backend architecture, following Material Design principles adapted for educational content.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Wouter for client-side routing instead of React Router (lightweight alternative)
- TanStack Query v5 for server state management and data fetching

**UI Component Strategy**
- Shadcn/ui component library (New York style variant) with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Typography system using Inter (body/questions) and Outfit (headings) from Google Fonts
- Material Design-inspired approach with clear visual hierarchy for content-rich quiz interfaces

**State Management Pattern**
- Local component state for quiz progression and UI interactions
- TanStack Query for API data caching and synchronization
- Session/localStorage for quiz progress persistence (QuizProgress interface)

**Design System**
- Custom Tailwind configuration with HSL-based color system supporting light/dark modes
- Consistent spacing scale (4, 6, 8, 12, 16px units)
- Responsive grid layouts: 2x2 category grid on desktop, single column on mobile
- Card-based UI with aspect ratios and hover effects for category selection

## Backend Architecture

**Server Framework**
- Express.js with TypeScript for REST API endpoints
- Custom middleware for request logging and JSON body parsing
- Vite integration in development mode for seamless frontend-backend coordination

**Data Storage Strategy**
- Currently using in-memory storage (MemStorage class) implementing IStorage interface
- Drizzle ORM configured for PostgreSQL migration (schema defined, database not yet connected)
- Storage interface abstracts CRUD operations for future database integration
- User schema defined but quiz data currently loaded from static JSON files

**API Architecture**
- RESTful endpoints with `/api` prefix convention
- Modular route registration pattern (registerRoutes function)
- Type-safe request/response handling using shared TypeScript interfaces

**Data Models**
- **Question**: Individual quiz question with multiple choice options (A, B, C, D) and correct answer
- **Category**: Top-level organization (ACCA, CA, ISSB, MDCAT) containing subcategories
- **Subcategory**: Specific exam papers with metadata (question count, duration)
- **QuizProgress**: Tracks current question index, user answers, time remaining, start time
- **QuizResult**: Stores completed quiz scores, time taken, answers, and metadata

## Content Management

**Question Bank Structure**
- Static JSON files in `client/public/data/` directory per subject/exam
- Categories: academic.json, biology.json, chemistry.json, english.json
- Professional exams: caf1.json, caf2.json, caf3.json, fa1.json, fa2.json
- Each file contains 50 questions with structured format (id, question, options, correctAnswer)

**Quiz Flow Design**
1. Home page displays category grid (2x2 layout with icons/illustrations)
2. Category page shows subcategory cards with exam metadata
3. Quiz page presents questions sequentially with timer and progress tracking
4. Result page displays score, time taken, and answer review
5. Results history page shows past quiz attempts

# External Dependencies

## UI Component Libraries
- **@radix-ui/react-***: Comprehensive set of unstyled, accessible UI primitives (accordion, dialog, dropdown, select, tabs, toast, tooltip, etc.)
- **shadcn/ui**: Pre-built component patterns using Radix primitives
- **cmdk**: Command menu component for potential search/navigation features
- **embla-carousel-react**: Carousel functionality for potential image galleries
- **class-variance-authority**: Type-safe component variants
- **clsx**: Utility for conditional CSS class merging

## Form Management
- **react-hook-form**: Form state management with validation
- **@hookform/resolvers**: Validation schema integration
- **zod**: Schema validation library (with drizzle-zod for ORM integration)

## Data Fetching & State
- **@tanstack/react-query**: Server state management, caching, and synchronization

## Database & ORM (Configured but not connected)
- **drizzle-orm**: TypeScript ORM for type-safe database queries
- **@neondatabase/serverless**: PostgreSQL driver for serverless environments
- **drizzle-kit**: CLI tool for schema migrations
- **connect-pg-simple**: PostgreSQL session store for Express (future session management)

## Styling & Build Tools
- **Tailwind CSS**: Utility-first CSS framework with PostCSS
- **Autoprefixer**: CSS vendor prefix automation
- **Vite**: Build tool with dev server and optimized production builds
- **esbuild**: Fast JavaScript bundler for server-side code

## Development Tools (Replit-specific)
- **@replit/vite-plugin-runtime-error-modal**: Error overlay in development
- **@replit/vite-plugin-cartographer**: Code mapping for Replit environment
- **@replit/vite-plugin-dev-banner**: Development mode indicator

## Utilities
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **@jridgewell/trace-mapping**: Source map utilities

## Deployment Configuration
- Database URL expected via `DATABASE_URL` environment variable (PostgreSQL)
- Drizzle migrations output to `./migrations` directory
- Production build outputs to `dist/` directory with separate client assets in `dist/public`