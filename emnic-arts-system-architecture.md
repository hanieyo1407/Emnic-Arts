# Emnic Arts — Full-Stack System Architecture
### Visual Design Studio · Blantyre, Malawi

> **Document Version:** 1.0.0  
> **Status:** Reference Architecture  
> **Stack:** Node.js · React · GSAP · Lenis · Framer Motion · Styled Components · PostgreSQL · Redis · AWS

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [Technology Stack](#2-technology-stack)
3. [Repository Structure](#3-repository-structure)
4. [Frontend Architecture](#4-frontend-architecture)
   - 4.1 [Page Structure & Routing](#41-page-structure--routing)
   - 4.2 [Animation System (GSAP + Lenis + Framer)](#42-animation-system-gsap--lenis--framer-motion)
   - 4.3 [Styled Components Design System](#43-styled-components-design-system)
   - 4.4 [Component Architecture](#44-component-architecture)
   - 4.5 [State Management](#45-state-management)
5. [Backend Architecture](#5-backend-architecture)
   - 5.1 [API Design (REST + GraphQL)](#51-api-design-rest--graphql)
   - 5.2 [Authentication & Authorization](#52-authentication--authorization)
   - 5.3 [File & Media Handling](#53-file--media-handling)
   - 5.4 [Email Service](#54-email-service)
6. [Database Architecture](#6-database-architecture)
   - 6.1 [PostgreSQL Schema](#61-postgresql-schema)
   - 6.2 [Redis Caching](#62-redis-caching)
7. [CMS — Portfolio & Content Management](#7-cms--portfolio--content-management)
8. [Infrastructure & Deployment](#8-infrastructure--deployment)
   - 8.1 [Cloud Infrastructure (AWS)](#81-cloud-infrastructure-aws)
   - 8.2 [CI/CD Pipeline](#82-cicd-pipeline)
   - 8.3 [Docker & Containerisation](#83-docker--containerisation)
9. [Security Architecture](#9-security-architecture)
10. [Performance & Optimisation](#10-performance--optimisation)
11. [Monitoring & Observability](#11-monitoring--observability)
12. [API Reference](#12-api-reference)
13. [Environment Variables](#13-environment-variables)
14. [Development Workflow](#14-development-workflow)
15. [Scalability Roadmap](#15-scalability-roadmap)

---

## 1. Architecture Overview

Emnic Arts uses a **decoupled, service-oriented architecture** with a React SPA frontend communicating with a Node.js/Express REST+GraphQL backend. The system is designed for high-performance content delivery, smooth animation rendering, and a first-class editorial web experience.

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          CLIENT LAYER                                    │
│                                                                         │
│   ┌──────────────────────────────────────────────────────────────┐      │
│   │  React SPA (Vite)                                            │      │
│   │  GSAP ScrollTrigger · Lenis Smooth Scroll · Framer Motion   │      │
│   │  Styled Components · React Query · Zustand                   │      │
│   └──────────────────────┬───────────────────────────────────────┘      │
└─────────────────────────-│───────────────────────────────────────────────┘
                           │ HTTPS / WSS
┌──────────────────────────▼───────────────────────────────────────────────┐
│                        API GATEWAY (Nginx)                               │
│         Rate Limiting · SSL Termination · Request Routing                │
└──────┬──────────────────────────────────┬─────────────────────────────────┘
       │                                  │
┌──────▼──────────────┐        ┌──────────▼──────────────┐
│   REST API          │        │   GraphQL API            │
│   Node/Express      │        │   Apollo Server          │
│   Port 4000         │        │   Port 4001              │
└──────┬──────────────┘        └──────────┬───────────────┘
       │                                  │
┌──────▼──────────────────────────────────▼───────────────┐
│                   SERVICE LAYER                          │
│  AuthService · PortfolioService · ContactService        │
│  MediaService · EmailService · AnalyticsService         │
└──────┬───────────────────────┬──────────────────────────┘
       │                       │
┌──────▼──────────┐   ┌────────▼───────────┐   ┌──────────────────┐
│  PostgreSQL     │   │  Redis Cache        │   │  AWS S3          │
│  Primary DB     │   │  Session / Queue    │   │  Media Storage   │
└─────────────────┘   └────────────────────┘   └──────────────────┘
```

### Architectural Principles

| Principle | Decision |
|-----------|----------|
| **Separation of Concerns** | Frontend, API, and data layers are fully decoupled |
| **API-First** | All data flows through versioned, documented APIs |
| **Performance-First** | Lazy loading, code splitting, CDN delivery, Redis caching |
| **Security-First** | JWT + refresh tokens, input validation, rate limiting at every layer |
| **Observability** | Structured logging, error tracking, uptime monitoring from day one |

---

## 2. Technology Stack

### Frontend

| Category | Technology | Version | Purpose |
|----------|------------|---------|---------|
| Framework | React | 18.x | UI component tree |
| Build Tool | Vite | 5.x | Fast dev server, optimised production builds |
| Language | TypeScript | 5.x | Type safety across the entire app |
| Routing | React Router | 6.x | Client-side routing with nested layouts |
| Animation | GSAP + ScrollTrigger | 3.x | Scroll-driven animations, text reveals, timelines |
| Smooth Scroll | Lenis | 1.x | Buttery smooth scroll, inertia, scroll direction detection |
| Page Transitions | Framer Motion | 11.x | Route transitions, gesture animations, layout animations |
| Styling | Styled Components | 6.x | CSS-in-JS, theming, dynamic styles |
| Server State | React Query (TanStack) | 5.x | API data fetching, caching, background sync |
| Client State | Zustand | 4.x | Lightweight global state (UI, theme, menu) |
| Forms | React Hook Form + Zod | latest | Contact form validation |
| Icons | Lucide React | latest | Consistent icon system |
| Fonts | Google Fonts API | — | Playfair Display, Barlow Condensed, Barlow |

### Backend

| Category | Technology | Version | Purpose |
|----------|------------|---------|---------|
| Runtime | Node.js | 20.x LTS | JavaScript runtime |
| Framework | Express.js | 4.x | REST API server |
| GraphQL | Apollo Server | 4.x | GraphQL layer for complex queries |
| Language | TypeScript | 5.x | Type safety on server |
| ORM | Prisma | 5.x | Database schema, migrations, query builder |
| Validation | Zod | 3.x | Request body validation |
| Auth | JWT + bcrypt | — | Stateless authentication |
| Email | Nodemailer + SendGrid | — | Transactional email delivery |
| File Upload | Multer + Sharp | — | Image upload + resizing/optimisation |
| Task Queue | Bull (Redis-backed) | 4.x | Background jobs (email, image processing) |
| Logging | Winston + Morgan | — | Structured logs, HTTP request logs |
| Testing | Jest + Supertest | — | Unit + integration tests |

### Database & Infrastructure

| Category | Technology | Purpose |
|----------|------------|---------|
| Primary Database | PostgreSQL 15 | Relational data — projects, contacts, users |
| Cache / Queue | Redis 7 | Session storage, Bull queues, response caching |
| Media Storage | AWS S3 | Portfolio images, assets |
| CDN | AWS CloudFront | Global edge delivery of static assets |
| Container | Docker + Docker Compose | Dev parity, production containers |
| Orchestration | AWS ECS (Fargate) | Serverless container management |
| Reverse Proxy | Nginx | SSL termination, routing, rate limiting |
| SSL | Let's Encrypt / ACM | TLS certificates |
| DNS | Route 53 | DNS management |
| CI/CD | GitHub Actions | Automated test → build → deploy |
| Monitoring | Sentry + Uptime Robot | Error tracking + availability |
| Analytics | PostHog (self-hosted) | Privacy-first web analytics |

---

## 3. Repository Structure

The project uses a **monorepo** managed with `pnpm workspaces`.

```
emnic-arts/
├── .github/
│   └── workflows/
│       ├── ci.yml                  # Lint, test, build on PR
│       └── deploy.yml              # Deploy on merge to main
│
├── apps/
│   ├── web/                        # React frontend (Vite + TypeScript)
│   │   ├── public/
│   │   │   ├── fonts/
│   │   │   └── og-image.jpg
│   │   ├── src/
│   │   │   ├── animations/         # GSAP, Lenis, Framer configs
│   │   │   │   ├── gsap.config.ts
│   │   │   │   ├── lenis.config.ts
│   │   │   │   ├── transitions.ts
│   │   │   │   └── hooks/
│   │   │   │       ├── useScrollReveal.ts
│   │   │   │       ├── useParallax.ts
│   │   │   │       ├── useStickyScroll.ts
│   │   │   │       └── useMagneticButton.ts
│   │   │   ├── components/
│   │   │   │   ├── layout/
│   │   │   │   │   ├── Nav.tsx
│   │   │   │   │   ├── Footer.tsx
│   │   │   │   │   └── PageWrapper.tsx
│   │   │   │   ├── sections/
│   │   │   │   │   ├── Hero.tsx
│   │   │   │   │   ├── Services.tsx
│   │   │   │   │   ├── Portfolio.tsx
│   │   │   │   │   ├── Process.tsx
│   │   │   │   │   ├── About.tsx
│   │   │   │   │   ├── Testimonials.tsx
│   │   │   │   │   └── CTA.tsx
│   │   │   │   └── ui/
│   │   │   │       ├── Button.tsx
│   │   │   │       ├── StickyPhrase.tsx
│   │   │   │       ├── Marquee.tsx
│   │   │   │       ├── PortfolioGrid.tsx
│   │   │   │       ├── TestimonialScroller.tsx
│   │   │   │       └── ContactForm.tsx
│   │   │   ├── pages/
│   │   │   │   ├── Home.tsx
│   │   │   │   ├── Portfolio.tsx
│   │   │   │   ├── About.tsx
│   │   │   │   ├── Services.tsx
│   │   │   │   ├── Contact.tsx
│   │   │   │   └── admin/
│   │   │   │       ├── Dashboard.tsx
│   │   │   │       ├── Projects.tsx
│   │   │   │       └── Messages.tsx
│   │   │   ├── styles/
│   │   │   │   ├── theme.ts         # Styled Components theme
│   │   │   │   ├── GlobalStyle.ts   # Global CSS resets
│   │   │   │   ├── typography.ts    # Font scale
│   │   │   │   └── breakpoints.ts   # Responsive tokens
│   │   │   ├── store/
│   │   │   │   ├── uiStore.ts       # Menu open/close, overlay
│   │   │   │   └── themeStore.ts    # Light/dark (future)
│   │   │   ├── services/
│   │   │   │   ├── api.ts           # Axios instance + interceptors
│   │   │   │   ├── portfolio.service.ts
│   │   │   │   └── contact.service.ts
│   │   │   ├── hooks/
│   │   │   │   ├── usePortfolio.ts
│   │   │   │   └── useContact.ts
│   │   │   ├── types/
│   │   │   │   └── index.ts
│   │   │   ├── App.tsx
│   │   │   └── main.tsx
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   └── tsconfig.json
│   │
│   └── api/                        # Node.js/Express backend
│       ├── src/
│       │   ├── config/
│       │   │   ├── database.ts      # Prisma client singleton
│       │   │   ├── redis.ts         # Redis client
│       │   │   ├── aws.ts           # S3/CloudFront config
│       │   │   └── email.ts         # Nodemailer/SendGrid config
│       │   ├── middleware/
│       │   │   ├── auth.middleware.ts
│       │   │   ├── rateLimit.middleware.ts
│       │   │   ├── validate.middleware.ts
│       │   │   ├── upload.middleware.ts
│       │   │   └── error.middleware.ts
│       │   ├── modules/
│       │   │   ├── auth/
│       │   │   │   ├── auth.router.ts
│       │   │   │   ├── auth.controller.ts
│       │   │   │   ├── auth.service.ts
│       │   │   │   └── auth.schema.ts
│       │   │   ├── portfolio/
│       │   │   │   ├── portfolio.router.ts
│       │   │   │   ├── portfolio.controller.ts
│       │   │   │   ├── portfolio.service.ts
│       │   │   │   └── portfolio.schema.ts
│       │   │   ├── contact/
│       │   │   │   ├── contact.router.ts
│       │   │   │   ├── contact.controller.ts
│       │   │   │   ├── contact.service.ts
│       │   │   │   └── contact.schema.ts
│       │   │   ├── media/
│       │   │   │   ├── media.router.ts
│       │   │   │   ├── media.controller.ts
│       │   │   │   └── media.service.ts
│       │   │   └── analytics/
│       │   │       └── analytics.service.ts
│       │   ├── graphql/
│       │   │   ├── schema.ts
│       │   │   ├── resolvers/
│       │   │   │   ├── portfolio.resolver.ts
│       │   │   │   └── testimonial.resolver.ts
│       │   │   └── types/
│       │   │       └── typeDefs.ts
│       │   ├── jobs/
│       │   │   ├── email.job.ts     # Bull queue for emails
│       │   │   └── image.job.ts     # Bull queue for image processing
│       │   ├── utils/
│       │   │   ├── logger.ts
│       │   │   ├── apiResponse.ts
│       │   │   └── pagination.ts
│       │   └── app.ts               # Express app entry
│       ├── prisma/
│       │   ├── schema.prisma
│       │   └── migrations/
│       └── tsconfig.json
│
├── packages/
│   └── shared/                     # Shared TypeScript types
│       ├── src/
│       │   └── types/
│       │       ├── project.types.ts
│       │       ├── contact.types.ts
│       │       └── api.types.ts
│       └── package.json
│
├── docker/
│   ├── Dockerfile.web
│   ├── Dockerfile.api
│   └── nginx.conf
├── docker-compose.yml              # Local development
├── docker-compose.prod.yml         # Production
├── pnpm-workspace.yaml
└── package.json
```

---

## 4. Frontend Architecture

### 4.1 Page Structure & Routing

React Router 6 with nested layouts. All routes are lazy-loaded with Suspense for automatic code splitting.

```typescript
// apps/web/src/App.tsx
import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { LenisProvider } from './animations/LenisProvider'
import { QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from 'styled-components'
import { theme } from './styles/theme'
import { GlobalStyle } from './styles/GlobalStyle'
import { queryClient } from './services/queryClient'

// Lazy-loaded pages
const Home       = lazy(() => import('./pages/Home'))
const Portfolio  = lazy(() => import('./pages/Portfolio'))
const About      = lazy(() => import('./pages/About'))
const Services   = lazy(() => import('./pages/Services'))
const Contact    = lazy(() => import('./pages/Contact'))
const Dashboard  = lazy(() => import('./pages/admin/Dashboard'))

// Layout
import { PageWrapper }  from './components/layout/PageWrapper'
import { Nav }          from './components/layout/Nav'
import { Footer }       from './components/layout/Footer'
import { PageLoader }   from './components/ui/PageLoader'
import { ProtectedRoute } from './components/auth/ProtectedRoute'

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <LenisProvider>
          <BrowserRouter>
            <Nav />
            <AnimatePresence mode="wait">
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* Public routes */}
                  <Route element={<PageWrapper />}>
                    <Route path="/"          element={<Home />} />
                    <Route path="/portfolio" element={<Portfolio />} />
                    <Route path="/about"     element={<About />} />
                    <Route path="/services"  element={<Services />} />
                    <Route path="/contact"   element={<Contact />} />
                  </Route>
                  {/* Admin routes — protected */}
                  <Route path="/admin" element={<ProtectedRoute />}>
                    <Route index        element={<Dashboard />} />
                    <Route path="projects"  element={lazy(() => import('./pages/admin/Projects'))()} />
                    <Route path="messages"  element={lazy(() => import('./pages/admin/Messages'))()} />
                  </Route>
                </Routes>
              </Suspense>
            </AnimatePresence>
            <Footer />
          </BrowserRouter>
        </LenisProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
```

### 4.2 Animation System (GSAP + Lenis + Framer Motion)

The three animation libraries operate in distinct, non-overlapping domains:

| Library | Domain | Use Cases |
|---------|--------|-----------|
| **Lenis** | Scroll engine | Smooth scroll inertia, scroll velocity, direction |
| **GSAP + ScrollTrigger** | Scroll-driven animations | Pinned sections, parallax, text reveals, counters |
| **Framer Motion** | React component animations | Page transitions, mount/unmount, layout shifts, gestures |

#### Lenis Setup — Smooth Scroll Provider

```typescript
// apps/web/src/animations/LenisProvider.tsx
import { createContext, useContext, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const LenisContext = createContext<Lenis | null>(null)

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })
    lenisRef.current = lenis

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    // GSAP ticker drives Lenis RAF loop
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove((time) => lenis.raf(time * 1000))
      lenis.destroy()
    }
  }, [])

  return (
    <LenisContext.Provider value={lenisRef.current}>
      {children}
    </LenisContext.Provider>
  )
}

export const useLenis = () => useContext(LenisContext)
```

#### GSAP Scroll Reveal Hook

```typescript
// apps/web/src/animations/hooks/useScrollReveal.ts
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface RevealOptions {
  y?: number
  x?: number
  opacity?: number
  duration?: number
  stagger?: number
  delay?: number
  scrub?: boolean
}

export function useScrollReveal(options: RevealOptions = {}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const targets = el.querySelectorAll('[data-reveal]')

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets.length > 0 ? targets : el,
        {
          opacity: options.opacity ?? 0,
          y: options.y ?? 50,
          x: options.x ?? 0,
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration: options.duration ?? 0.9,
          delay: options.delay ?? 0,
          stagger: options.stagger ?? 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return ref
}
```

#### GSAP Sticky Scroll / Text Zoom Hook

```typescript
// apps/web/src/animations/hooks/useStickyScroll.ts
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Creates the signature "Design Is Power" zoom-on-scroll effect.
 * The section pins while text scales up to fill the viewport,
 * individual lines split and drift outward, then the whole phrase
 * fades out as the user continues scrolling.
 */
export function useStickyScroll() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const phraseRef  = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const phrase  = phraseRef.current
    if (!wrapper || !phrase) return

    const lines = phrase.querySelectorAll<HTMLElement>('[data-line]')

    const ctx = gsap.context(() => {
      // Pin the section for the scroll duration
      ScrollTrigger.create({
        trigger: wrapper,
        start: 'top top',
        end: 'bottom bottom',
        pin: phrase.parentElement!,
        pinSpacing: false,
      })

      // Master timeline scrubbed to scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5,
        },
      })

      // Phase 1 — zoom phrase in
      tl.to(phrase, { scale: 2.8, ease: 'none' }, 0)

      // Phase 2 — split lines apart
      lines.forEach((line, i) => {
        const direction = i % 2 === 0 ? -120 : 120
        tl.to(line, { x: direction, ease: 'none' }, 0.3)
      })

      // Phase 3 — fade out
      tl.to(phrase, { opacity: 0, ease: 'power2.in' }, 0.75)
    }, wrapper)

    return () => ctx.revert()
  }, [])

  return { wrapperRef, phraseRef }
}
```

#### Framer Motion Page Transitions

```typescript
// apps/web/src/animations/transitions.ts
import type { Variants } from 'framer-motion'

// Curtain wipe — each page slides up from bottom
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 30, filter: 'blur(4px)' },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -20,
    filter: 'blur(4px)',
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
}

// Staggered children (service items, portfolio cards)
export const staggerContainer: Variants = {
  animate: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
}

export const staggerItem: Variants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

// Layout transition for portfolio grid items
export const portfolioCard: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  hover: { scale: 1.02, transition: { duration: 0.3 } },
}
```

### 4.3 Styled Components Design System

```typescript
// apps/web/src/styles/theme.ts
export const theme = {
  colors: {
    ink:    '#0D0B08',
    ink2:   '#181410',
    ember:  '#E85D04',
    ember2: '#F48C06',
    bone:   '#EDE8DF',
    parch:  '#C8BFA8',
    ash:    '#5C5750',
    smoke:  '#2A2620',
    gold:   '#B8933F',
    // Semantic
    background: '#0D0B08',
    surface:    '#181410',
    text:       '#EDE8DF',
    muted:      '#5C5750',
    accent:     '#E85D04',
  },
  typography: {
    display:    "'Playfair Display', Georgia, serif",
    condensed:  "'Barlow Condensed', sans-serif",
    body:       "'Barlow', sans-serif",
  },
  fontSizes: {
    xs:   '0.68rem',
    sm:   '0.82rem',
    base: '0.95rem',
    lg:   '1.1rem',
    xl:   '1.4rem',
    '2xl': '2rem',
    '3xl': '3rem',
    '4xl': '5rem',
    '5xl': '8rem',
    hero: 'clamp(3.8rem, 6.5vw, 7rem)',
  },
  spacing: {
    xs:  '0.5rem',
    sm:  '1rem',
    md:  '2rem',
    lg:  '3.5rem',
    xl:  '5rem',
    '2xl': '7rem',
    '3xl': '9rem',
    section: '9rem',
  },
  breakpoints: {
    sm:  '480px',
    md:  '768px',
    lg:  '1100px',
    xl:  '1400px',
  },
  transitions: {
    fast:   '0.2s ease',
    base:   '0.3s ease',
    slow:   '0.6s ease',
    spring: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  shadows: {
    card: '0 40px 100px rgba(0,0,0,0.7)',
    glow: '0 0 80px rgba(232,93,4,0.15)',
  },
  zIndex: {
    base:    0,
    raised:  10,
    overlay: 50,
    modal:   100,
    nav:     900,
  },
}

export type Theme = typeof theme
```

```typescript
// apps/web/src/styles/GlobalStyle.ts
import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  html { scroll-behavior: smooth; }

  body {
    font-family: ${({ theme }) => theme.typography.body};
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Film grain texture overlay */
  body::before {
    content: '';
    position: fixed; inset: 0; z-index: 9999;
    pointer-events: none; opacity: 0.03;
    background-image: url('/grain.svg');
    background-size: 200px;
    animation: grain 0.5s steps(2) infinite;
  }

  @keyframes grain {
    0%  { background-position: 0 0; }
    25% { background-position: -10% -15%; }
    50% { background-position: 5% 10%; }
    75% { background-position: -5% 5%; }
    100% { background-position: 10% -10%; }
  }

  ::-webkit-scrollbar { width: 2px; }
  ::-webkit-scrollbar-track { background: ${({ theme }) => theme.colors.ink}; }
  ::-webkit-scrollbar-thumb { background: ${({ theme }) => theme.colors.ember}; }

  ::selection {
    background: ${({ theme }) => theme.colors.ember};
    color: ${({ theme }) => theme.colors.ink};
  }
`
```

### 4.4 Component Architecture

All UI components follow **Atomic Design**: Atoms → Molecules → Organisms → Templates → Pages.

#### Example: Button Atom

```typescript
// apps/web/src/components/ui/Button.tsx
import styled, { css } from 'styled-components'
import { motion } from 'framer-motion'
import type { ButtonHTMLAttributes } from 'react'

type Variant = 'ember' | 'ghost' | 'text'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
}

const buttonBase = css`
  display: inline-flex; align-items: center; gap: 0.6rem;
  font-family: ${({ theme }) => theme.typography.condensed};
  font-weight: 700; font-size: 0.82rem;
  letter-spacing: 0.18em; text-transform: uppercase;
  border: none; cursor: pointer; text-decoration: none;
  transition: all ${({ theme }) => theme.transitions.base};
`

const EmberButton = styled(motion.button)`
  ${buttonBase}
  background: ${({ theme }) => theme.colors.ember};
  color: ${({ theme }) => theme.colors.ink};
  padding: 0.85rem 1.8rem;
  &:hover { background: ${({ theme }) => theme.colors.ember2}; gap: 0.9rem; }
`

const GhostButton = styled(motion.button)`
  ${buttonBase}
  background: transparent;
  color: ${({ theme }) => theme.colors.parch};
  border: 1px solid rgba(200,191,168,0.2);
  padding: 0.85rem 1.8rem;
  &:hover { border-color: ${({ theme }) => theme.colors.ember}; color: ${({ theme }) => theme.colors.bone}; }
`

const TextButton = styled(motion.button)`
  ${buttonBase}
  background: transparent; border: none; padding: 0;
  color: ${({ theme }) => theme.colors.parch};
  &:hover { color: ${({ theme }) => theme.colors.bone}; gap: 0.8rem; }
`

const variantMap = { ember: EmberButton, ghost: GhostButton, text: TextButton }

export function Button({ variant = 'ember', icon, iconPosition = 'right', children, ...rest }: ButtonProps) {
  const Component = variantMap[variant]
  return (
    <Component whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} {...rest}>
      {iconPosition === 'left' && icon}
      {children}
      {iconPosition === 'right' && icon}
    </Component>
  )
}
```

#### Example: Portfolio Grid Organism

```typescript
// apps/web/src/components/sections/Portfolio.tsx
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion'
import styled from 'styled-components'
import { useState } from 'react'
import { useScrollReveal } from '../../animations/hooks/useScrollReveal'
import { usePortfolio } from '../../hooks/usePortfolio'
import { portfolioCard, staggerContainer, staggerItem } from '../../animations/transitions'
import type { Project } from '@emnic-arts/shared'

const CATEGORIES = ['All', 'Branding', 'Social Media', 'Events', 'Print', 'Celebrations']

export function Portfolio() {
  const [active, setActive] = useState('All')
  const sectionRef = useScrollReveal()
  const { data: projects, isLoading } = usePortfolio()

  const filtered = active === 'All'
    ? projects
    : projects?.filter(p => p.category === active)

  return (
    <Section ref={sectionRef}>
      <Header data-reveal>
        <Eyebrow>Selected Work</Eyebrow>
        <Title>Our <em>Portfolio</em></Title>
      </Header>

      {/* Category filter */}
      <FilterRow>
        {CATEGORIES.map(cat => (
          <FilterButton
            key={cat}
            $active={active === cat}
            onClick={() => setActive(cat)}
            whileTap={{ scale: 0.96 }}
          >
            {cat}
          </FilterButton>
        ))}
      </FilterRow>

      {/* Grid with layout animations */}
      <LayoutGroup>
        <Grid
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filtered?.map((project) => (
              <GridCell
                key={project.id}
                variants={portfolioCard}
                layout
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <ProjectImage src={project.coverUrl} alt={project.title} />
                <Overlay>
                  <OverlayTag>{project.category}</OverlayTag>
                  <OverlayTitle>{project.title}</OverlayTitle>
                </Overlay>
              </GridCell>
            ))}
          </AnimatePresence>
        </Grid>
      </LayoutGroup>
    </Section>
  )
}
```

### 4.5 State Management

```
┌─────────────────────────────────────────────────────┐
│                  State Architecture                  │
│                                                      │
│  React Query (TanStack)  ─── Server / async state   │
│  · Portfolio projects         (cached, paginated,    │
│  · Testimonials                background-synced)    │
│  · Contact form submission                           │
│                                                      │
│  Zustand ────────────── Client / UI state           │
│  · Navigation open/close      (lightweight, no      │
│  · Active portfolio filter      boilerplate)         │
│  · Overlay state                                     │
│  · Scroll position flags                             │
│                                                      │
│  Local State (useState) ── Ephemeral component state │
│  · Form field values                                 │
│  · Hover states                                      │
└─────────────────────────────────────────────────────┘
```

```typescript
// apps/web/src/store/uiStore.ts
import { create } from 'zustand'

interface UIState {
  navOpen:      boolean
  overlayOpen:  boolean
  scrolled:     boolean
  activeFilter: string
  toggleNav:    () => void
  setScrolled:  (v: boolean) => void
  setFilter:    (f: string) => void
}

export const useUIStore = create<UIState>((set) => ({
  navOpen:      false,
  overlayOpen:  false,
  scrolled:     false,
  activeFilter: 'All',
  toggleNav:    () => set((s) => ({ navOpen: !s.navOpen })),
  setScrolled:  (v) => set({ scrolled: v }),
  setFilter:    (f) => set({ activeFilter: f }),
}))
```

---

## 5. Backend Architecture

### 5.1 API Design (REST + GraphQL)

The API layer exposes two interfaces:

- **REST** — for mutations (create/update/delete), auth, file upload, contact form
- **GraphQL** — for complex read queries (portfolio with filters, pagination, relationships)

```
Base URL: https://api.emnicarts.com/v1

REST Endpoints:
├── /auth
│   ├── POST   /login           — Admin login → JWT
│   ├── POST   /logout          — Invalidate refresh token
│   └── POST   /refresh         — Get new access token
│
├── /portfolio
│   ├── GET    /                — List projects (paginated, filterable)
│   ├── GET    /:id             — Single project
│   ├── POST   /                — Create project (auth required)
│   ├── PUT    /:id             — Update project (auth required)
│   ├── DELETE /:id             — Soft-delete project (auth required)
│   └── POST   /:id/media       — Upload project images (auth required)
│
├── /contact
│   └── POST   /                — Submit enquiry → email + DB record
│
├── /testimonials
│   ├── GET    /                — List approved testimonials
│   ├── POST   /                — Submit testimonial (public)
│   └── PATCH  /:id/approve     — Approve testimonial (auth required)
│
└── /media
    ├── POST   /upload           — Upload single image (auth required)
    └── DELETE /:key             — Delete from S3 (auth required)

GraphQL Endpoint: /graphql
Queries:
  - projects(filter, page, limit, category)
  - project(id)
  - testimonials(approved)
  - siteStats
```

#### Express App Entry Point

```typescript
// apps/api/src/app.ts
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import { ApolloServer } from '@apollo/server'
import { expressMiddleware } from '@apollo/server/express4'
import { json } from 'body-parser'

import { router as authRouter }      from './modules/auth/auth.router'
import { router as portfolioRouter } from './modules/portfolio/portfolio.router'
import { router as contactRouter }   from './modules/contact/contact.router'
import { router as mediaRouter }     from './modules/media/media.router'
import { errorMiddleware }           from './middleware/error.middleware'
import { rateLimitMiddleware }       from './middleware/rateLimit.middleware'
import { typeDefs }                  from './graphql/types/typeDefs'
import { resolvers }                 from './graphql/resolvers'
import { logger }                    from './utils/logger'

const app = express()

// Security
app.use(helmet())
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }))
app.use(compression())
app.use(json({ limit: '10mb' }))

// Rate limiting
app.use('/api/v1/contact', rateLimitMiddleware({ max: 5,  window: '15m' }))
app.use('/api/v1/auth',    rateLimitMiddleware({ max: 10, window: '15m' }))
app.use('/api/v1',         rateLimitMiddleware({ max: 100, window: '1m' }))

// REST routes
app.use('/api/v1/auth',        authRouter)
app.use('/api/v1/portfolio',   portfolioRouter)
app.use('/api/v1/contact',     contactRouter)
app.use('/api/v1/media',       mediaRouter)

// GraphQL
const apollo = new ApolloServer({ typeDefs, resolvers })
await apollo.start()
app.use('/graphql', expressMiddleware(apollo, {
  context: async ({ req }) => ({ token: req.headers.authorization }),
}))

// Error handler (must be last)
app.use(errorMiddleware)

export { app }
```

### 5.2 Authentication & Authorization

The admin panel uses a **JWT access + refresh token** pattern. Access tokens are short-lived (15 min) and stored in memory. Refresh tokens are long-lived (7 days) and stored in an `httpOnly` cookie.

```
Authentication Flow:

  Admin                  API                   Redis
    │                     │                      │
    │──POST /auth/login──>│                      │
    │                     │── validate password  │
    │                     │── store refresh ────>│
    │<─ access_token ─────│                      │
    │<─ refresh cookie ───│                      │
    │                     │                      │
    │  (15 min later)     │                      │
    │──POST /auth/refresh>│                      │
    │                     │── lookup refresh ───>│
    │<─ new access_token ─│                      │
    │                     │                      │
    │──POST /auth/logout ─│                      │
    │                     │── delete refresh ───>│
    │<─ 200 OK ───────────│                      │
```

```typescript
// apps/api/src/modules/auth/auth.service.ts
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import { redis } from '../../config/redis'
import { prisma } from '../../config/database'

const ACCESS_SECRET  = process.env.JWT_ACCESS_SECRET!
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET!
const ACCESS_TTL     = '15m'
const REFRESH_TTL    = '7d'

export class AuthService {
  static async login(email: string, password: string) {
    const user = await prisma.adminUser.findUnique({ where: { email } })
    if (!user) throw new Error('Invalid credentials')

    const valid = await bcrypt.compare(password, user.passwordHash)
    if (!valid) throw new Error('Invalid credentials')

    const accessToken  = jwt.sign({ sub: user.id, role: user.role }, ACCESS_SECRET,  { expiresIn: ACCESS_TTL })
    const refreshToken = jwt.sign({ sub: user.id },                  REFRESH_SECRET, { expiresIn: REFRESH_TTL })

    // Store refresh token in Redis (revocable)
    await redis.set(`refresh:${user.id}`, refreshToken, 'EX', 60 * 60 * 24 * 7)

    return { accessToken, refreshToken, user: { id: user.id, email: user.email, role: user.role } }
  }

  static async refresh(refreshToken: string) {
    const payload = jwt.verify(refreshToken, REFRESH_SECRET) as { sub: string }
    const stored  = await redis.get(`refresh:${payload.sub}`)
    if (stored !== refreshToken) throw new Error('Invalid refresh token')

    const accessToken = jwt.sign({ sub: payload.sub }, ACCESS_SECRET, { expiresIn: ACCESS_TTL })
    return { accessToken }
  }

  static async logout(userId: string) {
    await redis.del(`refresh:${userId}`)
  }
}
```

### 5.3 File & Media Handling

Images uploaded to S3 are automatically processed through a Bull background job:

```
Upload Flow:
  Client → Multer (validate) → S3 raw upload → Bull job queued
    └── Bull Job: Sharp resize (1920, 1280, 640, 320) → S3 variants
    └── CloudFront CDN serves optimised variant based on viewport
```

```typescript
// apps/api/src/modules/media/media.service.ts
import AWS from 'aws-sdk'
import sharp from 'sharp'
import { imageQueue } from '../../jobs/image.job'

const s3 = new AWS.S3({ region: process.env.AWS_REGION })

const SIZES = [
  { name: 'original', width: null },
  { name: '1920w',    width: 1920 },
  { name: '1280w',    width: 1280 },
  { name: '640w',     width: 640  },
  { name: '320w',     width: 320  },
]

export class MediaService {
  static async uploadAndProcess(file: Express.Multer.File, projectId: string) {
    const key = `projects/${projectId}/${Date.now()}-original.webp`

    // Upload original
    await s3.putObject({
      Bucket: process.env.AWS_S3_BUCKET!,
      Key: key,
      Body: file.buffer,
      ContentType: 'image/webp',
      CacheControl: 'max-age=31536000',
    }).promise()

    // Queue resize jobs
    await imageQueue.add({ key, projectId, sizes: SIZES })

    return { key, cdnUrl: `${process.env.CDN_BASE_URL}/${key}` }
  }
}
```

### 5.4 Email Service

All emails are queued through Bull to ensure delivery reliability:

```typescript
// apps/api/src/modules/contact/contact.service.ts
import { prisma }    from '../../config/database'
import { emailQueue } from '../../jobs/email.job'

export class ContactService {
  static async submit(data: {
    name: string; email: string; phone?: string; message: string; service?: string
  }) {
    // Save to DB
    const enquiry = await prisma.enquiry.create({ data })

    // Queue notification email to studio
    await emailQueue.add({
      to:       process.env.STUDIO_EMAIL!,
      template: 'new-enquiry',
      data:     { enquiry },
    })

    // Queue confirmation email to client
    await emailQueue.add({
      to:       data.email,
      template: 'enquiry-confirmation',
      data:     { name: data.name },
    })

    return enquiry
  }
}
```

---

## 6. Database Architecture

### 6.1 PostgreSQL Schema

```prisma
// apps/api/prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ── Admin Users ──────────────────────────────────────────
model AdminUser {
  id           String   @id @default(cuid())
  email        String   @unique
  passwordHash String
  role         Role     @default(EDITOR)
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  @@map("admin_users")
}

enum Role { SUPER_ADMIN EDITOR }

// ── Portfolio Projects ───────────────────────────────────
model Project {
  id          String      @id @default(cuid())
  title       String
  slug        String      @unique
  description String
  category    Category
  client      String?
  year        Int
  featured    Boolean     @default(false)
  published   Boolean     @default(false)
  sortOrder   Int         @default(0)
  tags        String[]
  coverUrl    String
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
  deletedAt   DateTime?   // Soft delete
  media       ProjectMedia[]

  @@index([category, published])
  @@index([featured, published])
  @@map("projects")
}

enum Category {
  BRANDING
  SOCIAL_MEDIA
  EVENTS
  PRINT
  PHOTOGRAPHY
  CELEBRATIONS
}

model ProjectMedia {
  id        String   @id @default(cuid())
  projectId String
  url       String
  cdnUrl    String
  width     Int
  height    Int
  alt       String?
  sortOrder Int      @default(0)
  project   Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)

  @@map("project_media")
}

// ── Enquiries (Contact Form) ─────────────────────────────
model Enquiry {
  id        String        @id @default(cuid())
  name      String
  email     String
  phone     String?
  service   String?
  message   String
  status    EnquiryStatus @default(NEW)
  notes     String?       // Internal admin notes
  ipAddress String?
  createdAt DateTime      @default(now())
  updatedAt DateTime      @updatedAt

  @@index([status, createdAt])
  @@map("enquiries")
}

enum EnquiryStatus { NEW READ REPLIED ARCHIVED }

// ── Testimonials ─────────────────────────────────────────
model Testimonial {
  id        String   @id @default(cuid())
  name      String
  role      String
  company   String?
  body      String
  approved  Boolean  @default(false)
  featured  Boolean  @default(false)
  sortOrder Int      @default(0)
  createdAt DateTime @default(now())

  @@index([approved, featured])
  @@map("testimonials")
}

// ── Site Settings ────────────────────────────────────────
model SiteSetting {
  key       String   @id
  value     String
  updatedAt DateTime @updatedAt

  @@map("site_settings")
}
```

### 6.2 Redis Caching

```typescript
// apps/api/src/config/redis.ts
import { createClient } from 'redis'

export const redis = createClient({ url: process.env.REDIS_URL })
redis.connect()

// Cache key conventions
export const CACHE_KEYS = {
  allProjects:       'projects:all',
  projectsByCategory:(cat: string) => `projects:cat:${cat}`,
  featuredProjects:  'projects:featured',
  testimonials:      'testimonials:approved',
  siteSettings:      'settings:all',
} as const

export const CACHE_TTL = {
  projects:     60 * 10,   // 10 minutes
  testimonials: 60 * 60,   // 1 hour
  settings:     60 * 60,   // 1 hour
} as const

// Cache invalidation helper
export async function invalidateCache(...keys: string[]) {
  await Promise.all(keys.map(k => redis.del(k)))
}
```

---

## 7. CMS — Portfolio & Content Management

The admin CMS is a protected section of the same React SPA (`/admin/*`). It provides a minimal, focused interface for managing portfolio content without a third-party headless CMS dependency.

### Admin Dashboard Features

| Feature | Description |
|---------|-------------|
| **Project Manager** | Create, edit, reorder, publish/unpublish, soft-delete projects |
| **Media Uploader** | Drag-and-drop multi-image upload with automatic S3 processing |
| **Enquiry Inbox** | View, reply to, and archive contact form submissions |
| **Testimonial Approver** | Review and approve client testimonials before publishing |
| **Site Settings** | Update contact details, social links, studio info |
| **Analytics Snapshot** | Page views, most-viewed projects, contact conversion rate |

```typescript
// Admin Module: Project form with image upload
// apps/web/src/pages/admin/Projects.tsx (simplified)

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { portfolioService } from '../../services/portfolio.service'

const projectSchema = z.object({
  title:       z.string().min(3).max(100),
  description: z.string().min(10).max(2000),
  category:    z.enum(['BRANDING','SOCIAL_MEDIA','EVENTS','PRINT','PHOTOGRAPHY','CELEBRATIONS']),
  client:      z.string().optional(),
  year:        z.number().min(2020).max(new Date().getFullYear()),
  featured:    z.boolean().default(false),
  tags:        z.array(z.string()),
})

type ProjectForm = z.infer<typeof projectSchema>

export function CreateProject() {
  const qc = useQueryClient()
  const { register, handleSubmit, formState: { errors } } = useForm<ProjectForm>({
    resolver: zodResolver(projectSchema),
  })

  const mutation = useMutation({
    mutationFn: portfolioService.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['projects'] })
    },
  })

  return (
    <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
      {/* Form fields */}
    </form>
  )
}
```

---

## 8. Infrastructure & Deployment

### 8.1 Cloud Infrastructure (AWS)

```
AWS Architecture:

  Route 53 (DNS)
      │
  ACM (SSL/TLS Certificate)
      │
  CloudFront CDN ─────────────────────── S3 (static frontend assets)
      │                                  S3 (media / portfolio images)
  Application Load Balancer
      │
  ECS Fargate Cluster
  ├── web-service (React, served by Nginx)    × 2 tasks
  └── api-service (Node.js Express)           × 2 tasks
      │
  ┌───┴────────────────┐
  RDS PostgreSQL        ElastiCache Redis
  (Multi-AZ)           (cluster mode)
      │
  Secrets Manager (env vars)
  CloudWatch (logs + metrics)
  SNS (alerts)
```

### 8.2 CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml
name: Build & Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
        with: { version: 8 }
      - run: pnpm install --frozen-lockfile
      - run: pnpm run lint
      - run: pnpm run typecheck
      - run: pnpm run test

  build-and-push:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id:     ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region:            af-south-1

      - name: Login to ECR
        id: login-ecr
        uses: aws-actions/amazon-ecr-login@v2

      - name: Build & push API image
        run: |
          docker build -f docker/Dockerfile.api -t $ECR_REGISTRY/emnic-api:$GITHUB_SHA .
          docker push $ECR_REGISTRY/emnic-api:$GITHUB_SHA

      - name: Build & push Web image
        run: |
          docker build -f docker/Dockerfile.web -t $ECR_REGISTRY/emnic-web:$GITHUB_SHA .
          docker push $ECR_REGISTRY/emnic-web:$GITHUB_SHA

  deploy:
    needs: build-and-push
    runs-on: ubuntu-latest
    steps:
      - name: Deploy API to ECS
        run: |
          aws ecs update-service \
            --cluster emnic-arts-prod \
            --service emnic-api \
            --force-new-deployment

      - name: Deploy Web to ECS
        run: |
          aws ecs update-service \
            --cluster emnic-arts-prod \
            --service emnic-web \
            --force-new-deployment

      - name: Invalidate CloudFront cache
        run: |
          aws cloudfront create-invalidation \
            --distribution-id ${{ secrets.CF_DISTRIBUTION_ID }} \
            --paths "/*"
```

### 8.3 Docker & Containerisation

```dockerfile
# docker/Dockerfile.api
FROM node:20-alpine AS base
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@latest --activate

FROM base AS deps
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY apps/api/package.json ./apps/api/
COPY packages/shared/package.json ./packages/shared/
RUN pnpm install --frozen-lockfile --filter @emnic-arts/api...

FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm --filter @emnic-arts/api run build
RUN pnpm --filter @emnic-arts/api run prisma:generate

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/apps/api/dist ./dist
COPY --from=build /app/apps/api/prisma ./prisma
COPY --from=build /app/node_modules ./node_modules
EXPOSE 4000
CMD ["node", "dist/app.js"]
```

```yaml
# docker-compose.yml (development)
services:
  web:
    build: { context: ., dockerfile: docker/Dockerfile.web }
    ports: ["3000:3000"]
    volumes: ["./apps/web/src:/app/apps/web/src"]
    environment:
      VITE_API_URL: http://localhost:4000

  api:
    build: { context: ., dockerfile: docker/Dockerfile.api }
    ports: ["4000:4000"]
    volumes: ["./apps/api/src:/app/apps/api/src"]
    environment:
      DATABASE_URL: postgresql://postgres:postgres@postgres:5432/emnic_arts
      REDIS_URL: redis://redis:6379
    depends_on: [postgres, redis]

  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: emnic_arts
    ports: ["5432:5432"]
    volumes: ["postgres_data:/var/lib/postgresql/data"]

  redis:
    image: redis:7-alpine
    ports: ["6379:6379"]
    volumes: ["redis_data:/data"]

volumes:
  postgres_data:
  redis_data:
```

---

## 9. Security Architecture

### Threat Model & Controls

| Threat | Control |
|--------|---------|
| Brute-force login | Rate limiting (10 req/15min on `/auth`) + account lockout after 5 failures |
| JWT compromise | Short-lived access tokens (15min) + refresh token rotation |
| XSS | Helmet CSP headers + input sanitisation (DOMPurify on frontend) |
| SQL injection | Prisma parameterised queries (no raw SQL with user input) |
| CSRF | `SameSite=Strict` cookies + Origin validation |
| File upload attacks | Multer MIME type validation + Sharp re-encode (strips metadata/exploits) |
| Secrets exposure | All secrets in AWS Secrets Manager, never in code or env files |
| DDoS | CloudFront WAF + rate limiting at Nginx + ALB level |
| Data breach | PostgreSQL encrypted at rest (AWS RDS) + TLS in transit |
| Dependency vulnerabilities | `pnpm audit` in CI + Dependabot auto-PRs |

### Security Headers (Nginx)

```nginx
# docker/nginx.conf
add_header Strict-Transport-Security  "max-age=31536000; includeSubDomains; preload" always;
add_header X-Content-Type-Options     "nosniff" always;
add_header X-Frame-Options            "DENY" always;
add_header X-XSS-Protection           "1; mode=block" always;
add_header Referrer-Policy            "strict-origin-when-cross-origin" always;
add_header Permissions-Policy         "camera=(), microphone=(), geolocation=()" always;
add_header Content-Security-Policy    "default-src 'self'; script-src 'self' 'unsafe-inline' fonts.googleapis.com; style-src 'self' 'unsafe-inline' fonts.googleapis.com; img-src 'self' data: https://cdn.emnicarts.com; font-src 'self' fonts.gstatic.com;" always;
```

---

## 10. Performance & Optimisation

### Frontend

| Optimisation | Implementation |
|--------------|----------------|
| **Code splitting** | React lazy + Suspense per-route |
| **Image optimisation** | Sharp generates WebP variants; `<img srcset>` served from CloudFront |
| **Font loading** | `font-display: swap` + preconnect hints |
| **CSS-in-JS SSR** | Styled Components ServerStyleSheet (if SSR added) |
| **Animation performance** | GSAP uses `transform` + `opacity` only (compositor thread) |
| **Scroll jank prevention** | Lenis prevents default scroll, uses RAF for buttery 60/120fps |
| **Bundle analysis** | `vite-bundle-analyzer` in CI to catch size regressions |
| **Prefetching** | React Router `<Link prefetch="intent">` on portfolio nav |

### Backend

| Optimisation | Implementation |
|--------------|----------------|
| **Response caching** | Redis caches portfolio queries (10 min TTL) |
| **DB query optimisation** | Prisma `select` to fetch only needed fields; indexed columns |
| **Image delivery** | CloudFront CDN with `max-age=1yr` cache headers |
| **Compression** | Gzip (Express `compression`) + Brotli (Nginx) |
| **Connection pooling** | Prisma built-in PgBouncer-compatible pooling |
| **Background jobs** | Bull queues for email + image processing (non-blocking) |

### Target Metrics

| Metric | Target |
|--------|--------|
| Lighthouse Performance | ≥ 95 |
| LCP (Largest Contentful Paint) | < 1.5s |
| FID / INP | < 100ms |
| CLS (Cumulative Layout Shift) | < 0.05 |
| TTFB | < 200ms |
| API P95 latency | < 120ms |

---

## 11. Monitoring & Observability

```
Observability Stack:

  Frontend Errors ─── Sentry (JS error tracking + session replay)
  API Errors      ─── Sentry (Node.js source-mapped stack traces)
  Logs            ─── CloudWatch Logs (Winston structured JSON logs)
  Metrics         ─── CloudWatch Metrics + custom dashboards
  Uptime          ─── Uptime Robot (1-min checks, SMS/email alerts)
  Analytics       ─── PostHog (self-hosted, GDPR-compliant)
  APM             ─── CloudWatch Container Insights
```

```typescript
// apps/api/src/utils/logger.ts
import winston from 'winston'

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    ...(process.env.NODE_ENV === 'production'
      ? [new winston.transports.File({ filename: '/var/log/emnic-api.log' })]
      : []),
  ],
})

// Usage:
// logger.info('Project created', { projectId, userId, duration: 42 })
// logger.error('Upload failed', { error, projectId })
```

---

## 12. API Reference

### Authentication

```
POST /api/v1/auth/login
Content-Type: application/json

{ "email": "admin@emnicarts.com", "password": "..." }

→ 200 OK
{ "accessToken": "eyJ...", "user": { "id": "...", "email": "...", "role": "SUPER_ADMIN" } }
→ Set-Cookie: refreshToken=...; HttpOnly; Secure; SameSite=Strict; Max-Age=604800
```

### Portfolio

```
GET /api/v1/portfolio?category=BRANDING&page=1&limit=12&featured=true
Authorization: Bearer <token> (optional — only needed for unpublished)

→ 200 OK
{
  "data": [
    {
      "id": "clx...",
      "title": "Mimimta Closet — Brand Identity",
      "slug": "mimimta-closet",
      "category": "BRANDING",
      "coverUrl": "https://cdn.emnicarts.com/projects/.../cover.webp",
      "year": 2024,
      "featured": true
    }
  ],
  "pagination": { "page": 1, "limit": 12, "total": 47, "pages": 4 }
}
```

### Contact Form

```
POST /api/v1/contact
Content-Type: application/json

{
  "name": "Tiwonge Mwale",
  "email": "tiwonge@example.com",
  "phone": "+265 999 000 111",
  "service": "BRANDING",
  "message": "I need a complete brand identity for my restaurant..."
}

→ 201 Created
{ "id": "clx...", "message": "Enquiry received. We will respond within 24 hours." }
→ 429 Too Many Requests (after 5 submissions in 15 min)
```

### GraphQL

```graphql
# Portfolio query with filtering and pagination
query GetProjects($filter: ProjectFilter, $page: Int, $limit: Int) {
  projects(filter: $filter, page: $page, limit: $limit) {
    nodes {
      id
      title
      slug
      category
      coverUrl
      year
      featured
      tags
      media { url cdnUrl width height }
    }
    pageInfo {
      page limit total hasNextPage
    }
  }
}

# Variables:
# { "filter": { "category": "BRANDING", "featured": true }, "page": 1, "limit": 6 }
```

---

## 13. Environment Variables

### Frontend (`apps/web/.env.local`)

```bash
VITE_API_URL=http://localhost:4000/api/v1
VITE_GRAPHQL_URL=http://localhost:4000/graphql
VITE_CDN_URL=https://cdn.emnicarts.com
VITE_POSTHOG_KEY=phc_...
VITE_SENTRY_DSN=https://...@sentry.io/...
```

### Backend (`apps/api/.env`)

```bash
# Server
NODE_ENV=development
PORT=4000
FRONTEND_URL=http://localhost:3000
LOG_LEVEL=debug

# Database
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/emnic_arts

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_ACCESS_SECRET=your-super-secret-access-key-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars

# AWS
AWS_REGION=af-south-1
AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=emnic-arts-media
CDN_BASE_URL=https://cdn.emnicarts.com

# Email
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=SG....
STUDIO_EMAIL=emmanueltembochanyenga@gmail.com
EMAIL_FROM="Emnic Arts <hello@emnicarts.com>"

# Sentry
SENTRY_DSN=https://...@sentry.io/...
```

---

## 14. Development Workflow

### Getting Started

```bash
# Prerequisites: Node 20+, pnpm 8+, Docker Desktop

# 1. Clone repository
git clone https://github.com/emnic-arts/website.git
cd website

# 2. Install dependencies
pnpm install

# 3. Start infrastructure (Postgres + Redis)
docker-compose up -d postgres redis

# 4. Set up environment variables
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local

# 5. Run database migrations + seed data
pnpm --filter @emnic-arts/api run db:migrate
pnpm --filter @emnic-arts/api run db:seed

# 6. Start all services in dev mode
pnpm dev
# → Frontend: http://localhost:3000
# → API:      http://localhost:4000
# → GraphQL:  http://localhost:4000/graphql
# → Admin:    http://localhost:3000/admin
```

### Available Scripts

```bash
pnpm dev              # Start all services (Turbo watch mode)
pnpm build            # Production build (all packages)
pnpm test             # Run all tests
pnpm lint             # ESLint + Prettier check
pnpm typecheck        # TypeScript strict check
pnpm db:migrate       # Apply pending Prisma migrations
pnpm db:seed          # Seed with sample data
pnpm db:studio        # Open Prisma Studio (DB GUI)
pnpm analyze          # Bundle size analysis
```

### Git Branching Strategy

```
main          — Production. Every merge triggers deploy.
staging       — Pre-production QA environment.
develop       — Integration branch for feature work.
feature/*     — Individual features (PR → develop)
fix/*         — Bug fixes (PR → develop or main for hotfixes)
```

### Commit Convention (Conventional Commits)

```
feat(portfolio): add category filter with Framer Motion layout animation
fix(auth): resolve refresh token expiry edge case
perf(images): lazy-load portfolio grid below fold
style(hero): tighten sticky phrase timing with GSAP scrub
chore(deps): upgrade GSAP to 3.12.5
```

---

## 15. Scalability Roadmap

### Phase 1 — Launch (Months 1–3)
- [x] Static SPA + REST API + PostgreSQL
- [x] Admin CMS for portfolio management
- [x] Contact form with email notifications
- [x] AWS deployment with CloudFront CDN
- [x] Sentry error tracking

### Phase 2 — Growth (Months 4–8)
- [ ] **Multilingual support** — i18n with `react-i18next` (English + Chichewa)
- [ ] **Blog / Case Studies** — MDX-powered articles with syntax highlighting
- [ ] **Client portal** — Private project delivery area with download access
- [ ] **Quote calculator** — Interactive service configurator with pricing estimate
- [ ] **WhatsApp integration** — Twilio webhook for WhatsApp enquiry routing

### Phase 3 — Scale (Months 9–18)
- [ ] **SSR / SSG** — Migrate to Next.js App Router for SEO + TTFB improvements
- [ ] **Headless CMS** — Migrate content to Sanity.io for richer editorial control
- [ ] **eCommerce** — Digital design asset store (templates, mockups)
- [ ] **Booking system** — Calendar-based project scheduling with Stripe deposits
- [ ] **Mobile App** — React Native portfolio showcase app
- [ ] **Team accounts** — Multi-user admin with role-based permissions

---

## Appendix — Key Decisions Log

| Decision | Rationale | Alternatives Considered |
|----------|-----------|------------------------|
| **Vite over CRA/Next** | Fastest dev server, native ESM, no lock-in | Next.js (overkill for SPA phase), CRA (deprecated) |
| **Styled Components over Tailwind** | Theming, dynamic props, no className pollution, editorial feel | Tailwind (great but less suited to dynamic, design-system-driven UI) |
| **GSAP + Lenis + Framer** | Each excels in its domain; they compose cleanly | Anime.js (less powerful), Motion One (smaller ecosystem) |
| **Zustand over Redux** | Zero boilerplate, tiny bundle, sufficient for UI state | Redux Toolkit (overkill), Context API (performance) |
| **PostgreSQL over MongoDB** | Relational data model, ACID compliance, Prisma DX | MongoDB (looser schema not needed here) |
| **Bull over native cron** | Persistent, retryable, monitorable async jobs | node-cron (no persistence/retry), SQS (more complex) |
| **Prisma over raw SQL/Knex** | Type-safe queries, auto-migrations, excellent DX | Knex (more verbose), TypeORM (more magic) |
| **Monorepo (pnpm workspaces)** | Shared types, single CI, atomic commits | Separate repos (harder to keep in sync) |

---

*Emnic Arts System Architecture · v1.0.0 · Maintained by Emmanuel Chanyenga*  
*Contact: emmanueltembochanyenga@gmail.com · +265 897 367 637 · Blantyre, Malawi*
