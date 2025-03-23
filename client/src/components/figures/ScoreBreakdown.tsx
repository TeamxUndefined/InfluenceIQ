import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Info, ArrowUp } from "lucide-react";
import CircularProgress from "@/components/ui/CircularProgress";
import { DetailedScoreBreakdown } from "@shared/types";

interface ScoreBreakdownProps {
  overallScore: number;
  credibilityScore: number;
  longevityScore: number;
  engagementScore: number;
  trendPercentage?: number;
}

const ScoreBreakdown = ({
  overallScore,
  credibilityScore,
  longevityScore,
  engagementScore,
  trendPercentage,
}: ScoreBreakdownProps) => {
  return (
    <div className="px-6 py-6 border-b border-neutral-200">
      <h2 className="text-lg font-medium text-neutral-900 mb-4">Overall Influence Score</h2>
      <div className="flex flex-col md:flex-row md:items-center">
        <div className="w-48 h-48 mx-auto md:mx-0">
          <CircularProgress 
            value={overallScore} 
            label={overallScore.toString()} 
            sublabel="out of 100" 
            size={160} 
            primaryColor="#3366FF"
          />
        </div>
        <div className="mt-6 md:mt-0 md:ml-8 flex-1">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center">
                  <span className="text-sm font-medium text-neutral-700">Credibility</span>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button className="ml-1 text-neutral-400 hover:text-neutral-500">
                          <Info className="h-4 w-4" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>Measures factual accuracy, source reliability, consistency, and expertise.</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <span className="text-sm font-medium text-neutral-900">{credibilityScore}/100</span>
              </div>
              <Progress 
                value={credibilityScore} 
                className="h-2" 
                indicatorClassName="bg-success-500"
              />
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center">
                  <span className="text-sm font-medium text-neutral-700">Longevity</span>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button className="ml-1 text-neutral-400 hover:text-neutral-500">
                          <Info className="h-4 w-4" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>Evaluates career duration, impact sustainability, milestone achievements, and industry relevance.</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <span className="text-sm font-medium text-neutral-900">{longevityScore}/100</span>
              </div>
              <Progress 
                value={longevityScore} 
                className="h-2" 
                indicatorClassName="bg-secondary-500"
              />
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center">
                  <span className="text-sm font-medium text-neutral-700">Engagement</span>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button className="ml-1 text-neutral-400 hover:text-neutral-500">
                          <Info className="h-4 w-4" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>Analyzes audience interaction quality, media mentions, online presence, and community impact.</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <span className="text-sm font-medium text-neutral-900">{engagementScore}/100</span>
              </div>
              <Progress 
                value={engagementScore} 
                className="h-2" 
                indicatorClassName="bg-accent-500"
              />
            </div>
          </div>
          
          {trendPercentage && (
            <div className="mt-4">
              <div className="flex items-center text-sm">
                <span className="flex items-center text-success-500 mr-2">
                  <ArrowUp className="h-4 w-4" />
                  <span className="ml-1">{trendPercentage}% increase</span>
                </span>
                <span className="text-neutral-500">in the last 6 months</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScoreBreakdown;
