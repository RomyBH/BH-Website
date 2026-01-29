# Biography Health

## Overview

Biography Health is a direct-to-consumer whole genome sequencing company website. The application is a premium, conversion-focused marketing site built with React and Express, featuring a modern design that follows specific brand guidelines. The site showcases whole genome sequencing services with AI-powered insights, targeting health-conscious consumers who want to understand their genetic risks.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS v4 with custom brand theme variables defined in `client/src/index.css`
- **UI Components**: shadcn/ui component library (New York style) with Radix UI primitives
- **Animations**: Framer Motion for scroll-based fade-in animations
- **State Management**: TanStack React Query for server state
- **Typography**: Montserrat font (Google Fonts) as per brand guidelines

### Brand Color System
The application uses a specific color palette defined in CSS custom properties:
- Primary Purple: #5143AD
- Teal: #5ECAAD  
- Blue: #389CF6
- Navy: #172732
- Secondary colors for accents: Coral, Yellow, Deep Teal, Light Gray

### Backend Architecture
- **Framework**: Express.js 5 with TypeScript
- **Server**: HTTP server with middleware for JSON parsing and request logging
- **Development**: Vite dev server with HMR integration for seamless development
- **Production**: Static file serving from built assets

### Data Storage
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Location**: `shared/schema.ts` contains database table definitions
- **Current Storage**: In-memory storage implementation (`MemStorage` class) with interface for future database migration
- **Schema Validation**: Zod schemas generated from Drizzle tables using drizzle-zod

### Build System
- **Client Build**: Vite with React plugin, outputs to `dist/public`
- **Server Build**: esbuild for bundling server code to `dist/index.cjs`
- **Custom Plugins**: Meta images plugin for OpenGraph tags, Replit-specific development plugins

### Project Structure
```
client/           # React frontend
  src/
    components/ui/  # shadcn/ui components
    pages/          # Page components (home, not-found)
    hooks/          # Custom React hooks
    lib/            # Utilities and query client
server/           # Express backend
  routes.ts       # API route definitions
  storage.ts      # Data storage interface and implementation
  static.ts       # Static file serving
shared/           # Shared code between client and server
  schema.ts       # Database schema definitions
attached_assets/  # Brand assets and design requirements
```

## External Dependencies

### Database
- **PostgreSQL**: Primary database (configured via DATABASE_URL environment variable)
- **Drizzle Kit**: Database migrations and schema push (`npm run db:push`)

### UI Framework
- **Radix UI**: Headless component primitives for accessibility
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel functionality
- **cmdk**: Command palette component

### Development Tools
- **Vite**: Development server and build tool
- **TSX**: TypeScript execution for development
- **Replit Plugins**: Development banner, cartographer, runtime error overlay

### Session Management
- **connect-pg-simple**: PostgreSQL session store (available but not yet implemented)
- **express-session**: Session middleware (available but not yet implemented)