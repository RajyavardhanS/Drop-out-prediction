# Overview

EduSync is a comprehensive student analytics and counseling platform designed to help educational institutions identify at-risk students and provide timely interventions. The application combines predictive analytics for dropout risk assessment with mental health monitoring and counseling session management. Faculty can monitor student performance, identify concerning patterns, and schedule interventions, while students can access their academic progress and participate in mental health check-ins.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **Charts**: Recharts library for data visualization (dropout trends, risk distribution, academic progress)
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **Development Setup**: Hot module replacement with Vite in development mode
- **API Design**: RESTful endpoints with `/api` prefix
- **Error Handling**: Centralized error middleware with structured error responses
- **Request Logging**: Custom middleware for API request/response logging

## Data Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL with Neon Database serverless driver
- **Schema Management**: Centralized schema definitions in shared directory using Zod
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development
- **Migrations**: Drizzle Kit for database schema migrations

## Key Data Models
- **User**: Base user entity with role-based access (student/faculty)
- **Student**: Extended profile with risk analytics, attendance, grades, and GPA
- **CounsellingSession**: Appointment system with priority levels and session types
- **MentalHealthResponse**: Questionnaire responses for wellbeing monitoring

## Authentication & Authorization
- **Session Management**: Express sessions with PostgreSQL store (connect-pg-simple)
- **Role-Based Access**: Differentiated interfaces and permissions for students vs faculty
- **Route Protection**: Role-based route access control

## Development Environment
- **Build System**: Vite with TypeScript compilation and React plugin
- **Development Server**: Express with Vite middleware for HMR
- **Production Build**: esbuild for server bundling, Vite for client assets
- **Type Safety**: Strict TypeScript configuration across all layers

## User Interface Design
- **Design System**: Consistent component library with variants and themes
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Accessibility**: ARIA-compliant components via Radix UI primitives
- **Color Scheme**: Neutral base with customizable CSS properties for theming
- **Dashboard Layout**: Sidebar navigation with role-specific content areas

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting
- **Connection**: Environment-based DATABASE_URL configuration

## UI Component Libraries
- **Radix UI**: Headless UI primitives for accessibility and behavior
- **Lucide React**: Icon library for consistent iconography
- **Recharts**: Chart library for analytics visualization
- **React Hook Form**: Form state management and validation

## Development Tools
- **Replit Integration**: Development banner and cartographer plugins for Replit environment
- **Vite Plugins**: Runtime error overlay and development tooling

## Session Storage
- **connect-pg-simple**: PostgreSQL-backed session store for Express sessions

## Validation & Type Safety
- **Zod**: Runtime schema validation and TypeScript type generation
- **drizzle-zod**: Integration between Drizzle ORM and Zod schemas

## Chart Visualization
- **Recharts**: React-based charting library for:
  - Dropout risk trend analysis over time
  - Risk distribution pie charts
  - Student academic progress visualization