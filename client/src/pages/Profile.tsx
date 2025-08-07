import { useState } from 'react';
import { User, Settings, CreditCard, Bell, Shield, Camera, Save, Edit } from 'lucide-react';
import { AppSidebar } from '@/components/AppSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';

const Profile = () => {
  const [userProfile, setUserProfile] = useState({
    firstName: 'Sarthak',
    lastName: 'Kumar',
    email: 'sarthak@example.com',
    username: 'sarthak',
    phone: '+1 (555) 123-4567',
    bio: 'Real estate investor focused on multi-family properties in high-growth markets.',
    location: 'Austin, TX',
    company: 'Kumar Investments',
    website: 'https://kumarinvestments.com'
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    dealAlerts: true,
    marketUpdates: true,
    weeklyReports: false,
    pushNotifications: true,
    theme: 'light',
    language: 'en',
    timezone: 'America/Chicago'
  });

  const [planInfo] = useState({
    current: 'Professional',
    features: [
      'Unlimited property analysis',
      'Advanced AI insights',
      'Market forecasting',
      'Priority support',
      'API access',
      'Custom reports'
    ],
    billing: {
      amount: 49,
      period: 'month',
      nextBilling: '2024-02-15'
    }
  });

  const handleProfileUpdate = () => {
    // API call to update profile
    console.log('Updating profile:', userProfile);
  };

  const handlePreferencesUpdate = () => {
    // API call to update preferences
    console.log('Updating preferences:', preferences);
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      
      <div className="flex-1 ml-64 w-full">
        {/* Header */}
        <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-primary" />
            <h1 className="font-heading font-semibold text-xl text-foreground">Profile & Settings</h1>
          </div>
          <Badge variant="secondary" className="gap-1">
            <Shield className="w-3 h-3" />
            {planInfo.current} Plan
          </Badge>
        </header>

        {/* Main Content */}
        <main className="p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Profile Header */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                      {userProfile.firstName[0]}{userProfile.lastName[0]}
                    </div>
                    <Button size="icon" variant="secondary" className="absolute -bottom-2 -right-2 w-8 h-8">
                      <Camera className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground">{userProfile.firstName} {userProfile.lastName}</h2>
                    <p className="text-muted-foreground">{userProfile.email}</p>
                    <p className="text-sm text-muted-foreground mt-1">{userProfile.bio}</p>
                    <div className="flex items-center gap-4 mt-3">
                      <Badge variant="outline">{userProfile.location}</Badge>
                      <Badge variant="outline">{userProfile.company}</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="profile" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="preferences">Preferences</TabsTrigger>
                <TabsTrigger value="billing">Billing</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
              </TabsList>

              <TabsContent value="profile" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Edit className="w-5 h-5" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={userProfile.firstName}
                          onChange={(e) => setUserProfile(prev => ({ ...prev, firstName: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={userProfile.lastName}
                          onChange={(e) => setUserProfile(prev => ({ ...prev, lastName: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={userProfile.email}
                          onChange={(e) => setUserProfile(prev => ({ ...prev, email: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          value={userProfile.phone}
                          onChange={(e) => setUserProfile(prev => ({ ...prev, phone: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          value={userProfile.location}
                          onChange={(e) => setUserProfile(prev => ({ ...prev, location: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="company">Company</Label>
                        <Input
                          id="company"
                          value={userProfile.company}
                          onChange={(e) => setUserProfile(prev => ({ ...prev, company: e.target.value }))}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <Input
                        id="bio"
                        value={userProfile.bio}
                        onChange={(e) => setUserProfile(prev => ({ ...prev, bio: e.target.value }))}
                        placeholder="Tell us about your investment focus..."
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        value={userProfile.website}
                        onChange={(e) => setUserProfile(prev => ({ ...prev, website: e.target.value }))}
                        placeholder="https://..."
                      />
                    </div>

                    <Button onClick={handleProfileUpdate} className="w-full">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="preferences" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="w-5 h-5" />
                      Notifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Email Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                      </div>
                      <Switch
                        checked={preferences.emailNotifications}
                        onCheckedChange={(checked) => 
                          setPreferences(prev => ({ ...prev, emailNotifications: checked }))
                        }
                      />
                    </div>
                    
                    <Separator />
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Deal Alerts</p>
                        <p className="text-sm text-muted-foreground">Get notified of new investment opportunities</p>
                      </div>
                      <Switch
                        checked={preferences.dealAlerts}
                        onCheckedChange={(checked) => 
                          setPreferences(prev => ({ ...prev, dealAlerts: checked }))
                        }
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Market Updates</p>
                        <p className="text-sm text-muted-foreground">Stay informed about market changes</p>
                      </div>
                      <Switch
                        checked={preferences.marketUpdates}
                        onCheckedChange={(checked) => 
                          setPreferences(prev => ({ ...prev, marketUpdates: checked }))
                        }
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Weekly Reports</p>
                        <p className="text-sm text-muted-foreground">Receive weekly investment summaries</p>
                      </div>
                      <Switch
                        checked={preferences.weeklyReports}
                        onCheckedChange={(checked) => 
                          setPreferences(prev => ({ ...prev, weeklyReports: checked }))
                        }
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="w-5 h-5" />
                      App Preferences
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="theme">Theme</Label>
                        <Select value={preferences.theme} onValueChange={(value) => 
                          setPreferences(prev => ({ ...prev, theme: value }))
                        }>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="light">Light</SelectItem>
                            <SelectItem value="dark">Dark</SelectItem>
                            <SelectItem value="system">System</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="timezone">Timezone</Label>
                        <Select value={preferences.timezone} onValueChange={(value) => 
                          setPreferences(prev => ({ ...prev, timezone: value }))
                        }>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="America/New_York">Eastern Time</SelectItem>
                            <SelectItem value="America/Chicago">Central Time</SelectItem>
                            <SelectItem value="America/Denver">Mountain Time</SelectItem>
                            <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <Button onClick={handlePreferencesUpdate} className="w-full">
                      <Save className="w-4 h-4 mr-2" />
                      Save Preferences
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="billing" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5" />
                      Current Plan
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold">{planInfo.current} Plan</h3>
                        <p className="text-muted-foreground">
                          ${planInfo.billing.amount}/{planInfo.billing.period}
                        </p>
                      </div>
                      <Badge variant="default" className="text-lg px-4 py-2">
                        ${planInfo.billing.amount}/{planInfo.billing.period}
                      </Badge>
                    </div>

                    <div className="space-y-2 mb-6">
                      <h4 className="font-semibold">Plan Features:</h4>
                      {planInfo.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 bg-muted/50 rounded-lg mb-4">
                      <p className="text-sm">
                        <strong>Next billing date:</strong> {planInfo.billing.nextBilling}
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <Button variant="outline" className="flex-1">
                        Change Plan
                      </Button>
                      <Button variant="outline" className="flex-1">
                        Billing History
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="security" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Security Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="currentPassword">Current Password</Label>
                        <Input id="currentPassword" type="password" />
                      </div>
                      <div>
                        <Label htmlFor="newPassword">New Password</Label>
                        <Input id="newPassword" type="password" />
                      </div>
                      <div>
                        <Label htmlFor="confirmPassword">Confirm New Password</Label>
                        <Input id="confirmPassword" type="password" />
                      </div>
                      
                      <Button className="w-full">
                        Update Password
                      </Button>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h4 className="font-semibold">Two-Factor Authentication</h4>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Enable 2FA</p>
                          <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                        </div>
                        <Button variant="outline">
                          Setup 2FA
                        </Button>
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-4">
                      <h4 className="font-semibold">Account Actions</h4>
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full">
                          Download Account Data
                        </Button>
                        <Button variant="destructive" className="w-full">
                          Delete Account
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profile;