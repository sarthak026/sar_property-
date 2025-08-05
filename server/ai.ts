import OpenAI from "openai";
import type { Property, MarketInsight } from "@shared/schema";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export class PropertyAIEngine {
  async analyzeProperty(property: Property): Promise<{
    score: number;
    riskLevel: 'low' | 'medium' | 'high';
    factors: string[];
    recommendations: string[];
    predictedAppreciation: number;
    confidence: number;
  }> {
    try {
      const prompt = `
        Analyze this real estate investment property and provide a comprehensive assessment:
        
        Property Details:
        - Address: ${property.address}, ${property.city}, ${property.state}
        - Type: ${property.propertyType}
        - Price: $${property.price}
        - Size: ${property.sqft} sqft
        - Bedrooms: ${property.bedrooms}
        - Bathrooms: ${property.bathrooms}
        - Year Built: ${property.yearBuilt}
        - Monthly Rent: $${property.monthlyRent}
        - NOI: $${property.noi}
        - Cap Rate: ${property.capRate}%
        - Days on Market: ${property.daysOnMarket}
        - Has Violations: ${property.hasViolations}
        - In Foreclosure: ${property.inForeclosure}
        - Has Tax Liens: ${property.hasTaxLiens}
        - Current Zoning: ${property.currentZoning}
        
        Please provide a JSON response with:
        {
          "score": number (0-100),
          "riskLevel": "low" | "medium" | "high",
          "factors": [array of key factors that influenced the score],
          "recommendations": [array of actionable recommendations],
          "predictedAppreciation": number (annual percentage),
          "confidence": number (0-1)
        }
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are an expert real estate investment analyst with 20+ years of experience. Analyze properties based on financial metrics, market conditions, risk factors, and growth potential."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return {
        score: Math.max(0, Math.min(100, result.score || 50)),
        riskLevel: result.riskLevel || 'medium',
        factors: result.factors || [],
        recommendations: result.recommendations || [],
        predictedAppreciation: result.predictedAppreciation || 0,
        confidence: Math.max(0, Math.min(1, result.confidence || 0.5))
      };
    } catch (error) {
      console.error('AI analysis error:', error);
      return {
        score: 50,
        riskLevel: 'medium',
        factors: ['Analysis temporarily unavailable'],
        recommendations: ['Please try again later'],
        predictedAppreciation: 0,
        confidence: 0.1
      };
    }
  }

  async generateMarketInsights(market: string): Promise<{
    overview: string;
    trends: string[];
    opportunities: string[];
    risks: string[];
    recommendation: string;
  }> {
    try {
      const prompt = `
        Provide a comprehensive market analysis for real estate investment in ${market}.
        
        Please analyze:
        - Current market conditions
        - Price and rent trends
        - Economic indicators
        - Population and job growth
        - Investment opportunities
        - Potential risks
        
        Respond in JSON format:
        {
          "overview": "brief market overview",
          "trends": [array of current market trends],
          "opportunities": [array of investment opportunities],
          "risks": [array of potential risks],
          "recommendation": "overall investment recommendation"
        }
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are a real estate market analyst providing insights for investment decisions. Base your analysis on economic fundamentals, demographic trends, and market dynamics."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return {
        overview: result.overview || 'Market analysis temporarily unavailable',
        trends: result.trends || [],
        opportunities: result.opportunities || [],
        risks: result.risks || [],
        recommendation: result.recommendation || 'Please consult additional sources'
      };
    } catch (error) {
      console.error('Market insights error:', error);
      return {
        overview: 'Market analysis temporarily unavailable',
        trends: [],
        opportunities: [],
        risks: [],
        recommendation: 'Please try again later'
      };
    }
  }

  async chatWithAI(message: string, context?: { properties?: Property[], market?: string }): Promise<string> {
    try {
      let systemContext = "You are an expert real estate investment advisor named InvestAI. You help investors analyze properties, understand market trends, and make informed investment decisions.";
      
      if (context?.properties?.length) {
        systemContext += `\n\nUser's Portfolio Context:\n${context.properties.map(p => 
          `- ${p.address}: $${p.price}, ${p.propertyType}, Cap Rate: ${p.capRate}%, AI Score: ${p.aiScore}`
        ).join('\n')}`;
      }

      if (context?.market) {
        systemContext += `\n\nCurrent Market: ${context.market}`;
      }

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: systemContext
          },
          {
            role: "user",
            content: message
          }
        ],
        max_tokens: 500,
        temperature: 0.7,
      });

      return response.choices[0].message.content || "I'm sorry, I couldn't process your request at the moment.";
    } catch (error) {
      console.error('AI chat error:', error);
      return "I'm experiencing technical difficulties. Please try again in a moment.";
    }
  }

  async generateInvestmentReport(properties: Property[]): Promise<{
    summary: string;
    topPerformers: Property[];
    recommendations: string[];
    marketOutlook: string;
  }> {
    try {
      const portfolioData = properties.map(p => ({
        address: p.address,
        price: p.price,
        capRate: p.capRate,
        aiScore: p.aiScore,
        cashFlow: p.monthlyRent ? Number(p.monthlyRent) * 12 - (Number(p.price) * 0.02) : 0
      }));

      const prompt = `
        Analyze this real estate investment portfolio and generate a comprehensive report:
        
        Portfolio:
        ${portfolioData.map(p => `- ${p.address}: $${p.price}, Cap Rate: ${p.capRate}%, AI Score: ${p.aiScore}, Est. Annual Cash Flow: $${p.cashFlow}`).join('\n')}
        
        Provide JSON response:
        {
          "summary": "executive summary of portfolio performance",
          "topPerformers": [array of top 3 property addresses],
          "recommendations": [array of actionable recommendations],
          "marketOutlook": "overall market outlook and strategy"
        }
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are a senior portfolio manager specializing in real estate investments. Provide actionable insights and strategic recommendations."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      const topPerformerAddresses = result.topPerformers || [];
      const topPerformers = properties.filter(p => topPerformerAddresses.includes(p.address)).slice(0, 3);

      return {
        summary: result.summary || 'Portfolio analysis complete',
        topPerformers,
        recommendations: result.recommendations || [],
        marketOutlook: result.marketOutlook || 'Continued monitoring recommended'
      };
    } catch (error) {
      console.error('Investment report error:', error);
      return {
        summary: 'Report generation temporarily unavailable',
        topPerformers: properties.slice(0, 3),
        recommendations: ['Please try again later'],
        marketOutlook: 'Analysis pending'
      };
    }
  }
}

export const aiEngine = new PropertyAIEngine();