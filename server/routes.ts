import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { aiEngine } from "./ai";
import { insertPropertySchema, insertInvestmentSchema, insertUserPreferencesSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // User routes
  app.get('/api/user/:id', async (req, res) => {
    try {
      const userId = parseInt(req.params.id);
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      // Don't send password back
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Property routes
  app.get('/api/properties', async (req, res) => {
    try {
      const userId = req.query.userId ? parseInt(req.query.userId as string) : undefined;
      const properties = await storage.getProperties(userId);
      res.json(properties);
    } catch (error) {
      console.error("Error fetching properties:", error);
      res.status(500).json({ message: "Failed to fetch properties" });
    }
  });

  app.get('/api/properties/:id', async (req, res) => {
    try {
      const propertyId = parseInt(req.params.id);
      const property = await storage.getProperty(propertyId);
      if (!property) {
        return res.status(404).json({ message: 'Property not found' });
      }
      res.json(property);
    } catch (error) {
      console.error("Error fetching property:", error);
      res.status(500).json({ message: "Failed to fetch property" });
    }
  });

  app.post('/api/properties', async (req, res) => {
    try {
      const validatedData = insertPropertySchema.parse(req.body);
      const property = await storage.createProperty(validatedData);
      
      // Generate AI analysis for the new property
      const aiAnalysis = await aiEngine.analyzeProperty(property);
      await storage.updateProperty(property.id, {
        aiScore: aiAnalysis.score,
        riskLevel: aiAnalysis.riskLevel,
        predictedAppreciation: aiAnalysis.predictedAppreciation.toString()
      });
      
      // Create AI analysis record
      await storage.createAIAnalysis({
        propertyId: property.id,
        analysisType: 'comprehensive',
        score: aiAnalysis.score,
        confidence: aiAnalysis.confidence.toString(),
        factors: aiAnalysis.factors,
        recommendations: aiAnalysis.recommendations,
        compProperties: [],
        marketPosition: 'analyzing'
      });

      const updatedProperty = await storage.getProperty(property.id);
      res.json(updatedProperty);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid property data", errors: error.errors });
      }
      console.error("Error creating property:", error);
      res.status(500).json({ message: "Failed to create property" });
    }
  });

  // Investment routes
  app.get('/api/investments', async (req, res) => {
    try {
      const userId = req.query.userId ? parseInt(req.query.userId as string) : undefined;
      const investments = await storage.getInvestments(userId);
      res.json(investments);
    } catch (error) {
      console.error("Error fetching investments:", error);
      res.status(500).json({ message: "Failed to fetch investments" });
    }
  });

  app.post('/api/investments', async (req, res) => {
    try {
      const validatedData = insertInvestmentSchema.parse(req.body);
      const investment = await storage.createInvestment(validatedData);
      res.json(investment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid investment data", errors: error.errors });
      }
      console.error("Error creating investment:", error);
      res.status(500).json({ message: "Failed to create investment" });
    }
  });

  // Market insights routes
  app.get('/api/market-insights', async (req, res) => {
    try {
      const market = req.query.market as string;
      const insights = await storage.getMarketInsights(market);
      res.json(insights);
    } catch (error) {
      console.error("Error fetching market insights:", error);
      res.status(500).json({ message: "Failed to fetch market insights" });
    }
  });

  app.post('/api/market-insights/generate', async (req, res) => {
    try {
      const { market } = req.body;
      if (!market) {
        return res.status(400).json({ message: "Market is required" });
      }

      const aiInsights = await aiEngine.generateMarketInsights(market);
      
      const marketInsight = await storage.createMarketInsight({
        market,
        averagePrice: "500000",
        priceGrowth: "0.05",
        rentGrowth: "0.03",
        averageCapRate: "0.06",
        inventoryLevels: 1200,
        daysOnMarket: 45,
        jobGrowth: "0.025",
        populationGrowth: "0.015",
        crimeIndex: 300,
        futureAppreciation: "0.04",
        investmentRating: "B+",
        dataDate: new Date()
      });

      res.json({ ...marketInsight, aiInsights });
    } catch (error) {
      console.error("Error generating market insights:", error);
      res.status(500).json({ message: "Failed to generate market insights" });
    }
  });

  // AI Analysis routes
  app.get('/api/ai-analysis/:propertyId', async (req, res) => {
    try {
      const propertyId = parseInt(req.params.propertyId);
      const analyses = await storage.getAIAnalysis(propertyId);
      res.json(analyses);
    } catch (error) {
      console.error("Error fetching AI analysis:", error);
      res.status(500).json({ message: "Failed to fetch AI analysis" });
    }
  });

  app.post('/api/ai-analysis/:propertyId', async (req, res) => {
    try {
      const propertyId = parseInt(req.params.propertyId);
      const property = await storage.getProperty(propertyId);
      
      if (!property) {
        return res.status(404).json({ message: 'Property not found' });
      }

      const aiAnalysis = await aiEngine.analyzeProperty(property);
      
      const analysis = await storage.createAIAnalysis({
        propertyId,
        analysisType: 'comprehensive',
        score: aiAnalysis.score,
        confidence: aiAnalysis.confidence.toString(),
        factors: aiAnalysis.factors,
        recommendations: aiAnalysis.recommendations,
        compProperties: [],
        marketPosition: 'analyzing'
      });

      res.json(analysis);
    } catch (error) {
      console.error("Error creating AI analysis:", error);
      res.status(500).json({ message: "Failed to create AI analysis" });
    }
  });

  // Chat with AI
  app.post('/api/ai/chat', async (req, res) => {
    try {
      const { message, userId } = req.body;
      if (!message) {
        return res.status(400).json({ message: "Message is required" });
      }

      let context = {};
      if (userId) {
        const properties = await storage.getProperties(parseInt(userId));
        context = { properties };
      }

      const response = await aiEngine.chatWithAI(message, context);
      res.json({ response });
    } catch (error) {
      console.error("Error in AI chat:", error);
      res.status(500).json({ message: "Failed to process AI chat" });
    }
  });

  // Investment report generation
  app.post('/api/reports/investment', async (req, res) => {
    try {
      const { userId } = req.body;
      const properties = await storage.getProperties(userId);
      
      const report = await aiEngine.generateInvestmentReport(properties);
      res.json(report);
    } catch (error) {
      console.error("Error generating investment report:", error);
      res.status(500).json({ message: "Failed to generate investment report" });
    }
  });

  // User preferences routes
  app.get('/api/user-preferences/:userId', async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      const preferences = await storage.getUserPreferences(userId);
      res.json(preferences);
    } catch (error) {
      console.error("Error fetching user preferences:", error);
      res.status(500).json({ message: "Failed to fetch user preferences" });
    }
  });

  app.post('/api/user-preferences', async (req, res) => {
    try {
      const validatedData = insertUserPreferencesSchema.parse(req.body);
      const preferences = await storage.createOrUpdateUserPreferences(validatedData);
      res.json(preferences);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid preferences data", errors: error.errors });
      }
      console.error("Error saving user preferences:", error);
      res.status(500).json({ message: "Failed to save user preferences" });
    }
  });

  // AI Chat endpoint
  app.post('/api/ai-chat', async (req, res) => {
    try {
      const { message } = req.body;
      
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }

      // Import the AI service
      const { PropertyAIEngine } = await import('./ai');
      const aiEngine = new PropertyAIEngine();
      
      // Generate AI response based on the message
      const response = await aiEngine.chatWithAI(message);
      
      res.json({ response });
    } catch (error) {
      console.error('AI chat error:', error);
      res.status(500).json({ 
        error: 'Failed to generate AI response',
        response: "I'm having trouble connecting right now. Please try again later."
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
