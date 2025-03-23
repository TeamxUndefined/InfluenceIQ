import { useState, useEffect } from "react";
import { useRoute, Link, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Home, BarChart2, Share2, CheckCircle } from "lucide-react";
import { getPublicFigure } from "@/lib/api";
import ScoreBreakdown from "@/components/figures/ScoreBreakdown";
import DetailedAnalysis from "@/components/figures/DetailedAnalysis";
import SocialProfiles from "@/components/figures/SocialProfiles";
import ComparisonModal from "@/components/ui/ComparisonModal";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

const Profile = () => {
  const [, navigate] = useLocation();
  const [match, params] = useRoute("/profile/:id");
  const id = params?.id ? parseInt(params.id) : null;
  const { toast } = useToast();
  
  const [isComparing, setIsComparing] = useState(false);
  
  // Fetch public figure data
  const {
    data: figure,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: [`/api/figures/${id}`],
    queryFn: () => getPublicFigure(id as number),
    enabled: !!id,
  });
  
  // Share functionality
  const handleShare = () => {
    if (figure) {
      const shareUrl = `${window.location.origin}/profile/${figure.id}`;
      
      navigator.clipboard.writeText(shareUrl).then(() => {
        toast({
          title: "Link copied!",
          description: "Profile link has been copied to clipboard.",
        });
      }).catch(() => {
        toast({
          title: "Copy failed",
          description: "Please manually copy the URL from the address bar.",
          variant: "destructive",
        });
      });
    }
  };
  
  // Redirect if ID is invalid
  useEffect(() => {
    if (!match) {
      navigate("/dashboard");
    }
  }, [match, navigate]);
  
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="inline-block w-10 h-10 border-4 border-neutral-200 border-t-primary-500 rounded-full animate-spin"></div>
        <p className="mt-4 text-neutral-600">Loading profile data...</p>
      </div>
    );
  }
  
  if (isError || !figure) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Alert variant="destructive" className="max-w-xl mx-auto">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load profile. The figure may not exist or there was a connection issue.
          </AlertDescription>
        </Alert>
        <div className="text-center mt-8">
          <Button onClick={() => navigate("/dashboard")}>
            Return to Dashboard
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <>
      <div className="bg-white shadow">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Breadcrumb>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">
                <Home className="h-4 w-4" />
                <span className="sr-only">Home</span>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <span className="text-neutral-700">{figure.name}</span>
            </BreadcrumbItem>
          </Breadcrumb>
        </div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:flex lg:items-start lg:space-x-8">
          {/* Profile Information */}
          <div className="lg:flex-1">
            <div className="bg-white shadow rounded-lg overflow-hidden">
              {/* Profile Header */}
              <div className="px-6 py-5 border-b border-neutral-200">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center">
                    <img 
                      className="h-16 w-16 rounded-full object-cover border-2 border-primary-500" 
                      src={figure.profileImage} 
                      alt={figure.name} 
                    />
                    <div className="ml-4">
                      <h1 className="text-2xl font-bold text-neutral-900 flex items-center">
                        {figure.name}
                        {figure.isVerified && (
                          <CheckCircle className="h-5 w-5 text-primary-500 ml-2" />
                        )}
                      </h1>
                      <div className="flex items-center text-sm text-neutral-500 mt-1">
                        <Badge variant="secondary" className="mr-2">
                          {figure.industry}
                        </Badge>
                        {figure.secondaryIndustry && (
                          <Badge variant="secondary">
                            {figure.secondaryIndustry}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 sm:mt-0 flex space-x-3">
                    <Button 
                      variant="default" 
                      size="sm"
                      onClick={() => setIsComparing(true)}
                    >
                      <BarChart2 className="h-4 w-4 mr-1" />
                      Compare
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={handleShare}
                    >
                      <Share2 className="h-4 w-4 mr-1" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Overall Score */}
              <ScoreBreakdown
                overallScore={figure.overallScore}
                credibilityScore={figure.credibilityScore}
                longevityScore={figure.longevityScore}
                engagementScore={figure.engagementScore}
                trendPercentage={figure.trendPercentage}
              />
              
              {/* Detailed Analysis */}
              <DetailedAnalysis 
                detailedScores={figure.detailedScores}
                isDemo={true}
              />
            </div>
            
            {/* Social Profiles */}
            <SocialProfiles profiles={figure.socialProfiles} />
          </div>
          
          {/* Sidebar */}
          <div className="lg:w-80 mt-6 lg:mt-0">
            <div className="bg-white shadow rounded-lg p-6 sticky top-24">
              <h2 className="text-lg font-medium text-neutral-900 mb-4">Similar Figures</h2>
              <div className="space-y-4">
                {figure.similarFigures?.map((similar) => (
                  <Link key={similar.id} href={`/profile/${similar.id}`}>
                    <a className="flex items-center p-3 border border-neutral-200 rounded-lg hover:border-primary-500 transition">
                      <img 
                        className="h-10 w-10 rounded-full object-cover" 
                        src={similar.profileImage} 
                        alt={similar.name} 
                      />
                      <div className="ml-3 min-w-0 flex-1">
                        <p className="text-sm font-medium text-neutral-900">{similar.name}</p>
                        <p className="text-xs text-neutral-500 truncate">{similar.industry}</p>
                      </div>
                      <div className="flex-shrink-0 bg-neutral-100 rounded-full px-2 py-0.5 text-xs font-medium text-neutral-800">
                        {similar.score}
                      </div>
                    </a>
                  </Link>
                ))}
              </div>
              
              <div className="mt-6">
                <h2 className="text-lg font-medium text-neutral-900 mb-4">Score Methodology</h2>
                <div className="text-sm text-neutral-600 space-y-2">
                  <p>
                    The InfluenceIQ score is calculated using a proprietary algorithm that analyzes:
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Public data from reliable sources</li>
                    <li>Long-term impact in their field</li>
                    <li>Quality of audience interactions</li>
                    <li>Consistency of messaging</li>
                    <li>Historical reliability of statements</li>
                  </ul>
                  <p className="mt-2">
                    <Link href="/about">
                      <a className="text-primary-500 hover:text-primary-600 font-medium transition">
                        Learn more about our methodology
                      </a>
                    </Link>
                  </p>
                </div>
              </div>
              
              <div className="mt-6">
                <Button
                  className="w-full"
                  onClick={() => navigate("/dashboard")}
                >
                  Analyze Another Figure
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Comparison Modal */}
      <ComparisonModal
        isOpen={isComparing}
        onClose={() => setIsComparing(false)}
        initialFigure1Id={figure.id}
      />
    </>
  );
};

export default Profile;
