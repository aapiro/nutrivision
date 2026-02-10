# NutriVision MVP

> AI-powered nutrition tracking PWA built with Next.js 15

## 🎯 Project Overview

NutriVision is a Progressive Web App that allows users to track their nutrition by simply taking photos of their meals. Using advanced AI models, it automatically identifies foods and estimates nutritional values, making healthy eating tracking effortless.

## 🏗️ Architecture

This project follows **Spec Driven Development (SDD)** principles with a clear separation of concerns:

- **Bounded Contexts**: Nutrition, Social, Analytics, AI Services, User
- **Event-Driven**: Asynchronous communication between contexts
- **AI-Agnostic**: Abstraction layer supporting multiple AI providers
- **Mobile-First**: PWA with offline capabilities

## 🚀 Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Auth**: NextAuth.js v5
- **AI**: OpenAI GPT-4 Vision, Anthropic Claude (fallback)
- **Storage**: Cloudflare R2 / S3-compatible
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
nutrivision/
├── app/                    # Next.js 15 App Router
│   ├── (auth)/            # Authentication routes
│   ├── (dashboard)/       # Protected dashboard routes
│   └── api/               # API routes
├── components/            # React components
│   ├── meal/             # Meal-related components
│   ├── analytics/        # Analytics & charts
│   ├── social/           # Feed & social features
│   ├── auth/             # Authentication UI
│   └── ui/               # Reusable UI components
├── lib/                   # Core business logic
│   ├── services/         # Service layer (Meal, User, AI, etc.)
│   ├── events/           # Domain event system
│   ├── agents/           # AI agents (future)
│   ├── api-client/       # API client utilities
│   ├── hooks/            # React hooks
│   └── utils/            # Helper functions
├── types/                 # TypeScript type definitions
│   ├── nutrition.ts      # Nutrition domain types
│   ├── analytics.ts      # Analytics & reports types
│   ├── social.ts         # Social context types
│   └── events.ts         # Event & user types
├── prisma/               # Database schema & migrations
│   └── schema.prisma     # Prisma schema definition
└── public/               # Static assets
```

## 🛠️ Getting Started

### Prerequisites

- Node.js >= 20.0.0
- PostgreSQL database (local or hosted - Supabase/Neon recommended)
- OpenAI API key

### Installation

1. **Clone the repository** (or use this codebase)

2. **Install dependencies**:
```bash
npm install
```

3. **Set up environment variables**:
```bash
cp .env.example .env
```

Edit `.env` with your actual values:
- `DATABASE_URL`: Your PostgreSQL connection string
- `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
- `OPENAI_API_KEY`: Your OpenAI API key
- Configure OAuth providers (Google, Apple)

4. **Initialize database**:
```bash
npm run db:push
```

5. **Run development server**:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📋 Development Workflow

### Database Changes

```bash
# Generate Prisma Client after schema changes
npm run db:generate

# Push schema changes to database (development)
npm run db:push

# Create and run migrations (production)
npm run db:migrate

# Open Prisma Studio (database GUI)
npm run db:studio
```

### Code Quality

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format
```

## 🎨 Key Features (MVP)

### Core Functionality
- ✅ Photo capture from mobile camera
- ✅ AI-powered food recognition and nutritional analysis
- ✅ Meal confirmation and manual adjustments
- ✅ Personal meal history
- ✅ Daily/Weekly/Monthly dashboards
- ✅ AI-generated nutrition reports
- ✅ Public feed for sharing meals

### Technical Features
- ✅ PWA with offline support
- ✅ Authentication (Email/Password + OAuth)
- ✅ Image optimization and CDN delivery
- ✅ Event-driven architecture
- ✅ Structured logging and observability
- ✅ Rate limiting
- ✅ Error handling and retries

## 🔐 Security & Privacy

- GDPR-compliant data handling
- End-to-end encryption for sensitive data
- Granular privacy controls
- User data deletion (right to be forgotten)
- No sharing of personal health data without consent

## 📊 Database Schema

See `prisma/schema.prisma` for the complete database schema. Key entities:

- **User**: Authentication and profile
- **Meal**: Meal records with nutrition data
- **NutritionalAnalysis**: AI analysis results
- **FoodItem**: Detected food items
- **DailySummary**: Aggregated daily nutrition
- **AIReport**: AI-generated reports
- **FeedItem**: Social feed posts
- **DomainEvent**: Event sourcing log

## 🤖 AI Integration

The system supports multiple AI providers through an abstraction layer:

- **Primary**: OpenAI GPT-4 Vision
- **Fallback**: Anthropic Claude 4 Sonnet
- **Future**: Google Gemini, local models

AI is used for:
1. Food identification from images
2. Nutritional value estimation
3. Report generation with insights
4. Pattern detection (future)

## 🚦 Roadmap

### MVP (Current) - Month 1-3
- Core meal tracking and analysis
- Basic dashboard and reports
- Simple social feed

### V1 - Month 4-6
- Streaks and gamification
- Advanced manual corrections
- Data export
- Premium tier

### V2 - Month 7-12
- AI agents (Nutritionist, Coach, Pattern Detection)
- Habit prediction
- Wearable integrations
- Multi-language support

### V3 - Year 2
- Communities and groups
- Public API
- Marketplace features
- Enterprise offerings

## 🧪 Testing

```bash
# Unit tests
npm test

# E2E tests
npm run test:e2e

# Coverage
npm run test:coverage
```

## 📝 Contributing

This is currently a closed MVP development. For questions or suggestions, please contact the development team.

## 📄 License

Proprietary - All rights reserved

## 🙏 Acknowledgments

Built following Spec Driven Development principles with a focus on:
- Clean architecture
- Domain-driven design
- Event sourcing
- AI-first product thinking

---

**Status**: 🚧 MVP Development Phase

**Last Updated**: February 2026
