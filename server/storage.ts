import { users, industries, publicFigures, type User, type InsertUser, type Industry, type InsertIndustry, type PublicFigure, type InsertPublicFigure } from "@shared/schema";
import { PublicFigureWithRelations, SearchOptions, PaginatedResult, ComparisonData } from "@shared/types";
import { demoIndustries, demoPublicFigures, generateKeyDifferences } from "./demo-data";

// Interface for our storage
export interface IStorage {
  // Original user methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Industry methods
  getIndustries(): Promise<Industry[]>;
  getIndustry(id: number): Promise<Industry | undefined>;
  
  // Public figure methods
  getPublicFigures(options: SearchOptions): Promise<PaginatedResult<PublicFigureWithRelations>>;
  getPublicFigure(id: number): Promise<PublicFigureWithRelations | undefined>;
  searchPublicFigures(query: string): Promise<PublicFigureWithRelations[]>;
  getTrendingFigures(limit?: number): Promise<PublicFigureWithRelations[]>;
  compareFigures(figure1Id: number, figure2Id: number): Promise<ComparisonData | undefined>;
}

// In-memory implementation
export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private industries: Map<number, Industry>;
  private publicFigures: Map<number, PublicFigureWithRelations>;
  currentId: number;
  
  constructor() {
    this.users = new Map();
    this.industries = new Map();
    this.publicFigures = new Map();
    this.currentId = 1;
    
    // Initialize with demo data
    this.initDemoData();
  }
  
  private initDemoData() {
    // Load industries
    demoIndustries.forEach(industry => {
      this.industries.set(industry.id, industry);
    });
    
    // Load public figures
    demoPublicFigures.forEach(figure => {
      this.publicFigures.set(figure.id, figure);
    });
  }
  
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }
  
  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }
  
  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  
  // Industry methods
  async getIndustries(): Promise<Industry[]> {
    return Array.from(this.industries.values());
  }
  
  async getIndustry(id: number): Promise<Industry | undefined> {
    return this.industries.get(id);
  }
  
  // Public figure methods
  async getPublicFigures(options: SearchOptions = {}): Promise<PaginatedResult<PublicFigureWithRelations>> {
    const { 
      query = "", 
      industryId, 
      trendingOnly = false, 
      verifiedOnly = false,
      sortBy = "overallScore",
      page = 1, 
      limit = 12 
    } = options;
    
    // Filter figures based on options
    let filteredFigures = Array.from(this.publicFigures.values());
    
    // Apply query filter if present
    if (query) {
      const lowerQuery = query.toLowerCase();
      filteredFigures = filteredFigures.filter(figure => 
        figure.name.toLowerCase().includes(lowerQuery)
      );
    }
    
    // Apply industry filter if present
    if (industryId) {
      const industry = this.industries.get(industryId);
      if (industry) {
        filteredFigures = filteredFigures.filter(figure => 
          figure.industry === industry.name || figure.secondaryIndustry === industry.name
        );
      }
    }
    
    // Apply trending filter if enabled
    if (trendingOnly) {
      filteredFigures = filteredFigures.filter(figure => figure.isTrending);
    }
    
    // Apply verified filter if enabled
    if (verifiedOnly) {
      filteredFigures = filteredFigures.filter(figure => figure.isVerified);
    }
    
    // Sort figures based on sortBy option
    filteredFigures.sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      return b[sortBy as keyof PublicFigureWithRelations] as number - 
        (a[sortBy as keyof PublicFigureWithRelations] as number);
    });
    
    // Calculate pagination
    const total = filteredFigures.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedFigures = filteredFigures.slice(startIndex, endIndex);
    
    return {
      items: paginatedFigures,
      total,
      page,
      limit,
      totalPages
    };
  }
  
  async getPublicFigure(id: number): Promise<PublicFigureWithRelations | undefined> {
    return this.publicFigures.get(id);
  }
  
  async searchPublicFigures(query: string): Promise<PublicFigureWithRelations[]> {
    if (!query) return [];
    
    const lowerQuery = query.toLowerCase();
    return Array.from(this.publicFigures.values())
      .filter(figure => figure.name.toLowerCase().includes(lowerQuery))
      .slice(0, 5); // Return top 5 matches
  }
  
  async getTrendingFigures(limit: number = 3): Promise<PublicFigureWithRelations[]> {
    return Array.from(this.publicFigures.values())
      .filter(figure => figure.isTrending)
      .sort((a, b) => (b.trendPercentage || 0) - (a.trendPercentage || 0))
      .slice(0, limit);
  }
  
  async compareFigures(figure1Id: number, figure2Id: number): Promise<ComparisonData | undefined> {
    const figure1 = this.publicFigures.get(figure1Id);
    const figure2 = this.publicFigures.get(figure2Id);
    
    if (!figure1 || !figure2) return undefined;
    
    const keyDifferences = generateKeyDifferences(figure1Id, figure2Id);
    
    return {
      figure1,
      figure2,
      keyDifferences
    };
  }
}

export const storage = new MemStorage();
