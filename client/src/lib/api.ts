import { apiRequest } from "./queryClient";
import { PublicFigureWithRelations, SearchOptions, PaginatedResult, ComparisonData } from "@shared/types";

// Get all industries
export async function getIndustries() {
  const res = await fetch("/api/industries");
  if (!res.ok) {
    throw new Error("Failed to fetch industries");
  }
  return res.json();
}

// Get public figures with pagination and filtering
export async function getPublicFigures(options: SearchOptions = {}): Promise<PaginatedResult<PublicFigureWithRelations>> {
  const params = new URLSearchParams();
  if (options.query) params.append("query", options.query);
  if (options.industryId) params.append("industryId", options.industryId.toString());
  if (options.trendingOnly) params.append("trendingOnly", "true");
  if (options.verifiedOnly) params.append("verifiedOnly", "true");
  if (options.sortBy) params.append("sortBy", options.sortBy);
  if (options.page) params.append("page", options.page.toString());
  if (options.limit) params.append("limit", options.limit.toString());
  
  const url = `/api/figures?${params.toString()}`;
  
  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("Failed to fetch public figures");
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching public figures:", error);
    throw error;
  }
}

// Get trending figures
export async function getTrendingFigures(limit: number = 3): Promise<PublicFigureWithRelations[]> {
  try {
    const res = await fetch(`/api/figures/trending?limit=${limit}`);
    if (!res.ok) {
      throw new Error("Failed to fetch trending figures");
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching trending figures:", error);
    throw error;
  }
}

// Search for public figures by name
export async function searchPublicFigures(query: string): Promise<PublicFigureWithRelations[]> {
  if (!query.trim()) return [];
  
  try {
    const res = await fetch(`/api/figures/search?q=${encodeURIComponent(query)}`);
    if (!res.ok) {
      throw new Error("Failed to search for public figures");
    }
    return await res.json();
  } catch (error) {
    console.error("Error searching for public figures:", error);
    throw error;
  }
}

// Get details of a specific public figure
export async function getPublicFigure(id: number): Promise<PublicFigureWithRelations> {
  try {
    const res = await fetch(`/api/figures/${id}`);
    if (!res.ok) {
      throw new Error("Failed to fetch public figure details");
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching public figure details:", error);
    throw error;
  }
}

// Compare two public figures
export async function compareFigures(figure1Id: number, figure2Id: number): Promise<ComparisonData> {
  try {
    const res = await fetch(`/api/figures/compare/${figure1Id}/${figure2Id}`);
    if (!res.ok) {
      throw new Error("Failed to compare public figures");
    }
    return await res.json();
  } catch (error) {
    console.error("Error comparing public figures:", error);
    throw error;
  }
}
