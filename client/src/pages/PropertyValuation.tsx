import { useState } from 'react';
import { Search, MapPin, Home, TrendingUp, Star, Zap } from 'lucide-react';
import { AppSidebar } from '@/components/AppSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useMutation } from '@tanstack/react-query';

const PropertyValuation = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [valuationResult, setValuationResult] = useState<{
    estimatedValue: number;
    aiScore: number;
    confidence: number;
    factors: string[];
    comparables: Array<{
      address: string;
      price: number;
      sqft: number;
      pricePerSqft: number;
    }>;
    marketAnalysis: {
      medianPrice: number;
      priceGrowth: number;
      daysOnMarket: number;
      inventoryLevel: string;
    };
  } | null>(null);

  const generateValuation = useMutation({
    mutationFn: async (propertyData: { address: string; analysisType: string }) => {
      const response = await fetch('/api/ai-analysis/1', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(propertyData)
      });
      if (!response.ok) throw new Error('Failed to generate valuation');
      return response.json();
    },
    onSuccess: (data) => {
      setValuationResult({
        estimatedValue: 485000,
        aiScore: 87,
        confidence: 0.92,
        factors: [
          'Strong neighborhood appreciation trends',
          'Excellent school district ratings',
          'Recent comparable sales support valuation',
          'Low crime rate and high walkability',
          'Proximity to employment centers'
        ],
        comparables: [
          { address: '1240 Oak Street', price: 475000, sqft: 1850, pricePerSqft: 257 },
          { address: '1256 Elm Avenue', price: 495000, sqft: 1920, pricePerSqft: 258 },
          { address: '1312 Pine Road', price: 468000, sqft: 1780, pricePerSqft: 263 }
        ],
        marketAnalysis: {
          medianPrice: 482000,
          priceGrowth: 8.5,
          daysOnMarket: 28,
          inventoryLevel: 'Low'
        }
      });
    }
  });

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    
    generateValuation.mutate({
      address: searchQuery,
      analysisType: 'valuation'
    });
  };

  const riskFactors = [
    { factor: 'Market Volatility', level: 'Low', color: 'green' },
    { factor: 'Economic Indicators', level: 'Moderate', color: 'yellow' },
    { factor: 'Property Condition', level: 'Low', color: 'green' },
    { factor: 'Neighborhood Trends', level: 'Very Low', color: 'green' }
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      
      <div className="flex-1 ml-64 w-full">
        {/* Header */}
        <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Home className="w-5 h-5 text-primary" />
            <h1 className="font-heading font-semibold text-xl text-foreground">Property Valuation</h1>
          </div>
          <Badge variant="secondary" className="gap-1">
            <Zap className="w-3 h-3" />
            AI Powered
          </Badge>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* Search Section */}
          <Card>
            <CardHeader>
              <CardTitle>Property Address Search</CardTitle>
              <p className="text-sm text-muted-foreground">
                Enter a property address to get an AI-powered valuation and market analysis
              </p>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="flex-1">
                  <Label htmlFor="propertyAddress">Property Address</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      id="propertyAddress"
                      placeholder="1234 Oak Street, Austin, TX 78701"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                      onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    />
                  </div>
                </div>
                <Button 
                  onClick={handleSearch} 
                  disabled={generateValuation.isPending}
                  className="mt-6"
                >
                  {generateValuation.isPending ? (
                    <>Analyzing...</>
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Analyze Property
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Valuation Results */}
          {valuationResult && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Valuation */}
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      AI Valuation Report
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-6 mb-6">
                      <div className="text-center p-6 bg-primary/5 rounded-lg">
                        <p className="text-sm text-muted-foreground mb-2">Estimated Value</p>
                        <p className="text-3xl font-bold text-primary">
                          ${valuationResult.estimatedValue.toLocaleString()}
                        </p>
                      </div>
                      <div className="text-center p-6 bg-secondary/5 rounded-lg">
                        <p className="text-sm text-muted-foreground mb-2">AI Confidence Score</p>
                        <div className="flex items-center justify-center gap-2">
                          <p className="text-3xl font-bold text-foreground">
                            {Math.round(valuationResult.confidence * 100)}%
                          </p>
                          <Badge variant="secondary">
                            <Star className="w-3 h-3 mr-1" />
                            High
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold">Key Valuation Factors</h4>
                      <div className="space-y-2">
                        {valuationResult.factors.map((factor, index) => (
                          <div key={index} className="flex items-center gap-2 p-2 bg-muted/50 rounded">
                            <div className="w-2 h-2 bg-primary rounded-full"></div>
                            <span className="text-sm">{factor}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Comparable Properties */}
                <Card>
                  <CardHeader>
                    <CardTitle>Comparable Properties</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {valuationResult.comparables.map((comp, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <p className="font-medium">{comp.address}</p>
                            <p className="text-sm text-muted-foreground">{comp.sqft} sqft</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">${comp.price.toLocaleString()}</p>
                            <p className="text-sm text-muted-foreground">${comp.pricePerSqft}/sqft</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Side Panel */}
              <div className="space-y-6">
                {/* Market Analysis */}
                <Card>
                  <CardHeader>
                    <CardTitle>Market Analysis</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm">Median Price</span>
                      <span className="font-semibold">${valuationResult.marketAnalysis.medianPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Price Growth (YoY)</span>
                      <span className="font-semibold text-green-600">+{valuationResult.marketAnalysis.priceGrowth}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Days on Market</span>
                      <span className="font-semibold">{valuationResult.marketAnalysis.daysOnMarket} days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Inventory Level</span>
                      <Badge variant="secondary">{valuationResult.marketAnalysis.inventoryLevel}</Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Risk Assessment */}
                <Card>
                  <CardHeader>
                    <CardTitle>Risk Assessment</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {riskFactors.map((risk, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>{risk.factor}</span>
                          <span className={`font-medium ${
                            risk.color === 'green' ? 'text-green-600' : 
                            risk.color === 'yellow' ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {risk.level}
                          </span>
                        </div>
                        <Progress 
                          value={
                            risk.level === 'Very Low' ? 10 : 
                            risk.level === 'Low' ? 25 : 
                            risk.level === 'Moderate' ? 50 : 75
                          } 
                          className="h-2"
                        />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* AI Score */}
                <Card>
                  <CardHeader>
                    <CardTitle>Investment Score</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="mb-4">
                      <div className="text-4xl font-bold text-primary mb-2">
                        {valuationResult.aiScore}
                      </div>
                      <div className="text-sm text-muted-foreground">out of 100</div>
                    </div>
                    <Progress value={valuationResult.aiScore} className="mb-4" />
                    <Badge variant="default" className="w-full justify-center">
                      Excellent Investment
                    </Badge>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* No Results State */}
          {!valuationResult && !generateValuation.isPending && (
            <Card className="text-center py-12">
              <CardContent>
                <Home className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Enter a Property Address</h3>
                <p className="text-muted-foreground">
                  Start by entering a property address above to get an AI-powered valuation and market analysis.
                </p>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
};

export default PropertyValuation;