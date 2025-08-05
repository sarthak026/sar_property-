import { BarChart3, Home, Building, Shield, DollarSign, MessageCircle, Calculator, TrendingUp, Search, User } from 'lucide-react';
import { Link, useLocation } from 'wouter';

const sidebarItems = [
  { 
    name: 'Dashboard', 
    icon: Home, 
    path: '/',
    isActive: true 
  },
  { 
    name: 'Properties', 
    icon: Building, 
    path: '/properties' 
  },
  { 
    name: 'Investment Analyzer', 
    icon: Calculator, 
    path: '/analyzer' 
  },
  { 
    name: 'Property Valuation', 
    icon: Search, 
    path: '/valuation' 
  },
  { 
    name: 'Market Insights', 
    icon: TrendingUp, 
    path: '/market-insights' 
  },
  { 
    name: 'Insurance', 
    icon: Shield, 
    path: '/insurance' 
  },
  { 
    name: 'Income', 
    icon: DollarSign, 
    path: '/income' 
  },
  { 
    name: 'AI Chat', 
    icon: MessageCircle, 
    path: '/chat' 
  },
];

export const AppSidebar = () => {
  const [location] = useLocation();

  return (
    <div className="w-64 bg-card border-r border-border h-screen flex flex-col fixed left-0 top-0 z-40">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-heading font-semibold text-lg text-foreground">
            Property Dashboard
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2 flex-1">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path || item.isActive;
          return (
            <Link
              key={item.name}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-body">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Profile and Log Out at bottom */}
      <div className="p-4 space-y-2">
        <Link
          href="/profile"
          className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium text-muted-foreground hover:bg-muted hover:text-foreground w-full"
        >
          <User className="w-5 h-5" />
          <span className="font-body">Profile</span>
        </Link>
        <button className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium text-muted-foreground hover:bg-muted hover:text-foreground w-full">
          <div className="w-5 h-5 rounded-full bg-muted-foreground/20" />
          <span className="font-body">Log Out</span>
        </button>
      </div>
    </div>
  );
};