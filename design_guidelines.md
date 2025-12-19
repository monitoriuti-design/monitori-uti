# MONITORI UTI - Design Guidelines

## Design Approach
**System-Based with SaaS Dashboard Patterns**
- Primary inspiration: Linear (clean data presentation) + Vercel Dashboard (dark theme mastery) + healthcare SaaS patterns
- Focus: Medical-grade clarity, efficient workflows, data density without clutter
- Rationale: ICU monitoring requires instant comprehension, minimal cognitive load, and professional trust

## Core Design Elements

### Typography
- **Primary Font**: Inter (already specified)
- **Headings**: 
  - H1: 32px (font-semibold) - Dashboard titles
  - H2: 24px (font-semibold) - Section headers
  - H3: 18px (font-medium) - Card titles
- **Body**: 14px (font-normal) - Primary content
- **Small**: 12px (font-normal) - Labels, metadata
- **Data Display**: 16px (font-mono) - Numerical values, vital signs

### Layout System
**Spacing Units (Tailwind)**: Use 2, 4, 6, 8, 12, 16, 24
- Component padding: p-4 to p-6
- Section spacing: mb-8, gap-6
- Container margins: mx-4 (mobile), mx-8 (desktop)
- Card spacing: p-6
- Form field gaps: gap-4

**Grid Structure**:
- Dashboard: 12-column grid with 24px gutters
- Sidebar: Fixed 256px width (collapsed: 64px)
- Main content: max-w-7xl with responsive padding
- Card layouts: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

### Component Library

**Navigation**:
- Fixed left sidebar with collapse functionality
- Top bar: 64px height with patient context, notifications, user menu
- Breadcrumbs below top bar for deep navigation
- Active state: Primary green (#00E599) accent on left border

**Cards & Containers**:
- Background: rgba(255,255,255,0.05) with border border-white/10
- Border radius: rounded-lg (8px as specified)
- Hover: subtle border-white/20 transition
- Shadow: none (flat design for medical clarity)

**Data Display**:
- Tables: Zebra striping with row hover states, sticky headers
- Metrics cards: Large numerical display (32px) with trend indicators
- Status badges: rounded-full with appropriate color coding (success: green, warning: amber, critical: red)
- Charts: Use recharts library with muted color palette respecting primary green

**Forms**:
- Input fields: h-10, px-3, rounded-md, bg-white/5, border border-white/10
- Focus state: ring-2 ring-primary outline-none
- Labels: mb-2, text-sm, font-medium
- Validation: Inline error messages in red-400, success in green-400
- Medical forms: Multi-step with progress indicator at top

**Buttons**:
- Primary: bg-[#00E599] text-black px-4 py-2 rounded-md font-medium
- Secondary: border border-white/20 text-white px-4 py-2 rounded-md
- Danger: bg-red-600 text-white (for critical actions)
- Icon buttons: 40x40px, rounded-md, flex items-center justify-center

**Patient Evolution Interface**:
- Split view: Patient data (left 40%) | AI-generated evolution (right 60%)
- Real-time preview of generated content
- Edit mode with side-by-side comparison
- Version history timeline in collapsed right panel

**Dashboard Widgets**:
- Patient census overview (grid of stat cards)
- Active alerts panel (scrollable list)
- Recent evolutions (table format)
- Quick actions toolbar (floating or top-right)

### Animations
**Minimal & Purposeful**:
- Page transitions: None (instant navigation for medical urgency)
- Loading states: Simple spinner or skeleton screens
- Notifications: Slide-in from top-right (duration-300)
- Sidebar collapse: transition-all duration-200

## Images
**No hero images** - This is a dashboard application focused on data and functionality.

**Icon System**:
- Use Heroicons (outline style for navigation, solid for status indicators)
- Medical icons: 24x24px for vitals, 20x20px for inline indicators
- Status icons with color coding (green/amber/red)

**Patient Photos**: 
- Circular avatars: 32px (lists), 48px (headers), 64px (detail views)
- Fallback: Initials on colored background

## Critical UX Patterns
- **One-click access**: Most common actions (new evolution, view patient) accessible in ≤2 clicks
- **Persistent context**: Patient info always visible in top bar when in patient context
- **Keyboard shortcuts**: Cmd+K for search, Cmd+N for new evolution
- **Confirmation modals**: Required for destructive actions with clear warning states
- **Auto-save**: Draft evolutions saved every 30 seconds with visual indicator
- **Offline indicator**: Prominent banner when connection lost

## Accessibility
- WCAG 2.1 AA compliance (critical for medical software)
- Keyboard navigation for all interactive elements
- High contrast for vital signs and alerts
- Screen reader support for all data tables
- Focus indicators: 2px solid primary color