# FinAI AI Agent Instructions

## Project Overview
FinAI is an open-source, AI-native finance platform built with Next.js, TypeScript, and tRPC. The platform helps startups automate financial operations through AI-powered features like invoice processing, spend management, and financial analytics.

## Key Architecture Patterns

### Next.js App Router Structure
- Main app routes in `/app/(pages)/*` - public pages
- Protected dashboard routes in `/app/dashboard/*`
- API routes in `/app/api/*` using tRPC and REST endpoints
- Shared components in `/components/*`

### Data Flow
1. Client components use tRPC client (`app/_trpc/client.ts`)
2. tRPC routes in `app/api/trpc/[trpc]` handle data operations
3. Prisma ORM manages PostgreSQL database interactions
4. AI agents (invoice processing, categorization) interface through `/app/api/agents/*`

### Authentication & Authorization
- NextAuth.js handles auth flows (`app/api/auth/[...nextauth]`)
- Protected routes use `utils/requireAuth.ts` middleware
- Company/user relationships managed through Prisma schema

## Development Workflow

### Environment Setup
```bash
# Install dependencies
pnpm install

# Setup database
pnpm prisma generate
pnpm prisma db push

# Start development server
pnpm dev
```

### Key Files to Understand
- `prisma/schema.prisma` - Database schema and relationships
- `app/api/trpc/[trpc]/route.ts` - API router configuration
- `components/providers.tsx` - Global providers and context
- `lib/utils.ts` - Shared utilities and helpers

### Project Conventions

#### Component Organization
- Reusable UI components in `components/ui/*`
- Feature components in respective feature directories
- Page-specific components co-located with routes

#### State Management
- React Context for global state (`components/chat/chatContext.tsx`)
- tRPC for server state
- Local state with React hooks

#### Error Handling
- API errors use typed tRPC responses
- Client-side validation with Zod schemas (`utils/zodSchema.ts`)
- Custom error components in `components/chatbot/ErrorCard.tsx`

## Integration Points
- Stripe for payments
- PostgreSQL for data persistence
- External AI services through agent system
- Authentication providers via NextAuth
- Uploadthing for file handling

## Common Gotchas
- Always regenerate Prisma client after schema changes
- Use `utils/formatCurrency.ts` for consistent currency formatting
- Protected routes require explicit auth checks
- File uploads must go through Uploadthing client