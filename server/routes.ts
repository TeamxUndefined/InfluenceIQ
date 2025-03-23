import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // API routes for InfluenceIQ
  
  // Get all industries
  app.get("/api/industries", async (req, res) => {
    try {
      const industries = await storage.getIndustries();
      res.json(industries);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch industries" });
    }
  });
  
  // Get public figures with pagination and filtering
  app.get("/api/figures", async (req, res) => {
    try {
      const query = req.query.query as string || "";
      const industryId = req.query.industryId ? Number(req.query.industryId) : undefined;
      const trendingOnly = req.query.trendingOnly === "true";
      const verifiedOnly = req.query.verifiedOnly === "true";
      const sortBy = req.query.sortBy as string || "overallScore";
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 12;
      
      const result = await storage.getPublicFigures({
        query,
        industryId,
        trendingOnly,
        verifiedOnly,
        sortBy,
        page,
        limit
      });
      
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch public figures" });
    }
  });
  
  // Get trending figures
  app.get("/api/figures/trending", async (req, res) => {
    try {
      const limit = Number(req.query.limit) || 3;
      const trendingFigures = await storage.getTrendingFigures(limit);
      res.json(trendingFigures);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch trending figures" });
    }
  });
  
  // Search for public figures by name
  app.get("/api/figures/search", async (req, res) => {
    try {
      const query = req.query.q as string || "";
      if (!query) {
        return res.json([]);
      }
      
      const results = await storage.searchPublicFigures(query);
      res.json(results);
    } catch (error) {
      res.status(500).json({ message: "Failed to search for public figures" });
    }
  });
  
  // Get details of a specific public figure
  app.get("/api/figures/:id", async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID format" });
      }
      
      const figure = await storage.getPublicFigure(id);
      if (!figure) {
        return res.status(404).json({ message: "Public figure not found" });
      }
      
      res.json(figure);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch public figure details" });
    }
  });
  
  // Compare two public figures
  app.get("/api/figures/compare/:figure1Id/:figure2Id", async (req, res) => {
    try {
      const figure1Id = Number(req.params.figure1Id);
      const figure2Id = Number(req.params.figure2Id);
      
      if (isNaN(figure1Id) || isNaN(figure2Id)) {
        return res.status(400).json({ message: "Invalid ID format" });
      }
      
      const comparison = await storage.compareFigures(figure1Id, figure2Id);
      if (!comparison) {
        return res.status(404).json({ message: "One or both figures not found" });
      }
      
      res.json(comparison);
    } catch (error) {
      res.status(500).json({ message: "Failed to compare public figures" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
