import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUp } from "lucide-react";
import { PublicFigureWithRelations } from "@shared/types";

interface TrendingFigureCardProps {
  figure: PublicFigureWithRelations;
}

const TrendingFigureCard = ({ figure }: TrendingFigureCardProps) => {
  return (
    <Card className="flex flex-col rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:translate-y-[-4px]">
      <div className="flex-shrink-0">
        <img 
          className="h-48 w-full object-cover" 
          src={figure.profileImage} 
          alt={`${figure.name} profile`} 
        />
      </div>
      <CardContent className="flex-1 bg-white p-6 flex flex-col justify-between">
        <div className="flex-1">
          <div className="flex items-center">
            <p className="text-sm font-medium text-primary-500">{figure.industry}</p>
            {figure.trendPercentage && (
              <Badge variant="outline" className="ml-2 bg-success-50 text-success-500 border-success-100">
                <ArrowUp className="h-3 w-3 mr-1" />
                <span>{figure.trendPercentage}%</span>
              </Badge>
            )}
          </div>
          <Link href={`/profile/${figure.id}`}>
            <a className="block mt-2">
              <p className="text-xl font-semibold text-neutral-900">{figure.name}</p>
            </a>
          </Link>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="text-center">
              <div className="text-lg font-semibold text-neutral-900">{figure.credibilityScore}</div>
              <p className="text-xs text-neutral-500">Credibility</p>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-neutral-900">{figure.longevityScore}</div>
              <p className="text-xs text-neutral-500">Longevity</p>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-neutral-900">{figure.engagementScore}</div>
              <p className="text-xs text-neutral-500">Engagement</p>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <Link href={`/profile/${figure.id}`}>
            <a className="text-sm font-medium text-primary-500 hover:text-primary-600 flex items-center">
              View detailed profile
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default TrendingFigureCard;
