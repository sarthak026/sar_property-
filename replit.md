# Real Estate Investment Dashboard

## Overview

This is a full-stack real estate investment dashboard application that provides comprehensive property analysis, market insights, and AI-powered investment recommendations. The platform helps investors analyze rental properties by calculating key metrics like NOI, cap rates, cash-on-cash returns, and provides AI-driven scoring to identify the best investment opportunities.

The application features a modern web interface for property management, insurance tracking, income monitoring, and an AI chat assistant for investment guidance.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and developer experience
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **UI Framework**: Radix UI components with shadcn/ui for consistent, accessible design
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for consistent typing across the stack
- **Development**: Hot reloading with Vite integration in development mode
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage class)
- **Session Management**: Express sessions with PostgreSQL session store support

### Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless driver for cloud deployment
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Schema**: Shared schema definitions between client and server using Drizzle Zod
- **Connection Pooling**: Neon serverless connection pooling for efficient database access

### AI Engine
- **Property Analysis**: Custom PropertyAIEngine class for calculating investment metrics
- **Scoring System**: AI-powered property scoring based on multiple factors including location, financials, and market data
- **Calculations**: Automated NOI, cap rate, cash-on-cash return, and cash flow calculations
- **Risk Assessment**: Crime index, job growth, and market trend analysis

### Authentication and Authorization
- **Session-based**: Traditional session-based authentication using express-session
- **Storage**: Sessions stored in PostgreSQL using connect-pg-simple
- **User Model**: Simple user schema with username/password authentication

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL database hosting
- **Connection**: WebSocket-based connections with fallback support

### UI Component Libraries
- **Radix UI**: Comprehensive set of accessible, customizable React components
- **Recharts**: Data visualization library for investment charts and analytics
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **Replit Integration**: Development environment integration with cartographer plugin
- **TypeScript**: Full-stack type safety with shared type definitions
- **ESBuild**: Fast bundling for production builds

### Styling and Design
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **PostCSS**: CSS processing with autoprefixer
- **CSS Variables**: Dynamic theming with HSL color system

### Form and Data Handling
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation shared between client and server
- **Date-fns**: Date manipulation and formatting utilities

The application follows a monorepo structure with shared schemas and utilities, enabling rapid development while maintaining type safety across the entire stack. The architecture supports both development and production environments with proper error handling, logging, and performance optimizations.