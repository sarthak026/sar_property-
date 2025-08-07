import { 
  users, 
  properties, 
  investments, 
  marketInsights, 
  aiAnalysis, 
  userPreferences,
  type User, 
  type InsertUser,
  type Property,
  type InsertProperty,
  type Investment,
  type InsertInvestment,
  type MarketInsight,
  type InsertMarketInsight,
  type AIAnalysis,
  type UserPreferences,
  type InsertUserPreferences
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, gte, lte } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, updates: Partial<User>): Promise<User>;
  
  // Property operations
  getProperties(userId?: number): Promise<Property[]>;
  getProperty(id: number): Promise<Property | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  updateProperty(id: number, updates: Partial<Property>): Promise<Property>;
  deleteProperty(id: number): Promise<void>;
  
  // Investment operations
  getInvestments(userId?: number): Promise<Investment[]>;
  getInvestment(id: number): Promise<Investment | undefined>;
  createInvestment(investment: InsertInvestment): Promise<Investment>;
  updateInvestment(id: number, updates: Partial<Investment>): Promise<Investment>;
  
  // Market insights operations
  getMarketInsights(market?: string): Promise<MarketInsight[]>;
  getLatestMarketInsight(market: string): Promise<MarketInsight | undefined>;
  createMarketInsight(insight: InsertMarketInsight): Promise<MarketInsight>;
  
  // AI Analysis operations
  getAIAnalysis(propertyId: number): Promise<AIAnalysis[]>;
  createAIAnalysis(analysis: Omit<AIAnalysis, 'id' | 'createdAt'>): Promise<AIAnalysis>;
  
  // User preferences operations
  getUserPreferences(userId: number): Promise<UserPreferences | undefined>;
  createOrUpdateUserPreferences(preferences: InsertUserPreferences): Promise<UserPreferences>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUser(id: number, updates: Partial<User>): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  // Property operations
  async getProperties(userId?: number): Promise<Property[]> {
    if (userId) {
      return await db.select().from(properties).where(eq(properties.userId, userId)).orderBy(desc(properties.createdAt));
    }
    return await db.select().from(properties).orderBy(desc(properties.createdAt));
  }

  async getProperty(id: number): Promise<Property | undefined> {
    const [property] = await db.select().from(properties).where(eq(properties.id, id));
    return property || undefined;
  }

  async createProperty(property: InsertProperty): Promise<Property> {
    const [newProperty] = await db
      .insert(properties)
      .values(property)
      .returning();
    return newProperty;
  }

  async updateProperty(id: number, updates: Partial<Property>): Promise<Property> {
    const [property] = await db
      .update(properties)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(properties.id, id))
      .returning();
    return property;
  }

  async deleteProperty(id: number): Promise<void> {
    await db.delete(properties).where(eq(properties.id, id));
  }

  // Investment operations
  async getInvestments(userId?: number): Promise<Investment[]> {
    if (userId) {
      return await db.select().from(investments).where(eq(investments.userId, userId)).orderBy(desc(investments.createdAt));
    }
    return await db.select().from(investments).orderBy(desc(investments.createdAt));
  }

  async getInvestment(id: number): Promise<Investment | undefined> {
    const [investment] = await db.select().from(investments).where(eq(investments.id, id));
    return investment || undefined;
  }

  async createInvestment(investment: InsertInvestment): Promise<Investment> {
    const [newInvestment] = await db
      .insert(investments)
      .values(investment)
      .returning();
    return newInvestment;
  }

  async updateInvestment(id: number, updates: Partial<Investment>): Promise<Investment> {
    const [investment] = await db
      .update(investments)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(investments.id, id))
      .returning();
    return investment;
  }

  // Market insights operations
  async getMarketInsights(market?: string): Promise<MarketInsight[]> {
    if (market) {
      return await db.select().from(marketInsights)
        .where(eq(marketInsights.market, market))
        .orderBy(desc(marketInsights.dataDate));
    }
    return await db.select().from(marketInsights).orderBy(desc(marketInsights.dataDate));
  }

  async getLatestMarketInsight(market: string): Promise<MarketInsight | undefined> {
    const [insight] = await db.select().from(marketInsights)
      .where(eq(marketInsights.market, market))
      .orderBy(desc(marketInsights.dataDate))
      .limit(1);
    return insight || undefined;
  }

  async createMarketInsight(insight: InsertMarketInsight): Promise<MarketInsight> {
    const [newInsight] = await db
      .insert(marketInsights)
      .values(insight)
      .returning();
    return newInsight;
  }

  // AI Analysis operations
  async getAIAnalysis(propertyId: number): Promise<AIAnalysis[]> {
    return await db.select().from(aiAnalysis)
      .where(eq(aiAnalysis.propertyId, propertyId))
      .orderBy(desc(aiAnalysis.createdAt));
  }

  async createAIAnalysis(analysis: Omit<AIAnalysis, 'id' | 'createdAt'>): Promise<AIAnalysis> {
    const [newAnalysis] = await db
      .insert(aiAnalysis)
      .values(analysis)
      .returning();
    return newAnalysis;
  }

  // User preferences operations
  async getUserPreferences(userId: number): Promise<UserPreferences | undefined> {
    const [preferences] = await db.select().from(userPreferences).where(eq(userPreferences.userId, userId));
    return preferences || undefined;
  }

  async createOrUpdateUserPreferences(preferences: InsertUserPreferences): Promise<UserPreferences> {
    const existing = await this.getUserPreferences(preferences.userId!);
    
    if (existing) {
      const [updated] = await db
        .update(userPreferences)
        .set({ ...preferences, updatedAt: new Date() })
        .where(eq(userPreferences.userId, preferences.userId!))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(userPreferences)
        .values(preferences)
        .returning();
      return created;
    }
  }
}

export const storage = new DatabaseStorage();
