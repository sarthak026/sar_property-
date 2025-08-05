import { useState } from 'react';
import { Calculator, TrendingUp, DollarSign, PieChart, Target, AlertTriangle } from 'lucide-react';
import { AppSidebar } from '@/components/AppSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const InvestmentAnalyzer = () => {
  const [analysis, setAnalysis] = useState({
    purchasePrice: '',
    downPayment: '',
    monthlyRent: '',
    monthlyExpenses: '',
    appreciationRate: '3',
    loanTerm: '30',
    interestRate: '7'
  });

  const [results, setResults] = useState<{
    monthlyMortgage: string;
    monthlyCashFlow: string;
    annualCashFlow: string;
    cashOnCash: string;
    capRate: string;
    totalInvestment: number;
    loanAmount: string;
  } | null>(null);

  const calculateMetrics = () => {
    const price = parseFloat(analysis.purchasePrice) || 0;
    const down = parseFloat(analysis.downPayment) || 0;
    const rent = parseFloat(analysis.monthlyRent) || 0;
    const expenses = parseFloat(analysis.monthlyExpenses) || 0;
    const rate = parseFloat(analysis.interestRate) / 100;
    const term = parseFloat(analysis.loanTerm);

    const loanAmount = price - down;
    const monthlyRate = rate / 12;
    const totalPayments = term * 12;
    
    const monthlyMortgage = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    const monthlyCashFlow = rent - expenses - monthlyMortgage;
    const annualCashFlow = monthlyCashFlow * 12;
    const cashOnCash = down > 0 ? (annualCashFlow / down) * 100 : 0;
    const capRate = price > 0 ? ((rent * 12 - expenses * 12) / price) * 100 : 0;

    setResults({
      monthlyMortgage: monthlyMortgage.toFixed(2),
      monthlyCashFlow: monthlyCashFlow.toFixed(2),
      annualCashFlow: annualCashFlow.toFixed(2),
      cashOnCash: cashOnCash.toFixed(2),
      capRate: capRate.toFixed(2),
      totalInvestment: down,
      loanAmount: loanAmount.toFixed(2)
    });
  };

  const scenarios = [
    {
      name: 'Conservative',
      appreciation: '2%',
      vacancy: '8%',
      repairs: '$150/month',
      description: 'Safe assumptions for stable markets'
    },
    {
      name: 'Moderate',
      appreciation: '4%',
      vacancy: '5%',
      repairs: '$100/month',
      description: 'Balanced projections for growing markets'
    },
    {
      name: 'Aggressive',
      appreciation: '6%',
      vacancy: '3%',
      repairs: '$75/month',
      description: 'Optimistic projections for hot markets'
    }
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      
      <div className="flex-1 ml-64 w-full">
        {/* Header */}
        <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calculator className="w-5 h-5 text-primary" />
            <h1 className="font-heading font-semibold text-xl text-foreground">Investment Analyzer</h1>
          </div>
          <Badge variant="secondary" className="gap-1">
            <Target className="w-3 h-3" />
            AI Powered
          </Badge>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Input Form */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Property Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="purchasePrice">Purchase Price</Label>
                      <Input
                        id="purchasePrice"
                        type="number"
                        placeholder="450000"
                        value={analysis.purchasePrice}
                        onChange={(e) => setAnalysis(prev => ({ ...prev, purchasePrice: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="downPayment">Down Payment</Label>
                      <Input
                        id="downPayment"
                        type="number"
                        placeholder="90000"
                        value={analysis.downPayment}
                        onChange={(e) => setAnalysis(prev => ({ ...prev, downPayment: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="monthlyRent">Monthly Rent</Label>
                      <Input
                        id="monthlyRent"
                        type="number"
                        placeholder="2800"
                        value={analysis.monthlyRent}
                        onChange={(e) => setAnalysis(prev => ({ ...prev, monthlyRent: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="monthlyExpenses">Monthly Expenses</Label>
                      <Input
                        id="monthlyExpenses"
                        type="number"
                        placeholder="800"
                        value={analysis.monthlyExpenses}
                        onChange={(e) => setAnalysis(prev => ({ ...prev, monthlyExpenses: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="interestRate">Interest Rate (%)</Label>
                      <Input
                        id="interestRate"
                        type="number"
                        step="0.1"
                        placeholder="7.0"
                        value={analysis.interestRate}
                        onChange={(e) => setAnalysis(prev => ({ ...prev, interestRate: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="loanTerm">Loan Term (years)</Label>
                      <Select value={analysis.loanTerm} onValueChange={(value) => setAnalysis(prev => ({ ...prev, loanTerm: value }))}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 years</SelectItem>
                          <SelectItem value="20">20 years</SelectItem>
                          <SelectItem value="25">25 years</SelectItem>
                          <SelectItem value="30">30 years</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <Button onClick={calculateMetrics} className="w-full">
                    <Calculator className="w-4 h-4 mr-2" />
                    Calculate Investment Metrics
                  </Button>
                </CardContent>
              </Card>

              {/* Analysis Results */}
              {results && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5" />
                      Investment Analysis Results
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <p className="text-sm text-muted-foreground">Monthly Cash Flow</p>
                        <p className={`text-2xl font-bold ${parseFloat(results.monthlyCashFlow) > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          ${results.monthlyCashFlow}
                        </p>
                      </div>
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <p className="text-sm text-muted-foreground">Cap Rate</p>
                        <p className="text-2xl font-bold text-foreground">{results.capRate}%</p>
                      </div>
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <p className="text-sm text-muted-foreground">Cash-on-Cash</p>
                        <p className="text-2xl font-bold text-foreground">{results.cashOnCash}%</p>
                      </div>
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <p className="text-sm text-muted-foreground">Annual Cash Flow</p>
                        <p className={`text-2xl font-bold ${parseFloat(results.annualCashFlow) > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          ${results.annualCashFlow}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-2">
                      <div className="flex justify-between">
                        <span>Loan Amount:</span>
                        <span className="font-semibold">${parseFloat(results.loanAmount).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Monthly Mortgage:</span>
                        <span className="font-semibold">${results.monthlyMortgage}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Total Investment:</span>
                        <span className="font-semibold">${results.totalInvestment.toLocaleString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Scenarios Panel */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5" />
                    Investment Scenarios
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {scenarios.map((scenario, index) => (
                    <div key={index} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold">{scenario.name}</h4>
                        <Badge variant={index === 1 ? "default" : "secondary"}>
                          {scenario.appreciation}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{scenario.description}</p>
                      <div className="mt-2 space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span>Vacancy:</span>
                          <span>{scenario.vacancy}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Repairs:</span>
                          <span>{scenario.repairs}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Risk Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Market Risk</span>
                      <Badge variant="secondary">Moderate</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Liquidity Risk</span>
                      <Badge variant="secondary">High</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Vacancy Risk</span>
                      <Badge variant="secondary">Low</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Interest Rate Risk</span>
                      <Badge variant="destructive">High</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default InvestmentAnalyzer;