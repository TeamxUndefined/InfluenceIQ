import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Search } from "lucide-react";
import { getIndustries, getPublicFigures } from "@/lib/api";
import FigureCard from "@/components/figures/FigureCard";
import ComparisonModal from "@/components/ui/ComparisonModal";
import { SearchOptions, SortOption } from "@shared/types";

const Dashboard = () => {
  const { toast } = useToast();
  const [searchParams, setSearchParams] = useState<SearchOptions>({
    query: "",
    industryId: undefined,
    trendingOnly: false,
    verifiedOnly: false,
    sortBy: "overallScore",
    page: 1,
    limit: 12,
  });
  const [isComparing, setIsComparing] = useState(false);
  const [compareId, setCompareId] = useState<number | undefined>(undefined);
  const [searchInput, setSearchInput] = useState("");
  
  // Fetch industries for filter
  const { data: industries, isLoading: isLoadingIndustries } = useQuery({
    queryKey: ["/api/industries"],
    queryFn: getIndustries,
  });
  
  // Fetch public figures based on search params
  const {
    data: figuresData,
    isLoading: isLoadingFigures,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["/api/figures", searchParams],
    queryFn: () => getPublicFigures(searchParams),
  });
  
  // Handle industry filter change
  const handleIndustryChange = (value: string) => {
    setSearchParams({
      ...searchParams,
      industryId: value === "all" ? undefined : Number(value),
      page: 1, // Reset to first page
    });
  };
  
  // Handle trending filter change
  const handleTrendingChange = (checked: boolean) => {
    setSearchParams({
      ...searchParams,
      trendingOnly: checked,
      page: 1, // Reset to first page
    });
  };
  
  // Handle verified filter change
  const handleVerifiedChange = (checked: boolean) => {
    setSearchParams({
      ...searchParams,
      verifiedOnly: checked,
      page: 1, // Reset to first page
    });
  };
  
  // Handle sort change
  const handleSortChange = (value: string) => {
    setSearchParams({
      ...searchParams,
      sortBy: value as SortOption,
    });
  };
  
  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({
      ...searchParams,
      query: searchInput,
      page: 1, // Reset to first page
    });
  };
  
  // Handle pagination
  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || (figuresData && newPage > figuresData.totalPages)) {
      return;
    }
    
    setSearchParams({
      ...searchParams,
      page: newPage,
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  
  // Handle compare button click
  const handleCompare = (figureId: number) => {
    setCompareId(figureId);
    setIsComparing(true);
  };
  
  // Generate pagination items
  const getPaginationItems = () => {
    if (!figuresData) return null;
    
    const { page, totalPages } = figuresData;
    const items = [];
    
    // Show up to 5 pages
    const startPage = Math.max(1, page - 2);
    const endPage = Math.min(totalPages, startPage + 4);
    
    for (let i = startPage; i <= endPage; i++) {
      items.push(
        <PaginationItem key={i}>
          <PaginationLink
            isActive={i === page}
            onClick={() => handlePageChange(i)}
          >
            {i}
          </PaginationLink>
        </PaginationItem>
      );
    }
    
    return items;
  };
  
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Public Figure Rankings</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Explore and compare influence scores across different industries
          </p>
        </div>
        <div className="mt-4 md:mt-0">
          <form onSubmit={handleSearch}>
            <div className="relative rounded-md shadow-sm max-w-xs">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-neutral-400" />
              </div>
              <Input
                type="text"
                className="pl-10"
                placeholder="Search by name"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>
          </form>
        </div>
      </div>
      
      {/* Industry Filter Tabs */}
      <div className="mb-6 border-b border-neutral-200 overflow-x-auto">
        <nav className="flex -mb-px space-x-8" aria-label="Industry Categories">
          <button
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition ${
              !searchParams.industryId
                ? "border-primary-500 text-primary-500"
                : "border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300"
            }`}
            onClick={() => handleIndustryChange("all")}
          >
            All Industries
          </button>
          
          {industries?.map((industry) => (
            <button
              key={industry.id}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition ${
                searchParams.industryId === industry.id
                  ? "border-primary-500 text-primary-500"
                  : "border-transparent text-neutral-500 hover:text-neutral-700 hover:border-neutral-300"
              }`}
              onClick={() => handleIndustryChange(industry.id.toString())}
            >
              {industry.name}
            </button>
          ))}
        </nav>
      </div>
      
      {/* Sort & Filter Options */}
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-6">
        <div className="relative inline-block">
          <Select
            value={searchParams.sortBy}
            onValueChange={handleSortChange}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Sort by Overall Score" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="overallScore">Sort by Overall Score</SelectItem>
              <SelectItem value="credibilityScore">Sort by Credibility</SelectItem>
              <SelectItem value="longevityScore">Sort by Longevity</SelectItem>
              <SelectItem value="engagementScore">Sort by Engagement</SelectItem>
              <SelectItem value="name">Sort by Name</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="trending-only"
              checked={searchParams.trendingOnly}
              onCheckedChange={handleTrendingChange}
            />
            <Label htmlFor="trending-only" className="text-sm">
              Trending only
            </Label>
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox
              id="verified-only"
              checked={searchParams.verifiedOnly}
              onCheckedChange={handleVerifiedChange}
            />
            <Label htmlFor="verified-only" className="text-sm">
              Verified only
            </Label>
          </div>
        </div>
      </div>
      
      {/* Figures Grid */}
      {isLoadingFigures ? (
        <div className="py-10 text-center">
          <div className="inline-block w-10 h-10 border-4 border-neutral-200 border-t-primary-500 rounded-full animate-spin"></div>
          <p className="mt-4 text-neutral-600">Loading public figures...</p>
        </div>
      ) : isError ? (
        <div className="text-center py-12">
          <p className="text-error-500">Failed to load public figures.</p>
          <Button variant="outline" className="mt-4" onClick={() => refetch()}>
            Retry
          </Button>
        </div>
      ) : figuresData?.items.length === 0 ? (
        <div className="text-center py-12 bg-neutral-50 rounded-lg">
          <p className="text-lg text-neutral-700">No public figures found matching your criteria.</p>
          <p className="mt-2 text-neutral-500">Try adjusting your filters or search query.</p>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => {
              setSearchParams({
                query: "",
                industryId: undefined,
                trendingOnly: false,
                verifiedOnly: false,
                sortBy: "overallScore",
                page: 1,
                limit: 12,
              });
              setSearchInput("");
            }}
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-8">
          {figuresData.items.map((figure) => (
            <FigureCard
              key={figure.id}
              figure={figure}
              onCompare={handleCompare}
            />
          ))}
        </div>
      )}
      
      {/* Pagination */}
      {figuresData && figuresData.totalPages > 1 && (
        <div className="flex justify-between items-center">
          <div className="text-sm text-neutral-700">
            Showing <span className="font-medium">{(figuresData.page - 1) * figuresData.limit + 1}</span> to{" "}
            <span className="font-medium">
              {Math.min(figuresData.page * figuresData.limit, figuresData.total)}
            </span>{" "}
            of <span className="font-medium">{figuresData.total}</span> results
          </div>
          
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => handlePageChange(figuresData.page - 1)}
                  disabled={figuresData.page === 1}
                />
              </PaginationItem>
              
              {getPaginationItems()}
              
              <PaginationItem>
                <PaginationNext
                  onClick={() => handlePageChange(figuresData.page + 1)}
                  disabled={figuresData.page === figuresData.totalPages}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
      
      {/* Comparison Modal */}
      <ComparisonModal
        isOpen={isComparing}
        onClose={() => setIsComparing(false)}
        initialFigure1Id={compareId}
      />
    </div>
  );
};

export default Dashboard;
