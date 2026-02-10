/**
 * Core Domain Types - Nutrition Context
 * 
 * These types define the contracts for the nutrition domain,
 * following Spec Driven Development principles.
 */

// ============================================================================
// Food & Nutrition Types
// ============================================================================

export type FoodCategory = 
  | 'vegetable'
  | 'fruit'
  | 'protein'
  | 'grain'
  | 'dairy'
  | 'fat'
  | 'beverage'
  | 'dessert'
  | 'processed'
  | 'mixed'
  | 'other'

export interface PortionSize {
  size: string // '1 cup', '100g', '1 piece'
  unit: 'g' | 'ml' | 'oz' | 'cup' | 'tbsp' | 'piece' | 'serving'
  quantity: number
}

export interface NutritionDetail {
  calories: number
  protein: number // grams
  carbs: number // grams
  fat: number // grams
  fiber?: number // grams
  sugar?: number // grams
  sodium?: number // mg
  saturatedFat?: number // grams
  cholesterol?: number // mg
  
  // Micronutrients (optional, future)
  vitamins?: Array<{
    name: string
    amount: number
    unit: string
    dailyValuePercent?: number
  }>
  minerals?: Array<{
    name: string
    amount: number
    unit: string
    dailyValuePercent?: number
  }>
}

export interface NutritionSummary {
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber?: number
  sugar?: number
  sodium?: number
  confidenceLevel: 'high' | 'medium' | 'low'
}

export interface MacroDistribution {
  proteinPercent: number // 0-100
  carbsPercent: number // 0-100
  fatPercent: number // 0-100
}

// ============================================================================
// Food Item (Detected by AI)
// ============================================================================

export interface BoundingBox {
  x: number
  y: number
  width: number
  height: number
}

export interface FoodItem {
  foodItemId: string
  name: string
  confidence: number // 0-100
  category: FoodCategory
  portion: PortionSize
  nutrition: NutritionDetail
  boundingBox?: BoundingBox
}

// ============================================================================
// Meal Types
// ============================================================================

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'

export type MealStatus = 
  | 'pending_analysis'
  | 'analyzed'
  | 'confirmed'
  | 'discarded'

export interface ManualAdjustment {
  portionMultiplier?: number // 0.25 - 3.0
  customCalories?: number
  notes?: string
  editedFields?: string[]
}

export interface Meal {
  mealId: string
  userId: string
  imageId: string
  imageUrl: string
  thumbnailUrl: string
  analysisId?: string
  
  consumedAt: string // ISO8601
  mealType: MealType
  status: MealStatus
  
  nutrition?: NutritionSummary
  manualAdjustments?: ManualAdjustment
  
  shared: boolean
  sharedAt?: string // ISO8601
  
  source: 'camera' | 'manual' | 'import'
  createdAt: string // ISO8601
  updatedAt: string // ISO8601
}

// ============================================================================
// Nutritional Analysis
// ============================================================================

export type AnalysisStatus = 'pending' | 'in_progress' | 'completed' | 'failed'

export type QualityFlag = 
  | 'LOW_IMAGE_QUALITY'
  | 'COMPLEX_MEAL'
  | 'PROCESSED_FOOD'
  | 'PORTION_UNCERTAIN'
  | 'MIXED_CUISINE'
  | 'NO_FOOD_DETECTED'

export interface NutritionalAnalysis {
  analysisId: string
  mealId: string
  imageId: string
  
  status: AnalysisStatus
  
  // Results
  detectedItems: FoodItem[]
  totalNutrition: NutritionSummary
  estimatedPortion: PortionSize
  confidence: number // 0-100 overall confidence
  warnings: string[]
  qualityFlags: QualityFlag[]
  
  // AI Metadata
  provider: 'openai' | 'anthropic' | 'google' | 'local'
  modelVersion: string
  promptVersion: string
  tokensUsed: number
  latencyMs: number
  
  // Timestamps
  requestedAt: string // ISO8601
  startedAt?: string // ISO8601
  completedAt?: string // ISO8601
  
  // Error info
  error?: {
    code: string
    message: string
    retryCount: number
  }
}

// ============================================================================
// Meal Confirmation
// ============================================================================

export interface MealConfirmationInput {
  analysisId: string
  action: 'accept' | 'discard'
  manualAdjustments?: {
    portionMultiplier?: number
    notes?: string
    customCalories?: number
    editedItems?: Array<{
      foodItemId: string
      newPortion?: PortionSize
      newNutrition?: NutritionDetail
    }>
  }
  consumedAt?: string // ISO8601, if different from analysis time
  mealType?: MealType
}

export interface ConfirmedMeal extends Meal {
  status: 'confirmed'
  nutrition: NutritionSummary
}

// ============================================================================
// Image Upload
// ============================================================================

export interface ImageMetadata {
  timestamp: string // ISO8601
  geolocation?: {
    latitude: number
    longitude: number
  }
  note?: string
  deviceInfo?: {
    model: string
    os: string
  }
}

export interface ImageUploadResult {
  imageId: string
  imageUrl: string
  thumbnailUrl: string
  uploadedAt: string // ISO8601
  metadata: ImageMetadata
}

// ============================================================================
// Nutrition Goals
// ============================================================================

export interface NutritionGoals {
  dailyCalorieTarget?: number
  macroTargets?: {
    protein: number // grams
    carbs: number // grams
    fat: number // grams
  }
  customGoals?: Array<{
    name: string
    target: number
    unit: string
  }>
}

// ============================================================================
// Error Types
// ============================================================================

export type MealError = 
  | 'AnalysisNotFound'
  | 'AlreadyConfirmed'
  | 'InvalidTimestamp'
  | 'UnauthorizedAccess'
  | 'MealNotFound'
  | 'MealNotConfirmed'

export type AIError = 
  | 'AIServiceUnavailable'
  | 'ImageQualityTooLow'
  | 'NoFoodDetected'
  | 'AnalysisTimeout'
  | 'ModelVersionDeprecated'
  | 'RateLimitExceeded'

export type ImageUploadError = 
  | 'CameraAccessDenied'
  | 'ImageTooLarge'
  | 'InvalidImageFormat'
  | 'UploadNetworkError'
  | 'StorageQuotaExceeded'
