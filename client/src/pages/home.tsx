import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getTrendingFigures, searchPublicFigures } from "@/lib/api";
import TrendingFigureCard from "@/components/figures/TrendingFigureCard";
import { useToast } from "@/hooks/use-toast";
import { Search, History, Shield, Heart } from "lucide-react";

const Home = () => {
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  
  // Fetch trending figures
  const { data: trendingFigures, isLoading, error } = useQuery({
    queryKey: ["/api/figures/trending"],
    queryFn: () => getTrendingFigures(3),
  });
  
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchQuery.trim()) {
      toast({
        title: "Search query required",
        description: "Please enter a name to search.",
        variant: "destructive",
      });
      return;
    }
    
    try {
      const results = await searchPublicFigures(searchQuery);
      
      if (results.length === 0) {
        toast({
          title: "No results found",
          description: "Try searching for a different name.",
          variant: "destructive",
        });
        return;
      }
      
      // Navigate to the profile of the first result
      navigate(`/profile/${results[0].id}`);
    } catch (error) {
      toast({
        title: "Search failed",
        description: "An error occurred while searching. Please try again.",
        variant: "destructive",
      });
    }
  };
  
  const handleExampleSearch = (query: string) => {
    setSearchQuery(query);
  };
  
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-white pt-16 pb-32 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-neutral-900 sm:text-5xl md:text-6xl">
                <span className="block">Redefining</span>
                <span className="block text-primary-500">Influence with Data</span>
              </h1>
              <p className="mt-3 text-base text-neutral-500 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl">
                Discover public figures ranked by credibility, longevity, and meaningful engagement—not just popularity.
              </p>
              <div className="mt-8 sm:mx-auto sm:max-w-lg sm:flex lg:mx-0">
                <form onSubmit={handleSearch} className="flex w-full">
                  <div className="relative flex-grow">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-5 w-5 text-neutral-400" />
                    </div>
                    <Input
                      type="text"
                      className="block w-full pl-10 pr-3 py-2 rounded-md"
                      placeholder="Search for a public figure"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <Button type="submit" className="block w-full px-4 py-2">
                      Analyze
                    </Button>
                  </div>
                </form>
              </div>
              <div className="mt-6">
                <p className="text-sm text-neutral-500">
                  Try searching: 
                  <Button variant="link" className="font-medium text-primary-500 hover:text-primary-600 p-0 h-auto mx-1" onClick={() => handleExampleSearch("Elon Musk")}>
                    Elon Musk
                  </Button>,
                  <Button variant="link" className="font-medium text-primary-500 hover:text-primary-600 p-0 h-auto mx-1" onClick={() => handleExampleSearch("Taylor Swift")}>
                    Taylor Swift
                  </Button>,
                  <Button variant="link" className="font-medium text-primary-500 hover:text-primary-600 p-0 h-auto mx-1" onClick={() => handleExampleSearch("LeBron James")}>
                    LeBron James
                  </Button>
                </p>
              </div>
            </div>
            <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
              <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md">
                <div className="relative block w-full rounded-lg overflow-hidden">
                  <svg
                    className="w-full h-full"
                    viewBox="0 0 800 450"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Analytics dashboard visualization"
                  >
                    <rect width="800" height="450" fill="#F8FAFC" />
                    <rect x="50" y="50" width="700" height="350" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
                    <rect x="70" y="70" width="300" height="20" rx="4" fill="#E0E7FF" />
                    <rect x="70" y="110" width="660" height="120" rx="8" fill="#F1F5F9" />
                    <path d="M100 190 L200 150 L300 170 L400 120 L500 140 L600 110 L700 130" stroke="#3366FF" strokeWidth="3" fill="none" />
                    <circle cx="100" cy="190" r="4" fill="#3366FF" />
                    <circle cx="200" cy="150" r="4" fill="#3366FF" />
                    <circle cx="300" cy="170" r="4" fill="#3366FF" />
                    <circle cx="400" cy="120" r="4" fill="#3366FF" />
                    <circle cx="500" cy="140" r="4" fill="#3366FF" />
                    <circle cx="600" cy="110" r="4" fill="#3366FF" />
                    <circle cx="700" cy="130" r="4" fill="#3366FF" />
                    <rect x="70" y="250" width="210" height="130" rx="8" fill="#F1F5F9" />
                    <rect x="290" y="250" width="210" height="130" rx="8" fill="#F1F5F9" />
                    <rect x="510" y="250" width="220" height="130" rx="8" fill="#F1F5F9" />
                    <circle cx="175" cy="305" r="45" fill="#E0E7FF" stroke="#3366FF" strokeWidth="10" />
                    <rect x="320" y="290" width="150" height="10" rx="5" fill="#E0E7FF" />
                    <rect x="320" y="310" width="120" height="10" rx="5" fill="#E0E7FF" />
                    <rect x="320" y="330" width="140" height="10" rx="5" fill="#E0E7FF" />
                    <rect x="320" y="350" width="100" height="10" rx="5" fill="#E0E7FF" />
                    <rect x="540" y="280" width="160" height="80" rx="5" fill="#E0E7FF" />
                    <rect x="550" y="290" width="50" height="60" rx="2" fill="#3366FF" opacity="0.7" />
                    <rect x="610" y="310" width="50" height="40" rx="2" fill="#3366FF" opacity="0.5" />
                    <rect x="670" y="330" width="20" height="20" rx="2" fill="#3366FF" opacity="0.3" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button 
                      size="icon"
                      variant="outline"
                      className="h-12 w-12 rounded-full bg-white shadow-lg"
                      onClick={() => navigate("/dashboard")}
                    >
                      <span className="sr-only">Explore platform</span>
                      <i className="ri-play-fill text-primary-500 text-xl"></i>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Trending Figures Section */}
      <section className="bg-neutral-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-900">Trending Figures</h2>
            <p className="mt-4 text-lg text-neutral-600 max-w-2xl mx-auto">
              Public figures with recent significant shifts in credibility and engagement scores
            </p>
          </div>
          
          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin h-8 w-8 border-4 border-neutral-200 rounded-full border-t-primary-500"></div>
              <p className="mt-4 text-neutral-600">Loading trending figures...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-error-500">Failed to load trending figures.</p>
              <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                Retry
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:max-w-none">
              {trendingFigures?.map((figure) => (
                <TrendingFigureCard key={figure.id} figure={figure} />
              ))}
            </div>
          )}
          
          <div className="mt-10 text-center">
            <Button onClick={() => navigate("/dashboard")} className="px-6">
              Explore All Rankings
            </Button>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-neutral-900">Why InfluenceIQ?</h2>
            <p className="mt-4 text-lg text-neutral-600 max-w-2xl mx-auto">
              A smarter approach to measuring influence beyond follower counts
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="relative p-6 bg-neutral-50 rounded-lg">
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <Shield className="h-5 w-5 text-primary-500" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">Credibility-Focused</h3>
              <p className="text-neutral-600">
                We prioritize factual accuracy and consistency over viral appeal, giving you a true measure of influence.
              </p>
            </div>
            
            <div className="relative p-6 bg-neutral-50 rounded-lg">
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <History className="h-5 w-5 text-primary-500" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">Longevity Metrics</h3>
              <p className="text-neutral-600">
                We track sustained relevance rather than fleeting fame, measuring the enduring impact of public figures.
              </p>
            </div>
            
            <div className="relative p-6 bg-neutral-50 rounded-lg">
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <Heart className="h-5 w-5 text-primary-500" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-3">Meaningful Engagement</h3>
              <p className="text-neutral-600">
                We analyze the quality of interactions, not just quantity, providing a more nuanced view of influence.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
