import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Router, Route, Switch } from "wouter";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Properties from "./pages/Properties";
import Insurance from "./pages/Insurance";
import Income from "./pages/Income";
import Chat from "./pages/Chat";
import InvestmentAnalyzer from "./pages/InvestmentAnalyzer";
import PropertyValuation from "./pages/PropertyValuation";
import MarketInsights from "./pages/MarketInsights";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Router>
        <Switch>
          <Route path="/" component={Dashboard} />
          <Route path="/properties" component={Properties} />
          <Route path="/insurance" component={Insurance} />
          <Route path="/income" component={Income} />
          <Route path="/chat" component={Chat} />
          <Route path="/analyzer" component={InvestmentAnalyzer} />
          <Route path="/valuation" component={PropertyValuation} />
          <Route path="/market-insights" component={MarketInsights} />
          <Route path="/profile" component={Profile} />
          <Route component={NotFound} />
        </Switch>
      </Router>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
