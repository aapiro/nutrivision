/**
 * Core Domain Types - Events & User Context
 * 
 * Types for domain events and user management
 */

// ============================================================================
// Domain Events
// ============================================================================

export interface EventMetadata {
  userId?: string
  correlationId: string
  causationId?: string
  timestamp: string // ISO8601
  source: string // service/component name
}

export interface DomainEvent<T = unknown> {
  eventId: string
  eventType: string
  aggregateId: string
  aggregateType: 'meal' | 'user' | 'feed_item' | 'report'
  payload: T
  metadata: EventMetadata
  occurredAt: string // ISO8601
  processedAt?: string // ISO8601
}

// ============================================================================
// Event Payloads
// ============================================================================

export interface MealImageCapturedPayload {
  imageId: string
  userId: string
  imageUrl: string
  thumbnailUrl: string
  metadata: {
    timestamp: string
    geolocation?: { latitude: number; longitude: number }
  }
}

export interface MealAnalysisStartedPayload {
  analysisId: string
  mealId: string
  imageId: string
  userId: string
  provider: string
  modelVersion: string
}

export interface MealAnalysisCompletedPayload {
  analysisId: string
  mealId: string
  confidence: number
  detectedItemsCount: number
  totalCalories: number
  latencyMs: number
}

export interface MealAnalysisFailedPayload {
  analysisId: string
  mealId: string
  error: {
    code: string
    message: string
  }
  retryCount: number
}

export interface MealConfirmedPayload {
  mealId: string
  userId: string
  nutrition: {
    calories: number
    protein: number
    carbs: number
    fat: number
  }
  consumedAt: string
  mealType: string
  manuallyAdjusted: boolean
}

export interface MealDiscardedPayload {
  mealId: string
  userId: string
  reason?: string
}

export interface MealSharedPayload {
  feedItemId: string
  mealId: string
  userId: string
  visibility: string
  hideNutrition: boolean
}

export interface ReportGenerationRequestedPayload {
  reportId: string
  userId: string
  reportType: string
  period: {
    start: string
    end: string
  }
}

export interface ReportGenerationCompletedPayload {
  reportId: string
  userId: string
  healthScore: number
  recommendationsCount: number
  tokensUsed: number
  latencyMs: number
}

export interface UserRegisteredPayload {
  userId: string
  email: string
  displayName: string
  provider?: string
}

export interface FeedItemLikedPayload {
  feedItemId: string
  userId: string
  authorId: string
}

// ============================================================================
// Event Types (constants)
// ============================================================================

export const EVENT_TYPES = {
  // Meal events
  MEAL_IMAGE_CAPTURED: 'meal.image.captured',
  MEAL_IMAGE_UPLOADED: 'meal.image.uploaded',
  MEAL_IMAGE_UPLOAD_FAILED: 'meal.image.upload.failed',
  MEAL_ANALYSIS_STARTED: 'meal.analysis.started',
  MEAL_ANALYSIS_COMPLETED: 'meal.analysis.completed',
  MEAL_ANALYSIS_FAILED: 'meal.analysis.failed',
  MEAL_ANALYSIS_LOW_CONFIDENCE: 'meal.analysis.low_confidence',
  MEAL_CONFIRMED: 'meal.confirmed',
  MEAL_DISCARDED: 'meal.discarded',
  MEAL_MANUALLY_ADJUSTED: 'meal.manually_adjusted',
  MEAL_SHARED: 'meal.shared',
  MEAL_UNSHARED: 'meal.unshared',
  
  // User events
  USER_REGISTERED: 'user.registered',
  USER_EMAIL_VERIFIED: 'user.email_verified',
  USER_PROFILE_UPDATED: 'user.profile_updated',
  USER_LOGGED_IN: 'user.logged_in',
  USER_LOGGED_OUT: 'user.logged_out',
  
  // Feed events
  FEED_VIEWED: 'feed.viewed',
  FEED_ITEM_LIKED: 'feed.item.liked',
  FEED_ITEM_UNLIKED: 'feed.item.unliked',
  
  // Report events
  REPORT_GENERATION_REQUESTED: 'report.generation.requested',
  REPORT_GENERATION_COMPLETED: 'report.generation.completed',
  REPORT_GENERATION_FAILED: 'report.generation.failed',
  REPORT_VIEWED: 'report.viewed',
  
  // Dashboard events
  DASHBOARD_VIEWED: 'dashboard.viewed',
  DASHBOARD_PERIOD_CHANGED: 'dashboard.period_changed',
  
  // Analytics events
  HISTORY_QUERIED: 'history.queried',
} as const

// ============================================================================
// User Types
// ============================================================================

export interface UserSettings {
  publicProfile: boolean
  shareByDefault: boolean
  notificationsEnabled: boolean
  language: 'en' | 'es'
  timezone: string
}

export interface User {
  userId: string
  email: string
  emailVerified: boolean
  displayName: string
  bio?: string
  avatarUrl?: string
  
  settings: UserSettings
  nutritionGoals?: {
    dailyCalorieTarget?: number
    macroTargets?: {
      protein: number
      carbs: number
      fat: number
    }
  }
  
  metadata: {
    createdAt: string // ISO8601
    lastLoginAt?: string // ISO8601
    timezone: string
  }
}

export interface SignUpInput {
  email: string
  password?: string // if not OAuth
  displayName: string
  agreedToTerms: boolean
  agreedToPrivacyPolicy: boolean
}

export interface UserProfile {
  userId: string
  email: string // only for owner
  displayName: string
  bio?: string
  avatarUrl?: string
  publicProfile: boolean
  
  stats: {
    totalMeals: number
    memberSince: string // ISO8601
    currentStreak: number
  }
  
  nutritionGoals?: {
    dailyCalorieTarget?: number
    macroTargets?: {
      protein: number
      carbs: number
      fat: number
    }
  }
  
  createdAt: string // ISO8601
}

// ============================================================================
// Result Type (for error handling)
// ============================================================================

export type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E }

// ============================================================================
// Common Types
// ============================================================================

export interface Pagination {
  page: number
  pageSize: number
  total: number
  hasMore: boolean
}

export interface PaginatedResponse<T> {
  items: T[]
  pagination: Pagination
}

export interface CursorPagination {
  cursor?: string
  limit: number
}

export interface CursorPaginatedResponse<T> {
  items: T[]
  nextCursor?: string
  hasMore: boolean
}

// ============================================================================
// API Response Wrapper
// ============================================================================

export interface APIResponse<T> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
    details?: unknown
  }
  metadata?: {
    requestId: string
    timestamp: string
  }
}

// ============================================================================
// Validation Types
// ============================================================================

export interface ValidationError {
  field: string
  message: string
  code: string
}

export interface ValidationResult {
  valid: boolean
  errors: ValidationError[]
}
