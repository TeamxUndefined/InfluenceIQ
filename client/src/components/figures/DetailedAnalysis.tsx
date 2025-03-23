import { DetailedScoreBreakdown } from "@shared/types";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Shield, Clock, Heart } from "lucide-react";

interface DetailedAnalysisProps {
  detailedScores: DetailedScoreBreakdown;
  isDemo?: boolean;
}

const DetailedAnalysis = ({ detailedScores, isDemo = false }: DetailedAnalysisProps) => {
  return (
    <div className="px-6 py-6">
      <h2 className="text-lg font-medium text-neutral-900 mb-4">Detailed Analysis</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Credibility Factors */}
        <div className="bg-neutral-50 rounded-lg p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-success-50 flex items-center justify-center">
              <Shield className="h-5 w-5 text-success-500" />
            </div>
            <h3 className="ml-3 text-lg font-medium text-neutral-900">Credibility Factors</h3>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Source reliability</span>
              <span className="text-sm font-medium text-neutral-900">{detailedScores.credibility.sourceReliability}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Factual accuracy</span>
              <span className="text-sm font-medium text-neutral-900">{detailedScores.credibility.factualAccuracy}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Consistency</span>
              <span className="text-sm font-medium text-neutral-900">{detailedScores.credibility.consistency}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Educational background</span>
              <span className="text-sm font-medium text-neutral-900">{detailedScores.credibility.educationalBackground}%</span>
            </div>
          </div>
        </div>
        
        {/* Longevity Factors */}
        <div className="bg-neutral-50 rounded-lg p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary-50 flex items-center justify-center">
              <Clock className="h-5 w-5 text-secondary-500" />
            </div>
            <h3 className="ml-3 text-lg font-medium text-neutral-900">Longevity Factors</h3>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Career duration</span>
              <span className="text-sm font-medium text-neutral-900">{detailedScores.longevity.careerDuration}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Impact sustainability</span>
              <span className="text-sm font-medium text-neutral-900">{detailedScores.longevity.impactSustainability}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Milestone achievements</span>
              <span className="text-sm font-medium text-neutral-900">{detailedScores.longevity.milestoneAchievements}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Industry relevance</span>
              <span className="text-sm font-medium text-neutral-900">{detailedScores.longevity.industryRelevance}%</span>
            </div>
          </div>
        </div>
        
        {/* Engagement Factors */}
        <div className="bg-neutral-50 rounded-lg p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent-50 flex items-center justify-center">
              <Heart className="h-5 w-5 text-accent-500" />
            </div>
            <h3 className="ml-3 text-lg font-medium text-neutral-900">Engagement Factors</h3>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Audience interaction</span>
              <span className="text-sm font-medium text-neutral-900">{detailedScores.engagement.audienceInteraction}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Media mentions</span>
              <span className="text-sm font-medium text-neutral-900">{detailedScores.engagement.mediaMentions}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Online presence</span>
              <span className="text-sm font-medium text-neutral-900">{detailedScores.engagement.onlinePresence}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-neutral-600">Community impact</span>
              <span className="text-sm font-medium text-neutral-900">{detailedScores.engagement.communityImpact}%</span>
            </div>
          </div>
        </div>
      </div>
      
      {isDemo && (
        <Alert className="mt-4 bg-primary-50 text-primary-700 border-primary-100">
          <AlertCircle className="h-4 w-4 text-primary-500" />
          <AlertDescription className="text-primary-700">
            <h3 className="text-sm font-medium text-primary-800">Demo Data Notice</h3>
            <p>This profile shows demo data for demonstration purposes. In a live environment, this would display real-time data from multiple sources like Wikipedia and social platforms.</p>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};

export default DetailedAnalysis;
