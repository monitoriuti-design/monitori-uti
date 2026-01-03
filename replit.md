# MONITORI UTI

## Overview

MONITORI UTI is a SaaS platform designed to automate medical evolutions (progress notes) in Brazilian ICU units using Artificial Intelligence. The application is built with Next.js 14 and follows a dark-themed healthcare dashboard pattern, prioritizing medical-grade clarity and efficient clinical workflows.

The platform enables healthcare professionals to:
- Manage ICU patient records
- Generate AI-powered medical evolution notes using Claude AI
- Track vital signs, medications, and procedures
- Maintain clinical documentation with minimal cognitive load

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: Next.js 14 with App Router (not using React Server Components based on components.json `rsc: false`)
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack React Query for server state
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers
- **Theme**: Dark mode default with next-themes provider

### Design System
- Primary color: Green (#00E599) - medical/healthcare theme
- Typography: Inter font family
- Component patterns inspired by Linear and Vercel Dashboard
- Custom elevation utilities (hover-elevate, active-elevate-2)
- 8px border radius standard for cards

### Backend Architecture
- **API Routes**: Next.js App Router API routes in `/app/api/`
- **Database ORM**: Prisma Client for database operations
- **Server Entry**: Custom server in `/server/index.ts` spawning Next.js dev server

### API Structure
| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/patients` | GET, POST | List patients (with documents/evolutions) and create patients |
| `/api/patients/[id]` | GET, PATCH | Get patient with all documents/parsed data, update patient |
| `/api/users` | GET, POST | User management |
| `/api/upload` | POST | Upload document files (PDF/Word) |
| `/api/parse` | POST | Parse uploaded document with Claude AI, auto-creates patient from evolution |
| `/api/evolution` | POST | Generate AI medical evolutions |
| `/api/shifts` | POST | Start a new shift session |

### MVP Flow
1. User logs in → Dashboard shows with Welcome Modal
2. Modal offers 3 options: PDF upload, Word upload, Manual entry
3. User selects PDF upload → Redirects to /plantao/evolucoes?tipo=pdf
4. User uploads evolution PDF → Claude AI extracts structured data
5. Patient is auto-created from extracted identification (name, bed)
6. User clicks "Ver Paciente" or "Continuar" → Patient evolution page
7. Patient evolution page shows: Resumo, Sistemas, Laboratorio, Medicacoes tabs
8. Dashboard shows real patients from database with clickable cards

### Path Aliases
- `@/*` - Root directory
- `@/components/*` - Components directory
- `@/lib/*` - Library utilities
- `@/hooks/*` - Custom React hooks

## External Dependencies

### AI Integration
- **Anthropic Claude API**: Used for generating medical evolution notes
- Model: claude-sonnet-4-5 (Replit AI Integrations format)
- Environment variables: `AI_INTEGRATIONS_ANTHROPIC_API_KEY`, `AI_INTEGRATIONS_ANTHROPIC_BASE_URL`
- Knowledge Base: `lib/ai/knowledge/evolucoes-uti.json` - Brazilian ICU evolution patterns

### Gamification System
- Points System: `lib/gamification/points-system.ts`
- Levels: NOVATO, APRENDIZ, COMPETENTE, EXPERT, MASTER, LENDARIO
- Goal Categories: Documentation, Clinical, Bundles
- Badges: 12 badges with COMMON, RARE, EPIC, LEGENDARY rarity
- User Tiers: STUDENT (free), RESIDENT (50% off), PROFESSIONAL (full price)

### Database
- **Prisma ORM**: Database abstraction layer
- **Drizzle ORM**: Also present in dependencies (potential migration or dual use)
- **PostgreSQL**: Session storage via connect-pg-simple
- Database schema managed through Prisma Client

### Key NPM Packages
- `@tanstack/react-query` - Data fetching and caching
- `date-fns` - Date manipulation
- `lucide-react` - Icon library
- `vaul` - Drawer component
- `embla-carousel-react` - Carousel functionality
- `recharts` - Charting library
- `cmdk` - Command palette