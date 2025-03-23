// Extended types for use throughout the application

export interface SocialProfile {
  platform: string;
  handle: string;
  followers: string;
  url: string;
  icon: string;
}

export interface DetailedScoreBreakdown {
  credibility: {
    sourceReliability: number;
    factualAccuracy: number;
    consistency: number;
    educationalBackground: number;
  };
  longevity: {
    careerDuration: number;
    impactSustainability: number;
    milestoneAchievements: number;
    industryRelevance: number;
  };
  engagement: {
    audienceInteraction: number;
    mediaMentions: number;
    onlinePresence: number;
    communityImpact: number;
  };
}

export interface SimilarFigure {
  id: number;
  name: string;
  industry: string;
  score: number;
  profileImage: string;
}

export interface PublicFigureWithRelations {
  id: number;
  name: string;
  industry: string;
  secondaryIndustry?: string;
  overallScore: number;
  credibilityScore: number;
  longevityScore: number;
  engagementScore: number;
  isVerified: boolean;
  isTrending: boolean;
  trendPercentage?: number;
  profileImage: string;
  detailedScores: DetailedScoreBreakdown;
  socialProfiles: SocialProfile[];
  rank?: string;
  similarFigures?: SimilarFigure[];
}

export type SortOption = 
  | "overallScore" 
  | "credibilityScore" 
  | "longevityScore" 
  | "engagementScore" 
  | "name";

export interface SearchOptions {
  query?: string;
  industryId?: number;
  trendingOnly?: boolean;
  verifiedOnly?: boolean;
  sortBy?: SortOption;
  page?: number;
  limit?: number;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ComparisonData {
  figure1: PublicFigureWithRelations;
  figure2: PublicFigureWithRelations;
  keyDifferences: string[];
}
