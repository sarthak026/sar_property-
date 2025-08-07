import { TrendingUp, DollarSign, Building, Calculator, Search, BarChart3, Zap, Star, AlertCircle, ArrowUpRight, Plus } from 'lucide-react';
import { AppSidebar } from '@/components/AppSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Link } from 'wouter';

const Dashboard = () => {
  // Sample data for charts
  const revenueData = [
    { month: 'Jan', revenue: 45000, properties: 12, capRate: 6.2 },
    { month: 'Feb', revenue: 47000, properties: 12, capRate: 6.3 },
    { month: 'Mar', revenue: 48500, properties: 13, capRate: 6.4 },
    { month: 'Apr', revenue: 52000, properties: 14, capRate: 6.5 },
    { month: 'May', revenue: 54000, properties: 15, capRate: 6.6 },
    { month: 'Jun', revenue: 56000, properties: 15, capRate: 6.7 },
  ];

  const portfolioData = [
    { type: 'Single Family', count: 8, value: 2400000, color: '#8884d8' },
    { type: 'Multi-Family', count: 4, value: 1800000, color: '#82ca9d' },
    { type: 'Commercial', count: 2, value: 3200000, color: '#ffc658' },
    { type: 'Land', count: 1, value: 200000, color: '#ff7300' },
  ];

  const topProperties = [
    { address: '1234 Oak Street, Austin, TX', aiScore: 94, capRate: 8.2, cashFlow: 1200, appreciation: '+12%' },
    { address: '5678 Pine Avenue, Dallas, TX', aiScore: 91, capRate: 7.8, cashFlow: 980, appreciation: '+8%' },
    { address: '9012 Elm Road, Houston, TX', aiScore: 87, capRate: 7.1, cashFlow: 750, appreciation: '+5%' },
  ];

  const marketAlerts = [
    { type: 'opportunity', message: 'East Austin market showing 15% growth potential', priority: 'high' },
    { type: 'risk', message: 'Interest rate changes may impact luxury segment', priority: 'medium' },
    { type: 'update', message: 'New tech companies announcing Austin expansions', priority: 'low' },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      
      <div className="flex-1 ml-64 w-full">
        {/* Header */}
        <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BarChart3 className="w-5 h-5 text-primary" />
            <h1 className="font-heading font-semibold text-xl text-foreground">Investment Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="gap-1">
              <Zap className="w-3 h-3" />
              AI Powered
            </Badge>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Property
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Portfolio Value</p>
                    <p className="text-2xl font-bold text-foreground">$7.6M</p>
                    <p className="text-xs text-green-600 flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" />
                      +12.5% from last month
                    </p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-full">
                    <DollarSign className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Properties</p>
                    <p className="text-2xl font-bold text-foreground">15</p>
                    <p className="text-xs text-blue-600 flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" />
                      +3 this quarter
                    </p>
                  </div>
                  <div className="p-3 bg-blue-100 rounded-full">
                    <Building className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Monthly Cash Flow</p>
                    <p className="text-2xl font-bold text-foreground">$8,450</p>
                    <p className="text-xs text-green-600 flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" />
                      +8.2% vs target
                    </p>
                  </div>
                  <div className="p-3 bg-green-100 rounded-full">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Avg Cap Rate</p>
                    <p className="text-2xl font-bold text-foreground">6.7%</p>
                    <p className="text-xs text-purple-600 flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" />
                      Above market avg
                    </p>
                  </div>
                  <div className="p-3 bg-purple-100 rounded-full">
                    <Calculator className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Trend */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Revenue & Portfolio Growth
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [
                      name === 'revenue' ? `$${value.toLocaleString()}` : `${value}%`,
                      name === 'revenue' ? 'Revenue' : 'Cap Rate'
                    ]} />
                    <Line type="monotone" dataKey="revenue" stroke="#8884d8" strokeWidth={2} />
                    <Line type="monotone" dataKey="capRate" stroke="#82ca9d" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Portfolio Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="w-5 h-5" />
                  Portfolio Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={portfolioData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {portfolioData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Value']} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {portfolioData.map((item, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span>{item.type} ({item.count})</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Top Performing Properties */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="w-5 h-5" />
                    Top Performing Properties
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topProperties.map((property, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{property.address}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <Badge variant="secondary">Score: {property.aiScore}</Badge>
                            <span className="text-sm text-muted-foreground">Cap Rate: {property.capRate}%</span>
                            <span className="text-sm text-green-600">Cash Flow: ${property.cashFlow}/mo</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline" className="text-green-600">
                            {property.appreciation}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions & Alerts */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/analyzer">
                    <Button variant="outline" className="w-full justify-start">
                      <Calculator className="w-4 h-4 mr-2" />
                      Investment Analyzer
                    </Button>
                  </Link>
                  <Link href="/valuation">
                    <Button variant="outline" className="w-full justify-start">
                      <Search className="w-4 h-4 mr-2" />
                      Property Valuation
                    </Button>
                  </Link>
                  <Link href="/market-insights">
                    <Button variant="outline" className="w-full justify-start">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Market Insights
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Market Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Market Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {marketAlerts.map((alert, index) => (
                    <div key={index} className={`p-3 rounded-lg border-l-4 ${
                      alert.priority === 'high' ? 'bg-red-50 border-red-500' :
                      alert.priority === 'medium' ? 'bg-yellow-50 border-yellow-500' :
                      'bg-blue-50 border-blue-500'
                    }`}>
                      <p className="text-sm font-medium">{alert.message}</p>
                      <Badge 
                        variant="secondary" 
                        className="mt-1 text-xs"
                      >
                        {alert.priority} priority
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;