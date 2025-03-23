import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Original users table, keeping for reference
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

// New tables for InfluenceIQ
export const industries = pgTable("industries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  description: text("description"),
});

export const publicFigures = pgTable("public_figures", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  industryId: integer("industry_id").references(() => industries.id),
  secondaryIndustryId: integer("secondary_industry_id").references(() => industries.id),
  overallScore: integer("overall_score").notNull(),
  credibilityScore: integer("credibility_score").notNull(),
  longevityScore: integer("longevity_score").notNull(),
  engagementScore: integer("engagement_score").notNull(),
  isVerified: boolean("is_verified").default(false),
  isTrending: boolean("is_trending").default(false),
  trendPercentage: integer("trend_percentage"),
  profileImage: text("profile_image"),
  detailedScores: jsonb("detailed_scores"),
  socialProfiles: jsonb("social_profiles"),
  rank: text("rank"),
});

export const insertIndustrySchema = createInsertSchema(industries).pick({
  name: true,
  description: true,
});

export const insertPublicFigureSchema = createInsertSchema(publicFigures)
  .omit({ id: true });

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Industry = typeof industries.$inferSelect;
export type InsertIndustry = z.infer<typeof insertIndustrySchema>;
export type PublicFigure = typeof publicFigures.$inferSelect;
export type InsertPublicFigure = z.infer<typeof insertPublicFigureSchema>;
