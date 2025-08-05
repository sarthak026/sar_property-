import { pgTable, text, serial, integer, boolean, decimal, timestamp, jsonb, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  password: text("password").notNull(),
  profileImage: text("profile_image"),
  plan: text("plan").default("starter"), // starter, professional, enterprise
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const properties = pgTable("properties", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  address: text("address").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  zipCode: text("zip_code").notNull(),
  propertyType: text("property_type").notNull(), // single-family, multi-family, commercial, etc.
  price: decimal("price", { precision: 12, scale: 2 }).notNull(),
  sqft: integer("sqft"),
  bedrooms: integer("bedrooms"),
  bathrooms: decimal("bathrooms", { precision: 3, scale: 1 }),
  yearBuilt: integer("year_built"),
  lotSize: decimal("lot_size", { precision: 10, scale: 2 }),
  
  // Financial data
  monthlyRent: decimal("monthly_rent", { precision: 10, scale: 2 }),
  noi: decimal("noi", { precision: 12, scale: 2 }),
  capRate: decimal("cap_rate", { precision: 5, scale: 3 }),
  cashOnCashReturn: decimal("cash_on_cash_return", { precision: 5, scale: 3 }),
  
  // AI Analysis
  aiScore: integer("ai_score"), // 0-100
  riskLevel: text("risk_level"), // low, medium, high
  predictedAppreciation: decimal("predicted_appreciation", { precision: 5, scale: 3 }),
  
  // MLS and external data
  mlsId: text("mls_id"),
  listingDate: timestamp("listing_date"),
  daysOnMarket: integer("days_on_market"),
  
  // Property condition and legal
  hasViolations: boolean("has_violations").default(false),
  inForeclosure: boolean("in_foreclosure").default(false),
  hasTaxLiens: boolean("has_tax_liens").default(false),
  
  // Zoning and development potential
  currentZoning: text("current_zoning"),
  upzoningPotential: text("upzoning_potential"),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const investments = pgTable("investments", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  propertyId: integer("property_id").references(() => properties.id),
  investmentType: text("investment_type").notNull(), // buy-hold, flip, wholesale
  purchasePrice: decimal("purchase_price", { precision: 12, scale: 2 }),
  downPayment: decimal("down_payment", { precision: 12, scale: 2 }),
  loanAmount: decimal("loan_amount", { precision: 12, scale: 2 }),
  interestRate: decimal("interest_rate", { precision: 5, scale: 3 }),
  loanTerm: integer("loan_term"), // in years
  
  // Monthly expenses
  monthlyMortgage: decimal("monthly_mortgage", { precision: 10, scale: 2 }),
  monthlyInsurance: decimal("monthly_insurance", { precision: 10, scale: 2 }),
  monthlyTaxes: decimal("monthly_taxes", { precision: 10, scale: 2 }),
  monthlyMaintenance: decimal("monthly_maintenance", { precision: 10, scale: 2 }),
  monthlyManagement: decimal("monthly_management", { precision: 10, scale: 2 }),
  
  // Returns
  monthlyCashFlow: decimal("monthly_cash_flow", { precision: 10, scale: 2 }),
  annualReturn: decimal("annual_return", { precision: 5, scale: 3 }),
  
  status: text("status").default("analyzing"), // analyzing, purchased, sold
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const marketInsights = pgTable("market_insights", {
  id: serial("id").primaryKey(),
  market: text("market").notNull(), // city or region
  averagePrice: decimal("average_price", { precision: 12, scale: 2 }),
  priceGrowth: decimal("price_growth", { precision: 5, scale: 3 }),
  rentGrowth: decimal("rent_growth", { precision: 5, scale: 3 }),
  averageCapRate: decimal("average_cap_rate", { precision: 5, scale: 3 }),
  inventoryLevels: integer("inventory_levels"),
  daysOnMarket: integer("days_on_market"),
  
  // Economic indicators
  jobGrowth: decimal("job_growth", { precision: 5, scale: 3 }),
  populationGrowth: decimal("population_growth", { precision: 5, scale: 3 }),
  crimeIndex: integer("crime_index"),
  
  // AI predictions
  futureAppreciation: decimal("future_appreciation", { precision: 5, scale: 3 }),
  investmentRating: text("investment_rating"), // A+, A, B+, B, C+, C, D
  
  dataDate: timestamp("data_date").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const aiAnalysis = pgTable("ai_analysis", {
  id: serial("id").primaryKey(),
  propertyId: integer("property_id").references(() => properties.id),
  analysisType: text("analysis_type").notNull(), // valuation, risk_assessment, opportunity_score
  
  // Analysis results
  score: integer("score"), // 0-100
  confidence: decimal("confidence", { precision: 3, scale: 2 }), // 0-1
  factors: jsonb("factors"), // JSON array of factors considered
  recommendations: jsonb("recommendations"), // JSON array of recommendations
  
  // Market comparison
  compProperties: jsonb("comp_properties"), // Comparable properties data
  marketPosition: text("market_position"), // above_market, at_market, below_market
  
  createdAt: timestamp("created_at").defaultNow(),
});

export const userPreferences = pgTable("user_preferences", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  
  // Investment preferences
  maxBudget: decimal("max_budget", { precision: 12, scale: 2 }),
  minCashFlow: decimal("min_cash_flow", { precision: 10, scale: 2 }),
  minCapRate: decimal("min_cap_rate", { precision: 5, scale: 3 }),
  preferredMarkets: jsonb("preferred_markets"), // Array of city/region names
  propertyTypes: jsonb("property_types"), // Array of property types
  riskTolerance: text("risk_tolerance"), // conservative, moderate, aggressive
  
  // Notification preferences
  emailNotifications: boolean("email_notifications").default(true),
  dealAlerts: boolean("deal_alerts").default(true),
  marketUpdates: boolean("market_updates").default(true),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
  firstName: true,
  lastName: true,
  password: true,
});

export const insertPropertySchema = createInsertSchema(properties).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertInvestmentSchema = createInsertSchema(investments).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMarketInsightSchema = createInsertSchema(marketInsights).omit({
  id: true,
  createdAt: true,
});

export const insertUserPreferencesSchema = createInsertSchema(userPreferences).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Property = typeof properties.$inferSelect;
export type InsertProperty = z.infer<typeof insertPropertySchema>;
export type Investment = typeof investments.$inferSelect;
export type InsertInvestment = z.infer<typeof insertInvestmentSchema>;
export type MarketInsight = typeof marketInsights.$inferSelect;
export type InsertMarketInsight = z.infer<typeof insertMarketInsightSchema>;
export type AIAnalysis = typeof aiAnalysis.$inferSelect;
export type UserPreferences = typeof userPreferences.$inferSelect;
export type InsertUserPreferences = z.infer<typeof insertUserPreferencesSchema>;
