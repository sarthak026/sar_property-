import { useState } from 'react';
import { TrendingUp, MapPin, BarChart3, Users, Briefcase, AlertCircle } from 'lucide-react';
import { AppSidebar } from '@/components/AppSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useMutation, useQuery } from '@tanstack/react-query';

const MarketInsights = () => {
  const [selectedMarket, setSelectedMarket] = useState('Austin, TX');

  const generateInsights = useMutation({
    mutationFn: async (market: string) => {
      const response = await fetch('/api/market-insights/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ market })
      });
      if (!response.ok) throw new Error('Failed to generate insights');
      return response.json();
    }
  });

  const { data: marketInsights } = useQuery({
    queryKey: ['/api/market-insights', selectedMarket],
    enabled: false // We'll trigger manually
  });

  const handleGenerateInsights = () => {
    generateInsights.mutate(selectedMarket);
  };

  // Sample data for charts
  const priceData = [
    { month: 'Jan', price: 450000, rent: 2800 },
    { month: 'Feb', price: 455000, rent: 2820 },
    { month: 'Mar', price: 462000, rent: 2850 },
    { month: 'Apr', price: 468000, rent: 2880 },
    { month: 'May', price: 475000, rent: 2900 },
    { month: 'Jun', price: 482000, rent: 2920 }
  ];

  const neighborhoodData = [
    { name: 'Downtown', score: 92, growth: 8.5, avgPrice: 650000 },
    { name: 'South Austin', score: 89, growth: 7.2, avgPrice: 520000 },
    { name: 'East Austin', score: 85, growth: 9.1, avgPrice: 480000 },
    { name: 'North Austin', score: 83, growth: 6.8, avgPrice: 445000 },
    { name: 'West Austin', score: 87, growth: 5.9, avgPrice: 780000 }
  ];

  const topMarkets = [
    { city: 'Austin, TX', growth: '+12.5%', rating: 'A+', population: '2.3M' },
    { city: 'Nashville, TN', growth: '+11.2%', rating: 'A', population: '1.4M' },
    { city: 'Tampa, FL', growth: '+10.8%', rating: 'A', population: '3.2M' },
    { city: 'Phoenix, AZ', growth: '+9.5%', rating: 'B+', population: '5.0M' },
    { city: 'Raleigh, NC', growth: '+8.9%', rating: 'B+', population: '1.8M' }
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      
      <div className="flex-1 ml-64 w-full">
        {/* Header */}
        <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BarChart3 className="w-5 h-5 text-primary" />
            <h1 className="font-heading font-semibold text-xl text-foreground">Market Insights</h1>
          </div>
          <Badge variant="secondary" className="gap-1">
            <TrendingUp className="w-3 h-3" />
            Live Data
          </Badge>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* Market Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Market for Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <Input
                    placeholder="Enter city and state (e.g., Austin, TX)"
                    value={selectedMarket}
                    onChange={(e) => setSelectedMarket(e.target.value)}
                  />
                </div>
                <Button 
                  onClick={handleGenerateInsights}
                  disabled={generateInsights.isPending}
                >
                  {generateInsights.isPending ? 'Analyzing...' : 'Analyze Market'}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Market Overview</TabsTrigger>
              <TabsTrigger value="trends">Trends & Growth</TabsTrigger>
              <TabsTrigger value="neighborhoods">Neighborhoods</TabsTrigger>
              <TabsTrigger value="forecasts">AI Forecasts</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Median Price</p>
                        <p className="text-2xl font-bold">$482K</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <BarChart3 className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Price Growth (YoY)</p>
                        <p className="text-2xl font-bold text-green-600">+8.5%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Users className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Population Growth</p>
                        <p className="text-2xl font-bold text-blue-600">+2.3%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Briefcase className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Job Growth</p>
                        <p className="text-2xl font-bold text-purple-600">+4.1%</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Top Markets */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Top Investment Markets</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {topMarkets.map((market, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                              {index + 1}
                            </div>
                            <div>
                              <p className="font-medium">{market.city}</p>
                              <p className="text-sm text-muted-foreground">Pop: {market.population}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge variant="secondary">{market.rating}</Badge>
                            <p className="text-sm font-semibold text-green-600">{market.growth}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Market Alerts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3 p-3 bg-green-50 border-l-4 border-green-500 rounded">
                        <AlertCircle className="w-5 h-5 text-green-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-green-800">Opportunity Alert</p>
                          <p className="text-sm text-green-700">East Austin showing strong upzoning potential with 15% price appreciation expected.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3 p-3 bg-blue-50 border-l-4 border-blue-500 rounded">
                        <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-blue-800">Market Update</p>
                          <p className="text-sm text-blue-700">New tech companies announcing Austin expansions, expect increased rental demand.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3 p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded">
                        <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-yellow-800">Caution</p>
                          <p className="text-sm text-yellow-700">Interest rate changes may impact affordability in luxury segments.</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="trends" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Price & Rent Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={priceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip formatter={(value, name) => [
                          name === 'price' ? `$${value.toLocaleString()}` : `$${value}`,
                          name === 'price' ? 'Median Price' : 'Median Rent'
                        ]} />
                        <Line type="monotone" dataKey="price" stroke="#8884d8" strokeWidth={2} />
                        <Line type="monotone" dataKey="rent" stroke="#82ca9d" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Market Indicators</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Inventory Levels</span>
                      <Badge variant="destructive">Low (2.1 months)</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Days on Market</span>
                      <span className="font-semibold">28 days</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Price-to-Rent Ratio</span>
                      <span className="font-semibold">18.2x</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Cap Rate Average</span>
                      <span className="font-semibold">6.2%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Vacancy Rate</span>
                      <Badge variant="secondary">4.5%</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="neighborhoods" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Neighborhood Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {neighborhoodData.map((neighborhood, index) => (
                      <div key={index} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold">{neighborhood.name}</h4>
                          <Badge variant={neighborhood.score > 90 ? "default" : neighborhood.score > 85 ? "secondary" : "outline"}>
                            Score: {neighborhood.score}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Growth Rate:</span>
                            <span className="ml-2 font-semibold text-green-600">+{neighborhood.growth}%</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Avg Price:</span>
                            <span className="ml-2 font-semibold">${neighborhood.avgPrice.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="forecasts" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>AI Market Predictions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-primary/5 rounded-lg">
                      <h4 className="font-semibold mb-2">12-Month Forecast</h4>
                      <p className="text-sm text-muted-foreground mb-2">Expected price appreciation: <strong className="text-primary">+6.5%</strong></p>
                      <p className="text-sm text-muted-foreground">Confidence level: <strong>87%</strong></p>
                    </div>
                    
                    <div className="p-4 bg-secondary/5 rounded-lg">
                      <h4 className="font-semibold mb-2">5-Year Outlook</h4>
                      <p className="text-sm text-muted-foreground mb-2">Projected annual growth: <strong className="text-primary">+4.2%</strong></p>
                      <p className="text-sm text-muted-foreground">Market stability: <strong>High</strong></p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Investment Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 p-2 bg-green-50 rounded">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm">Focus on East Austin for maximum appreciation</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">Multi-family properties showing strong demand</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-purple-50 rounded">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm">Consider BTR developments near tech corridors</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-orange-50 rounded">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span className="text-sm">Monitor interest rate impacts on luxury segment</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
};

export default MarketInsights;