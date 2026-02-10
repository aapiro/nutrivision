/**
 * Core Domain Types - Social Context
 * 
 * Types for feed, sharing, and social interactions
 */

import { NutritionSummary } from './nutrition'

// ============================================================================
// Feed Item
// ============================================================================

export interface ShareMealInput {
  mealId: string
  visibility: 'public' | 'followers' // MVP: only public
  caption?: string
  hideNutrition?: boolean
}

export interface FeedItem {
  feedItemId: string
  userId: string
  userDisplayName: string
  userAvatarUrl?: string
  
  mealId: string
  imageUrl: string
  thumbnailUrl: string
  caption?: string
  nutrition?: NutritionSummary
  
  sharedAt: string // ISO8601
  
  // Engagement metrics
  reactions: {
    likes: number
    // future: comments, saves
  }
  
  // User state (if authenticated)
  userHasLiked: boolean
}

// ============================================================================
// Feed Query & Response
// ============================================================================

export interface FeedFilters {
  mealType?: Array<'breakfast' | 'lunch' | 'dinner' | 'snack'>
  minHealthScore?: number
  userId?: string // filter to specific user
}

export interface FeedQuery {
  userId?: string // for filtering to specific user's feed
  pagination: {
    cursor?: string
    limit: number // max 50
  }
  filters?: FeedFilters
}

export interface FeedResponse {
  items: FeedItem[]
  nextCursor?: string
  hasMore: boolean
  total?: number
}

// ============================================================================
// Reactions
// ============================================================================

export type ReactionType = 'like'
// Future: 'love' | 'inspiring' | 'healthy' | 'tasty'

export interface Reaction {
  reactionId: string
  feedItemId: string
  userId: string
  type: ReactionType
  createdAt: string // ISO8601
}

export interface ReactionInput {
  feedItemId: string
  type: ReactionType
}

// ============================================================================
// User Profile (Public)
// ============================================================================

export interface PublicProfile {
  userId: string
  displayName: string
  bio?: string
  avatarUrl?: string
  
  stats: {
    totalMeals: number
    memberSince: string // ISO8601
    currentStreak: number
    // future: followers, following
  }
  
  isFollowing?: boolean // if current user is authenticated
}

export interface ProfileUpdate {
  displayName?: string
  bio?: string
  avatarImageId?: string
  publicProfile?: boolean
}

// ============================================================================
// Social Stats
// ============================================================================

export interface UserSocialStats {
  totalSharedMeals: number
  totalLikesReceived: number
  totalLikesGiven: number
  // future: totalComments, totalFollowers, totalFollowing
}

export interface TrendingMeal {
  feedItemId: string
  mealId: string
  imageUrl: string
  likesCount: number
  sharedAt: string // ISO8601
  trend: 'rising' | 'hot' | 'top'
}

// ============================================================================
// Sharing Settings
// ============================================================================

export interface SharingSettings {
  shareByDefault: boolean
  defaultVisibility: 'public' | 'followers'
  hideNutritionByDefault: boolean
  allowComments: boolean // future
  allowSaves: boolean // future
}

// ============================================================================
// Errors
// ============================================================================

export type ShareError = 
  | 'MealNotFound'
  | 'MealNotConfirmed'
  | 'AlreadyShared'
  | 'UnauthorizedToUnshare'
  | 'InvalidVisibility'

export type FeedError = 
  | 'InvalidCursor'
  | 'InvalidFilters'
  | 'RateLimitExceeded'

export type ReactionError = 
  | 'FeedItemNotFound'
  | 'AlreadyReacted'
  | 'InvalidReactionType'
