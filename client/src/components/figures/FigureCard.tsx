import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Check } from "lucide-react";
import { PublicFigureWithRelations } from "@shared/types";

interface FigureCardProps {
  figure: PublicFigureWithRelations;
  onCompare: (figureId: number) => void;
}

const FigureCard = ({ figure, onCompare }: FigureCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <Card
      className="overflow-hidden shadow-sm transition-all duration-300 hover:shadow-md"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center">
            <img
              className="h-10 w-10 rounded-full object-cover"
              src={figure.profileImage}
              alt={figure.name}
            />
            <div className="ml-3">
              <h3 className="text-lg font-medium text-neutral-900">{figure.name}</h3>
              <p className="text-sm text-neutral-500">{figure.industry}</p>
            </div>
          </div>
          <div className="flex items-center">
            {figure.isVerified && (
              <span className="text-primary-500 mr-1">
                <Check className="h-4 w-4" />
              </span>
            )}
            {figure.rank && (
              <span className="text-xs bg-primary-50 text-primary-700 py-1 px-2 rounded-full">
                {figure.rank}
              </span>
            )}
          </div>
        </div>
        
        <div className="mt-4">
          <div className="flex items-end justify-between">
            <div className="text-2xl font-bold text-neutral-900">{figure.overallScore}</div>
            <div className="text-sm text-neutral-500">Overall Score</div>
          </div>
          <Progress value={figure.overallScore} className="h-2.5 mt-1" />
        </div>
        
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="text-center">
            <div className="text-sm font-semibold text-neutral-900">{figure.credibilityScore}</div>
            <p className="text-xs text-neutral-500">Credibility</p>
          </div>
          <div className="text-center">
            <div className="text-sm font-semibold text-neutral-900">{figure.longevityScore}</div>
            <p className="text-xs text-neutral-500">Longevity</p>
          </div>
          <div className="text-center">
            <div className="text-sm font-semibold text-neutral-900">{figure.engagementScore}</div>
            <p className="text-xs text-neutral-500">Engagement</p>
          </div>
        </div>
        
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link href={`/profile/${figure.id}`}>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
            >
              View Profile
            </Button>
          </Link>
          <Button
            size="sm"
            className="w-full"
            onClick={() => onCompare(figure.id)}
          >
            Compare
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default FigureCard;
