/**
 * Application Constants
 * 
 * Single source of truth for configuration values,
 * limits, and business rules.
 */

// ============================================================================
// Image Upload Constraints
// ============================================================================

export const IMAGE_UPLOAD = {
  MAX_SIZE_MB: 10,
  MAX_SIZE_BYTES: 10 * 1024 * 1024,
  ALLOWED_FORMATS: ['image/jpeg', 'image/png', 'image/webp'] as const,
  MAX_DIMENSION: 1920, // px
  THUMBNAIL_SIZE: 400, // px
  QUALITY: {
    ORIGINAL: 0.9,
    THUMBNAIL: 0.8,
  },
  TTL_UNCONFIRMED_DAYS: 90,
} as const

// ============================================================================
// AI Analysis Configuration
// ============================================================================

export const AI_ANALYSIS = {
  TIMEOUT_MS: 30000, // 30 seconds
  MAX_RETRIES: 3,
  RETRY_DELAY_MS: 1000,
  CONFIDENCE_THRESHOLD: {
    HIGH: 80,
    MEDIUM: 50,
    LOW: 0,
  },
  MAX_DETECTED_ITEMS: 20,
  CALORIE_ROUNDING: 10, // round to nearest 10 calories
} as const

export const AI_PROVIDERS = {
  OPENAI: 'openai',
  ANTHROPIC: 'anthropic',
  GOOGLE: 'google',
  LOCAL: 'local',
} as const

export const AI_MODELS = {
  OPENAI_VISION: 'gpt-4-vision-preview',
  OPENAI_TEXT: 'gpt-4-turbo-preview',
  ANTHROPIC_VISION: 'claude-3-sonnet-20240229',
  ANTHROPIC_TEXT: 'claude-3-sonnet-20240229',
} as const

// ============================================================================
// Nutrition Data
// ============================================================================

export const MACRO_TARGETS = {
  PROTEIN_PERCENT: 30,
  CARBS_PERCENT: 40,
  FAT_PERCENT: 30,
} as const

export const MEAL_TYPES = {
  BREAKFAST: 'breakfast',
  LUNCH: 'lunch',
  DINNER: 'dinner',
  SNACK: 'snack',
} as const

export const FOOD_CATEGORIES = {
  VEGETABLE: 'vegetable',
  FRUIT: 'fruit',
  PROTEIN: 'protein',
  GRAIN: 'grain',
  DAIRY: 'dairy',
  FAT: 'fat',
  BEVERAGE: 'beverage',
  DESSERT: 'dessert',
  PROCESSED: 'processed',
  MIXED: 'mixed',
  OTHER: 'other',
} as const

// ============================================================================
// Rate Limiting
// ============================================================================

export const RATE_LIMITS = {
  ANALYSIS_PER_DAY: 50,
  UPLOADS_PER_HOUR: 100,
  API_REQUESTS_PER_MINUTE: 60,
  FEED_QUERIES_PER_MINUTE: 20,
} as const

// ============================================================================
// Pagination
// ============================================================================

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
  FEED_PAGE_SIZE: 50,
  HISTORY_PAGE_SIZE: 30,
} as const

// ============================================================================
// Date Ranges
// ============================================================================

export const DATE_RANGES = {
  MAX_QUERY_DAYS: 365,
  DAILY_SUMMARY_CACHE_HOURS: 1,
  WEEKLY_SUMMARY_CACHE_HOURS: 6,
  REPORT_MIN_MEALS: 14,
  STREAK_FORGIVENESS_DAYS: 3,
} as const

// ============================================================================
// Dashboard & Reports
// ============================================================================

export const DASHBOARD = {
  MIN_MEALS_FOR_TRENDS: 3,
  CACHE_TTL_MINUTES: 60,
  INSIGHTS_MAX_COUNT: 5,
} as const

export const REPORT = {
  WEEKLY_LOOKBACK_DAYS: 7,
  MONTHLY_LOOKBACK_DAYS: 30,
  MIN_MEALS_REQUIRED: 14,
  MAX_RECOMMENDATIONS: 5,
  CACHE_TTL_HOURS: 24,
} as const

// ============================================================================
// Health Score Weights
// ============================================================================

export const HEALTH_SCORE_WEIGHTS = {
  VARIETY: 25,
  BALANCE: 30,
  CONSISTENCY: 25,
  PORTION_CONTROL: 20,
} as const

