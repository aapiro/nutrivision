/**
 * Core Domain Types - Analytics Context
 * 
 * Types for summaries, reports, and health metrics
 */

import { MacroDistribution, NutritionSummary } from './nutrition'

// ============================================================================
// History & Queries
// ============================================================================

export interface DateRange {
  from: string // ISO8601
  to: string // ISO8601
}

export interface HistoryQuery {
  userId: string
  dateRange: DateRange
  groupBy?: 'day' | 'week' | 'month'
  includeAggregations: boolean
  filters?: {
    mealTypes?: Array<'breakfast' | 'lunch' | 'dinner' | 'snack'>
    minCalories?: number
    maxCalories?: number
  }
  pagination?: {
    page: number
    pageSize: number
  }
}

export interface Streak {
  currentStreak: number // días consecutivos
  longestStreak: number
  lastActiveDate: string // ISO8601
}

export interface HistoryAggregations {
  totalMeals: number
  avgCaloriesPerDay: number
  totalCalories: number
  macroDistribution: MacroDistribution
  streaks: Streak
  topFoods?: Array<{
    name: string
    count: number
    totalCalories: number
  }>
}

// ============================================================================
// Daily Summary
// ============================================================================

export interface MealTypeBreakdown {
  breakfast?: NutritionSummary
  lunch?: NutritionSummary
  dinner?: NutritionSummary
  snack?: NutritionSummary
}

export interface HourlyBreakdown {
  hour: number // 0-23
  calories: number
  mealCount: number
}

export interface DailySummary {
  summaryId: string
  userId: string
  date: string // YYYY-MM-DD
  
  totals: {
    meals: number
    calories: number
    protein: number
    carbs: number
    fat: number
  }
  
  breakdown: {
    byMealType: MealTypeBreakdown
    byHour: HourlyBreakdown[]
  }
  
  goals?: {
    calorieGoal: number
    achieved: boolean
    percentComplete: number
  }
  
  calculatedAt: string // ISO8601
  version: number
}

// ============================================================================
// Weekly Summary
// ============================================================================

export interface TimeseriesPoint {
  date: string // YYYY-MM-DD
  value: number
}

export interface MacroTimeseriesPoint {
  date: string // YYYY-MM-DD
  protein: number
  carbs: number
  fat: number
}

export interface WeeklySummary {
  summaryId: string
  userId: string
  weekStart: string // YYYY-MM-DD (Monday)
  weekEnd: string // YYYY-MM-DD (Sunday)
  
  totals: NutritionSummary
  avgPerDay: NutritionSummary
  
  trends: {
    caloriesTimeseries: TimeseriesPoint[]
    macrosTimeseries: MacroTimeseriesPoint[]
  }
  
  insights: {
    mostCommonMealTime: string
    topFoods: Array<{
      name: string
      frequency: number
    }>
    consistencyScore: number // 0-100
  }
  
  calculatedAt: string // ISO8601
}

// ============================================================================
// Dashboard
// ============================================================================

export type DashboardView = 'daily' | 'weekly' | 'monthly'

export interface DashboardRequest {
  userId: string
  view: DashboardView
  date?: string // ISO8601, defaults to today/this week/this month
}

export interface DashboardPeriod {
  start: string // ISO8601
  end: string // ISO8601
  type: DashboardView
}

export interface DashboardSummary {
  totalCalories: number
  avgCaloriesPerDay: number
  totalMeals: number
  macros: MacroDistribution
  topFoods: Array<{
    name: string
    count: number
  }>
  mealTypeDistribution: Array<{
    type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
    count: number
  }>
}

export interface DashboardTrends {
  caloriesTimeseries: TimeseriesPoint[]
  macrosTimeseries: MacroTimeseriesPoint[]
}

export interface DashboardData {
  period: DashboardPeriod
  summary: DashboardSummary
  trends: DashboardTrends
  goals?: {
    calorieGoal: number
    proteinGoal: number
    achieved: boolean
    percentComplete: number
  }
  insights: string[] // AI-generated insights
}

// ============================================================================
// Health Score
// ============================================================================

export interface HealthScoreBreakdown {
  variety: number // 0-100, diversity of foods
  balance: number // 0-100, macro balance
  consistency: number // 0-100, regular meal timing
  portionControl: number // 0-100, appropriate portions
}

export interface HealthScore {
  overall: number // 0-100
  breakdown: HealthScoreBreakdown
  explanation: string
  comparedTo: 'self_previous' | 'population_avg'
  percentile?: number // position vs other users (0-100)
}

// ============================================================================
// AI Reports
// ============================================================================

export type ReportType = 'weekly' | 'monthly'

export type PatternType = 'positive' | 'concern'

export type PatternFrequency = 'daily' | 'frequent' | 'occasional'

export interface NutritionPattern {
  type: PatternType
  description: string
  frequency: PatternFrequency
  affectedNutrients?: string[]
  confidence: number // 0-100
}

export type RecommendationPriority = 'high' | 'medium' | 'low'

export type RecommendationCategory = 'nutrition' | 'habit' | 'timing' | 'variety'

export interface Recommendation {
  priority: RecommendationPriority
  category: RecommendationCategory
  suggestion: string
  reasoning: string
  actionable: boolean
}

export interface ReportGenerationRequest {
  userId: string
  reportType: ReportType
  includeRecommendations: boolean
  includeHealthScore: boolean
  periodOverride?: DateRange
}

export interface AIGeneratedReport {
  reportId: string
  userId: string
  generatedAt: string // ISO8601
  
  period: {
    start: string // ISO8601
    end: string // ISO8601
  }
  
  summary: string // markdown narrative
  
  healthScore: HealthScore
  
  patterns: NutritionPattern[]
  
  recommendations: Recommendation[]
  
  // AI Metadata
  modelVersion: string
  confidence: number // 0-100
  tokensUsed: number
  
  // User feedback
  userFeedback?: {
    helpful: boolean
    rating: number // 1-5
    comments?: string
  }
}

// ============================================================================
// Consistency Score
// ============================================================================

export interface ConsistencyMetrics {
  registrationConsistency: number // 0-100
  varietyScore: number // 0-100
  balanceScore: number // 0-100
  timingConsistency: number // 0-100
}

export interface ConsistencyScore {
  overall: number // 0-100
  breakdown: ConsistencyMetrics
  streak: Streak
  trend: 'improving' | 'stable' | 'declining'
}

// ============================================================================
// Benchmarking
// ============================================================================

export interface Cohort {
  ageRange: string // '18-25', '26-35', etc.
  goal: 'weight_loss' | 'muscle_gain' | 'maintenance' | 'health'
  activityLevel: 'sedentary' | 'active' | 'very_active'
  n: number // number of users in cohort
}

export interface Percentiles {
  p25: number
  p50: number // median
  p75: number
  user: number // user's value
}

export interface BenchmarkMetrics {
  calories: Percentiles
  protein: Percentiles
  consistencyScore: Percentiles
  variety: Percentiles
}

export interface BenchmarkData {
  cohort: Cohort
  metrics: BenchmarkMetrics
  userPercentile: number // overall percentile 0-100
}

// ============================================================================
// Errors
// ============================================================================

export type QueryError = 
  | 'InvalidDateRange'
  | 'DateRangeTooLarge'
  | 'UnauthorizedAccess'
  | 'InsufficientData'

export type ReportError = 
  | 'InsufficientMealData'
  | 'AIGenerationTimeout'
  | 'AIServiceUnavailable'
  | 'InvalidPeriod'
