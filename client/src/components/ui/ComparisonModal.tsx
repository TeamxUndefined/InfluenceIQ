import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { compareFigures, getPublicFigures } from "@/lib/api";
import { PublicFigureWithRelations, ComparisonData } from "@shared/types";

interface ComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialFigure1Id?: number;
  initialFigure2Id?: number;
}

const ComparisonModal = ({
  isOpen,
  onClose,
  initialFigure1Id,
  initialFigure2Id,
}: ComparisonModalProps) => {
  const { toast } = useToast();
  const [figure1Id, setFigure1Id] = useState<number | undefined>(initialFigure1Id);
  const [figure2Id, setFigure2Id] = useState<number | undefined>(initialFigure2Id);
  
  // Fetch all figures for the dropdown
  const { data: figuresData, isLoading: isLoadingFigures } = useQuery({
    queryKey: ["/api/figures"],
    enabled: isOpen,
  });
  
  // Fetch comparison data
  const {
    data: comparisonData,
    isLoading,
    isError,
    refetch,
  } = useQuery<ComparisonData>({
    queryKey: ["/api/figures/compare", figure1Id, figure2Id],
    enabled: !!figure1Id && !!figure2Id && figure1Id !== figure2Id && isOpen,
    queryFn: () => 
      compareFigures(figure1Id as number, figure2Id as number),
  });
  
  // Update figure IDs when props change
  useEffect(() => {
    if (initialFigure1Id && initialFigure1Id !== figure1Id) {
      setFigure1Id(initialFigure1Id);
    }
    if (initialFigure2Id && initialFigure2Id !== figure2Id) {
      setFigure2Id(initialFigure2Id);
    }
  }, [initialFigure1Id, initialFigure2Id]);
  
  // Handle figure selection
  const handleFigure1Change = (value: string) => {
    const id = Number(value);
    if (id === figure2Id) {
      toast({
        title: "Cannot compare the same figure",
        description: "Please select two different public figures for comparison.",
        variant: "destructive",
      });
      return;
    }
    setFigure1Id(id);
  };
  
  const handleFigure2Change = (value: string) => {
    const id = Number(value);
    if (id === figure1Id) {
      toast({
        title: "Cannot compare the same figure",
        description: "Please select two different public figures for comparison.",
        variant: "destructive",
      });
      return;
    }
    setFigure2Id(id);
  };
  
  // Share comparison
  const handleShareComparison = () => {
    if (figure1Id && figure2Id) {
      const compareUrl = `${window.location.origin}/comparison/${figure1Id}/${figure2Id}`;
      
      // Copy to clipboard
      navigator.clipboard.writeText(compareUrl).then(() => {
        toast({
          title: "Comparison link copied!",
          description: "The comparison link has been copied to your clipboard.",
        });
      }).catch(() => {
        toast({
          title: "Failed to copy",
          description: "Please manually copy the comparison URL.",
          variant: "destructive",
        });
      });
    }
  };
  
  // Format figure name with industry
  const formatFigureName = (figure: PublicFigureWithRelations) => {
    return `${figure.name} (${figure.industry})`;
  };
  
  const figures = figuresData?.items || [];
  
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Compare Public Figures</DialogTitle>
        </DialogHeader>
        
        <div className="mt-4 border-b border-neutral-200 pb-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="compare-figure-1">First Figure</Label>
              <Select 
                disabled={isLoadingFigures}
                value={figure1Id?.toString()} 
                onValueChange={handleFigure1Change}
              >
                <SelectTrigger id="compare-figure-1">
                  <SelectValue placeholder="Select a figure" />
                </SelectTrigger>
                <SelectContent>
                  {figures.map((figure) => (
                    <SelectItem key={figure.id} value={figure.id.toString()}>
                      {formatFigureName(figure)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="compare-figure-2">Second Figure</Label>
              <Select 
                disabled={isLoadingFigures}
                value={figure2Id?.toString()} 
                onValueChange={handleFigure2Change}
              >
                <SelectTrigger id="compare-figure-2">
                  <SelectValue placeholder="Select a figure" />
                </SelectTrigger>
                <SelectContent>
                  {figures.map((figure) => (
                    <SelectItem key={figure.id} value={figure.id.toString()}>
                      {formatFigureName(figure)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        
        {isLoading && (
          <div className="py-10 text-center">
            <div className="inline-block w-10 h-10 border-4 border-neutral-200 border-t-primary-500 rounded-full animate-spin"></div>
            <p className="mt-4 text-neutral-600">Loading comparison data...</p>
          </div>
        )}
        
        {isError && (
          <Alert variant="destructive" className="my-4">
            <AlertDescription>
              Failed to load comparison data. Please try again or select different figures.
            </AlertDescription>
          </Alert>
        )}
        
        {comparisonData && (
          <div className="mt-6">
            <div className="grid grid-cols-2 gap-8">
              {/* First Figure */}
              <div className="border-r border-neutral-200 pr-4">
                <div className="flex items-center mb-4">
                  <img 
                    className="h-12 w-12 rounded-full object-cover"
                    src={comparisonData.figure1.profileImage}
                    alt={comparisonData.figure1.name}
                  />
                  <div className="ml-3">
                    <h4 className="text-lg font-medium text-neutral-900">{comparisonData.figure1.name}</h4>
                    <p className="text-sm text-neutral-500">{comparisonData.figure1.industry}</p>
                  </div>
                </div>
                
                <div className="mb-6">
                  <div className="flex items-end justify-between">
                    <div className="text-2xl font-bold text-neutral-900">{comparisonData.figure1.overallScore}</div>
                    <div className="text-sm text-neutral-500">Overall Score</div>
                  </div>
                  <Progress value={comparisonData.figure1.overallScore} className="h-2.5 mt-1" />
                </div>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-neutral-700">Credibility</span>
                      <span className="text-sm font-medium text-neutral-900">{comparisonData.figure1.credibilityScore}/100</span>
                    </div>
                    <Progress 
                      value={comparisonData.figure1.credibilityScore} 
                      className="h-2" 
                      indicatorClassName="bg-success-500"
                    />
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-neutral-700">Longevity</span>
                      <span className="text-sm font-medium text-neutral-900">{comparisonData.figure1.longevityScore}/100</span>
                    </div>
                    <Progress 
                      value={comparisonData.figure1.longevityScore} 
                      className="h-2" 
                      indicatorClassName="bg-secondary-500"
                    />
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-neutral-700">Engagement</span>
                      <span className="text-sm font-medium text-neutral-900">{comparisonData.figure1.engagementScore}/100</span>
                    </div>
                    <Progress 
                      value={comparisonData.figure1.engagementScore} 
                      className="h-2" 
                      indicatorClassName="bg-accent-500"
                    />
                  </div>
                </div>
                
                {/* Strengths and Weaknesses */}
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-md bg-neutral-50 p-3">
                    <h5 className="text-sm font-medium text-neutral-900">Top Strength</h5>
                    <p className="mt-1 text-sm text-neutral-700">
                      {Object.entries({
                        ...comparisonData.figure1.detailedScores.credibility,
                        ...comparisonData.figure1.detailedScores.longevity,
                        ...comparisonData.figure1.detailedScores.engagement
                      }).sort((a, b) => b[1] - a[1])[0][0].replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} 
                      ({Object.entries({
                        ...comparisonData.figure1.detailedScores.credibility,
                        ...comparisonData.figure1.detailedScores.longevity,
                        ...comparisonData.figure1.detailedScores.engagement
                      }).sort((a, b) => b[1] - a[1])[0][1]}%)
                    </p>
                  </div>
                  
                  <div className="rounded-md bg-neutral-50 p-3">
                    <h5 className="text-sm font-medium text-neutral-900">Top Weakness</h5>
                    <p className="mt-1 text-sm text-neutral-700">
                      {Object.entries({
                        ...comparisonData.figure1.detailedScores.credibility,
                        ...comparisonData.figure1.detailedScores.longevity,
                        ...comparisonData.figure1.detailedScores.engagement
                      }).sort((a, b) => a[1] - b[1])[0][0].replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} 
                      ({Object.entries({
                        ...comparisonData.figure1.detailedScores.credibility,
                        ...comparisonData.figure1.detailedScores.longevity,
                        ...comparisonData.figure1.detailedScores.engagement
                      }).sort((a, b) => a[1] - b[1])[0][1]}%)
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Second Figure */}
              <div className="pl-4">
                <div className="flex items-center mb-4">
                  <img 
                    className="h-12 w-12 rounded-full object-cover"
                    src={comparisonData.figure2.profileImage}
                    alt={comparisonData.figure2.name}
                  />
                  <div className="ml-3">
                    <h4 className="text-lg font-medium text-neutral-900">{comparisonData.figure2.name}</h4>
                    <p className="text-sm text-neutral-500">{comparisonData.figure2.industry}</p>
                  </div>
                </div>
                
                <div className="mb-6">
                  <div className="flex items-end justify-between">
                    <div className="text-2xl font-bold text-neutral-900">{comparisonData.figure2.overallScore}</div>
                    <div className="text-sm text-neutral-500">Overall Score</div>
                  </div>
                  <Progress value={comparisonData.figure2.overallScore} className="h-2.5 mt-1" />
                </div>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-neutral-700">Credibility</span>
                      <span className="text-sm font-medium text-neutral-900">{comparisonData.figure2.credibilityScore}/100</span>
                    </div>
                    <Progress 
                      value={comparisonData.figure2.credibilityScore} 
                      className="h-2" 
                      indicatorClassName="bg-success-500"
                    />
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-neutral-700">Longevity</span>
                      <span className="text-sm font-medium text-neutral-900">{comparisonData.figure2.longevityScore}/100</span>
                    </div>
                    <Progress 
                      value={comparisonData.figure2.longevityScore} 
                      className="h-2" 
                      indicatorClassName="bg-secondary-500"
                    />
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-neutral-700">Engagement</span>
                      <span className="text-sm font-medium text-neutral-900">{comparisonData.figure2.engagementScore}/100</span>
                    </div>
                    <Progress 
                      value={comparisonData.figure2.engagementScore} 
                      className="h-2" 
                      indicatorClassName="bg-accent-500"
                    />
                  </div>
                </div>
                
                {/* Strengths and Weaknesses */}
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-md bg-neutral-50 p-3">
                    <h5 className="text-sm font-medium text-neutral-900">Top Strength</h5>
                    <p className="mt-1 text-sm text-neutral-700">
                      {Object.entries({
                        ...comparisonData.figure2.detailedScores.credibility,
                        ...comparisonData.figure2.detailedScores.longevity,
                        ...comparisonData.figure2.detailedScores.engagement
                      }).sort((a, b) => b[1] - a[1])[0][0].replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} 
                      ({Object.entries({
                        ...comparisonData.figure2.detailedScores.credibility,
                        ...comparisonData.figure2.detailedScores.longevity,
                        ...comparisonData.figure2.detailedScores.engagement
                      }).sort((a, b) => b[1] - a[1])[0][1]}%)
                    </p>
                  </div>
                  
                  <div className="rounded-md bg-neutral-50 p-3">
                    <h5 className="text-sm font-medium text-neutral-900">Top Weakness</h5>
                    <p className="mt-1 text-sm text-neutral-700">
                      {Object.entries({
                        ...comparisonData.figure2.detailedScores.credibility,
                        ...comparisonData.figure2.detailedScores.longevity,
                        ...comparisonData.figure2.detailedScores.engagement
                      }).sort((a, b) => a[1] - b[1])[0][0].replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} 
                      ({Object.entries({
                        ...comparisonData.figure2.detailedScores.credibility,
                        ...comparisonData.figure2.detailedScores.longevity,
                        ...comparisonData.figure2.detailedScores.engagement
                      }).sort((a, b) => a[1] - b[1])[0][1]}%)
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Key Differences */}
            <div className="mt-8 border-t border-neutral-200 pt-5">
              <h4 className="text-lg font-medium text-neutral-900 mb-4">Key Differences</h4>
              <div className="bg-neutral-50 rounded-md p-4">
                <ul className="text-sm text-neutral-700 space-y-2">
                  {comparisonData.keyDifferences.map((difference, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-success-500 mr-2"><i className="ri-arrow-right-circle-fill"></i></span>
                      <span dangerouslySetInnerHTML={{ __html: difference }}></span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
        
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button
            onClick={handleShareComparison}
            disabled={!comparisonData}
          >
            Share Comparison
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ComparisonModal;