// ============================================================================
// Consistency Score Calculation
// ============================================================================

export const CONSISTENCY_SCORE = {
  EXPECTED_MEALS_PER_DAY: 3,
  REGISTRATION_WEIGHT: 40,
  VARIETY_WEIGHT: 30,
  BALANCE_WEIGHT: 30,
} as const

// ============================================================================
// Social Feed
// ============================================================================

export const FEED = {
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 50,
  CACHE_TTL_MINUTES: 5,
  WATERMARK_OPACITY: 0.3,
} as const

// ============================================================================
// Streaks
// ============================================================================

export const STREAKS = {
  FORGIVENESS_WINDOW_DAYS: 3,
  FORGIVENESS_MAX_USES: 1,
  FORGIVENESS_COOLDOWN_DAYS: 7,
} as const

// ============================================================================
// Feature Flags (Default Values)
// ============================================================================

export const FEATURE_FLAGS = {
  ENABLE_AI_ANALYSIS: true,
  ENABLE_SOCIAL_FEED: true,
  ENABLE_AI_REPORTS: true,
  ENABLE_AGENTS: false,
  ENABLE_BENCHMARKING: false,
  ENABLE_EXPORT: false,
} as const

// ============================================================================
// Error Messages
// ============================================================================

export const ERROR_MESSAGES = {
  // Image Upload
  IMAGE_TOO_LARGE: `Image size exceeds ${IMAGE_UPLOAD.MAX_SIZE_MB}MB limit`,
  INVALID_IMAGE_FORMAT: 'Invalid image format. Use JPEG, PNG, or WebP',
  CAMERA_ACCESS_DENIED: 'Camera access denied. Please enable in settings',
  
  // AI Analysis
  AI_SERVICE_UNAVAILABLE: 'AI service is temporarily unavailable',
  IMAGE_QUALITY_TOO_LOW: 'Image quality too low for accurate analysis',
  NO_FOOD_DETECTED: 'No food detected in image. Try a clearer photo',
  ANALYSIS_TIMEOUT: 'Analysis timed out. Please try again',
  
  // Meal
  MEAL_NOT_FOUND: 'Meal not found',
  MEAL_ALREADY_CONFIRMED: 'Meal already confirmed',
  UNAUTHORIZED_ACCESS: 'Unauthorized access',
  
  // General
  NETWORK_ERROR: 'Network error. Please check your connection',
  UNKNOWN_ERROR: 'An unexpected error occurred',
  RATE_LIMIT_EXCEEDED: 'Rate limit exceeded. Please try again later',
} as const

// ============================================================================
// Success Messages
// ============================================================================

export const SUCCESS_MESSAGES = {
  MEAL_CONFIRMED: 'Meal confirmed successfully',
  MEAL_SHARED: 'Meal shared to feed',
  PROFILE_UPDATED: 'Profile updated successfully',
  REPORT_GENERATED: 'Report generated successfully',
} as const

// ============================================================================
// Validation Rules
// ============================================================================

export const VALIDATION = {
  DISPLAY_NAME_MIN_LENGTH: 3,
  DISPLAY_NAME_MAX_LENGTH: 30,
  BIO_MAX_LENGTH: 200,
  CAPTION_MAX_LENGTH: 280,
  PASSWORD_MIN_LENGTH: 8,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
} as const

// ============================================================================
// Cache Keys
// ============================================================================

export const CACHE_KEYS = {
  USER_PROFILE: (userId: string) => `user:profile:${userId}`,
  DAILY_SUMMARY: (userId: string, date: string) => `summary:daily:${userId}:${date}`,
  WEEKLY_SUMMARY: (userId: string, weekStart: string) => `summary:weekly:${userId}:${weekStart}`,
  FEED: (cursor?: string) => `feed:public:${cursor || 'initial'}`,
  USER_MEALS: (userId: string, page: number) => `meals:${userId}:${page}`,
} as const

// ============================================================================
// API Routes
// ============================================================================

export const API_ROUTES = {
  MEALS: '/api/meals',
  ANALYSIS: '/api/ai/analyze',
  REPORTS: '/api/reports',
  FEED: '/api/feed',
  USERS: '/api/users',
  UPLOAD: '/api/upload',
} as const
