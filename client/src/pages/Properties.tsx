import { useState } from 'react';
import { Search, Home, MapPin, Eye, Grid, Heart, Star, DollarSign, Building } from 'lucide-react';
import { AppSidebar } from '@/components/AppSidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface Property {
  id: number;
  address: string;
  city: string;
  state: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  type: string;
  capRate: number;
  cashFlow: number;
  image: string;
  aiScore: number;
  description: string;
  yearBuilt: number;
  rentEstimate: number;
  neighborhood: string;
}

const Properties = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);

  // Sample property data
  const properties: Property[] = [
    {
      id: 1,
      address: '1234 Oak Street',
      city: 'Austin',
      state: 'TX',
      price: 450000,
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1800,
      type: 'Single Family',
      capRate: 8.2,
      cashFlow: 1200,
      image: '/api/placeholder/300/200',
      aiScore: 94,
      description: 'Beautiful single-family home in a growing neighborhood with excellent rental potential. Recently renovated with modern amenities.',
      yearBuilt: 2015,
      rentEstimate: 2800,
      neighborhood: 'East Austin'
    },
    {
      id: 2,
      address: '5678 Pine Avenue',
      city: 'Dallas',
      state: 'TX',
      price: 320000,
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1200,
      type: 'Condo',
      capRate: 7.8,
      cashFlow: 980,
      image: '/api/placeholder/300/200',
      aiScore: 91,
      description: 'Modern condo in downtown area with high rental demand. Great for young professionals and excellent appreciation potential.',
      yearBuilt: 2018,
      rentEstimate: 2200,
      neighborhood: 'Downtown Dallas'
    },
    {
      id: 3,
      address: '9012 Elm Road',
      city: 'Houston',
      state: 'TX',
      price: 280000,
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2200,
      type: 'Townhouse',
      capRate: 7.1,
      cashFlow: 750,
      image: '/api/placeholder/300/200',
      aiScore: 87,
      description: 'Spacious townhouse perfect for families. Located in established neighborhood with good schools and amenities.',
      yearBuilt: 2012,
      rentEstimate: 2400,
      neighborhood: 'West Houston'
    },
    {
      id: 4,
      address: '3456 Maple Drive',
      city: 'San Antonio',
      state: 'TX',
      price: 380000,
      bedrooms: 3,
      bathrooms: 2.5,
      sqft: 1650,
      type: 'Single Family',
      capRate: 6.9,
      cashFlow: 850,
      image: '/api/placeholder/300/200',
      aiScore: 83,
      description: 'Charming home in quiet residential area. Great for long-term rentals with stable tenant demand.',
      yearBuilt: 2010,
      rentEstimate: 2300,
      neighborhood: 'North San Antonio'
    },
    {
      id: 5,
      address: '7890 Cedar Lane',
      city: 'Fort Worth',
      state: 'TX',
      price: 295000,
      bedrooms: 2,
      bathrooms: 1.5,
      sqft: 1100,
      type: 'Duplex',
      capRate: 9.1,
      cashFlow: 1400,
      image: '/api/placeholder/300/200',
      aiScore: 89,
      description: 'Excellent duplex investment with both units occupied. Strong cash flow and minimal maintenance required.',
      yearBuilt: 2008,
      rentEstimate: 1800,
      neighborhood: 'South Fort Worth'
    },
    {
      id: 6,
      address: '2468 Birch Street',
      city: 'Plano',
      state: 'TX',
      price: 520000,
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2800,
      type: 'Single Family',
      capRate: 6.2,
      cashFlow: 650,
      image: '/api/placeholder/300/200',
      aiScore: 78,
      description: 'Luxury home in prestigious area. Higher price point but excellent appreciation potential and quality tenants.',
      yearBuilt: 2019,
      rentEstimate: 3500,
      neighborhood: 'Central Plano'
    }
  ];

  const filteredProperties = properties.filter(property =>
    property.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    property.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    property.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFavorite = (propertyId: number) => {
    setFavorites(prev =>
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const openPropertyDetails = (property: Property) => {
    setSelectedProperty(property);
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar />
      
      <div className="flex-1 ml-64 w-full">
        {/* Header */}
        <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Home className="w-5 h-5 text-primary" />
            <h1 className="font-heading font-semibold text-xl text-foreground">Properties</h1>
          </div>
          <Button className="gap-2">
            <Building className="w-4 h-4" />
            Add Property
          </Button>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* Search Bar */}
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="text"
                placeholder="Search properties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Grid className="w-4 h-4 mr-2" />
                Grid View
              </Button>
            </div>
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <Card key={property.id} className="group hover:shadow-lg transition-shadow cursor-pointer">
                <div className="relative">
                  <img
                    src={property.image}
                    alt={property.address}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(property.id);
                    }}
                    className="absolute top-3 right-3 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        favorites.includes(property.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'
                      }`}
                    />
                  </button>
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="bg-primary text-primary-foreground">
                      AI Score: {property.aiScore}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-4" onClick={() => openPropertyDetails(property)}>
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg">{property.address}</h3>
                      <p className="text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {property.city}, {property.state}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-2xl font-bold text-primary">
                          ${property.price.toLocaleString()}
                        </p>
                        <p className="text-sm text-muted-foreground">{property.type}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">Cap Rate: {property.capRate}%</p>
                        <p className="text-sm text-green-600">+${property.cashFlow}/mo</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{property.bedrooms} bed</span>
                      <span>{property.bathrooms} bath</span>
                      <span>{property.sqft.toLocaleString()} sqft</span>
                    </div>

                    <Button className="w-full" variant="outline">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <div className="text-center py-12">
              <Home className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No properties found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria</p>
            </div>
          )}
        </main>

        {/* Property Details Modal */}
        <Dialog open={!!selectedProperty} onOpenChange={() => setSelectedProperty(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            {selectedProperty && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold">
                    {selectedProperty.address}
                  </DialogTitle>
                  <p className="text-muted-foreground">
                    {selectedProperty.city}, {selectedProperty.state}
                  </p>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <img
                      src={selectedProperty.image}
                      alt={selectedProperty.address}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="bg-primary text-primary-foreground">
                        <Star className="w-3 h-3 mr-1" />
                        AI Score: {selectedProperty.aiScore}
                      </Badge>
                      <Badge variant="outline">{selectedProperty.type}</Badge>
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-primary mb-2">
                        ${selectedProperty.price.toLocaleString()}
                      </h3>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Bedrooms:</span>
                          <span className="ml-2 font-medium">{selectedProperty.bedrooms}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Bathrooms:</span>
                          <span className="ml-2 font-medium">{selectedProperty.bathrooms}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Square Feet:</span>
                          <span className="ml-2 font-medium">{selectedProperty.sqft.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Year Built:</span>
                          <span className="ml-2 font-medium">{selectedProperty.yearBuilt}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                      <div>
                        <p className="text-sm text-muted-foreground">Cap Rate</p>
                        <p className="text-lg font-bold text-green-600">{selectedProperty.capRate}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Monthly Cash Flow</p>
                        <p className="text-lg font-bold text-green-600">${selectedProperty.cashFlow}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Rent Estimate</p>
                        <p className="text-lg font-bold">${selectedProperty.rentEstimate}/mo</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Neighborhood</p>
                        <p className="text-lg font-bold">{selectedProperty.neighborhood}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-semibold mb-2">Property Description</h4>
                  <p className="text-muted-foreground">{selectedProperty.description}</p>
                </div>

                <div className="flex gap-3 mt-6">
                  <Button className="flex-1">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Analyze Investment
                  </Button>
                  <Button variant="outline" onClick={() => toggleFavorite(selectedProperty.id)}>
                    <Heart className={`w-4 h-4 mr-2 ${favorites.includes(selectedProperty.id) ? 'fill-red-500 text-red-500' : ''}`} />
                    {favorites.includes(selectedProperty.id) ? 'Remove from Favorites' : 'Add to Favorites'}
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Properties;