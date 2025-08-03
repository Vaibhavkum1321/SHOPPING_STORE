# Overview

ShopCart is a modern e-commerce shopping cart application built with a React frontend and Express.js backend. The application provides a complete shopping experience with user authentication, product browsing, cart management, and order processing. It features a clean, responsive design using shadcn/ui components and Tailwind CSS, with JWT-based authentication and PostgreSQL database integration.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built with React 18 using Vite as the build tool and development server. The application follows a component-based architecture with:

- **UI Framework**: shadcn/ui components built on Radix UI primitives for accessibility and consistency
- **Styling**: Tailwind CSS with a custom design system using CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management with built-in caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation resolvers
- **Type Safety**: Full TypeScript implementation with shared types between frontend and backend

The frontend structure separates concerns with dedicated directories for components, pages, hooks, and utilities. The application uses a custom authentication hook that manages user state and provides login/logout functionality.

## Backend Architecture
The server-side uses Express.js with TypeScript in a RESTful API design:

- **Database ORM**: Drizzle ORM for type-safe database operations with PostgreSQL
- **Authentication**: JWT tokens with bcrypt password hashing for secure user authentication
- **Database Provider**: Neon serverless PostgreSQL with connection pooling
- **Validation**: Zod schemas shared between frontend and backend for consistent data validation
- **API Design**: RESTful endpoints organized by feature (auth, items, cart, orders)

The backend implements a storage abstraction layer that separates business logic from database operations, making the codebase more maintainable and testable.

## Data Storage
The application uses PostgreSQL as the primary database with the following schema design:

- **Users**: Stores user credentials and profile information with UUID primary keys
- **Items**: Product catalog with pricing, descriptions, and ratings
- **Carts**: User shopping cart items with quantity tracking
- **Orders**: Completed purchase records with order items for historical tracking
- **Relations**: Proper foreign key constraints ensuring data integrity

The database schema supports cascade deletes and maintains referential integrity across all related tables.

## Authentication & Authorization
Security is implemented through:

- **JWT Tokens**: Stateless authentication with 24-hour expiration
- **Password Security**: Bcrypt hashing with configurable salt rounds
- **Route Protection**: Middleware-based authentication for protected endpoints
- **Client-Side Auth**: Automatic token management with localStorage persistence
- **Error Handling**: Proper 401/403 responses with automatic logout on token expiration

## Build & Development
The application uses a modern development workflow:

- **Monorepo Structure**: Shared types and schemas between client and server
- **Development Server**: Vite with HMR for fast development cycles
- **Build Process**: Separate builds for client (Vite) and server (esbuild)
- **Database Migrations**: Drizzle Kit for schema management and migrations
- **TypeScript**: Strict type checking across the entire codebase

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL provider for production database hosting
- **Drizzle ORM**: Type-safe database toolkit with migration support

## Authentication & Security
- **jsonwebtoken**: JWT token generation and verification
- **bcrypt**: Password hashing and comparison utilities

## UI & Styling
- **Radix UI**: Headless component primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Consistent icon library
- **shadcn/ui**: Pre-built component library built on Radix UI

## Development Tools
- **Vite**: Fast build tool and development server
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema definition
- **Wouter**: Lightweight routing library for React

## Runtime Dependencies
- **Express.js**: Web server framework
- **React 18**: Frontend UI library
- **TypeScript**: Static type checking
- **Node.js**: Server runtime environment