import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, ArrowRight, AlertTriangle } from 'lucide-react';
import { foodAllergens } from '@/data/foodAllergens';

export default function FoodAllergiesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Allergens' },
    { id: 'common', name: 'Common Allergens' },
    { id: 'additional', name: 'Additional Allergens' },
    { id: 'regional', name: 'Regional Allergens' }
  ];

  const filteredAllergens = useMemo(() => {
    let filtered = foodAllergens;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(allergen => allergen.category === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(allergen =>
        allergen.name.toLowerCase().includes(query) ||
        allergen.description.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [selectedCategory, searchQuery]);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      common: 'bg-destructive/10 text-destructive',
      additional: 'bg-warning/10 text-warning',
      regional: 'bg-info/10 text-info'
    };
    return colors[category] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://miaoda-site-img.s3cdn.medo.dev/images/c5df7493-6fcf-4ecb-ad43-62f12daa7057.jpg"
          alt="Food allergy background"
          className="w-full h-full object-cover opacity-5"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-8 xl:py-12">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="mb-4 text-4xl font-bold xl:text-5xl">Food Allergies & Intolerances Guide</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Comprehensive information on 30+ food allergens with identification guides, hidden sources, and management strategies.
        </p>
      </div>

      {/* Search */}
      <div className="mb-8">
        <div className="relative mx-auto max-w-2xl">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search food allergens..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
        <TabsList className="grid w-full grid-cols-2 xl:grid-cols-4 h-auto">
          {categories.map((category) => (
            <TabsTrigger key={category.id} value={category.id}>
              {category.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Showing {filteredAllergens.length} allergen{filteredAllergens.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Allergens Grid */}
      {filteredAllergens.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredAllergens.map((allergen) => (
            <Link key={allergen.id} to={`/food-allergies/${allergen.id}`}>
              <Card className="h-full transition-all hover:shadow-lg hover:border-destructive/50">
                <CardHeader>
                  <div className="mb-2 flex items-start justify-between">
                    <Badge className={getCategoryColor(allergen.category)}>
                      {allergen.category}
                    </Badge>
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                  </div>
                  <CardTitle className="text-xl">{allergen.name}</CardTitle>
                  <CardDescription className="line-clamp-3">
                    {allergen.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="mb-1 text-sm font-semibold">Common Sources:</p>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {allergen.commonSources.slice(0, 4).join(', ')}
                        {allergen.commonSources.length > 4 && '...'}
                      </p>
                    </div>
                    <div>
                      <p className="mb-1 text-sm font-semibold text-warning">Hidden Sources:</p>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {allergen.hiddenSources.slice(0, 3).join(', ')}
                        {allergen.hiddenSources.length > 3 && '...'}
                      </p>
                    </div>
                    <Button variant="ghost" className="group w-full">
                      View Full Details
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center">
          <p className="text-lg text-muted-foreground">
            No allergens found matching your search.
          </p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}

      {/* Info Banners */}
      <div className="mt-12 space-y-4">
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-6">
          <h3 className="mb-2 font-semibold text-destructive">Emergency Allergy Response</h3>
          <p className="mb-4 text-sm text-muted-foreground">
            If you experience severe allergic reactions (anaphylaxis), seek immediate medical attention and use your epinephrine auto-injector if prescribed.
          </p>
          <Link to="/emergency">
            <Button variant="destructive">View Emergency Protocols</Button>
          </Link>
        </div>

        <div className="rounded-lg border border-border bg-muted/30 p-6">
          <h3 className="mb-2 font-semibold">Need Personalized Allergen Management?</h3>
          <p className="mb-4 text-sm text-muted-foreground">
            Complete our health questionnaire to receive customized dietary guidance that considers your specific food allergies and intolerances.
          </p>
          <Link to="/questionnaire">
            <Button>Complete Health Questionnaire</Button>
          </Link>
        </div>
      </div>
    </div>
    </div>
  );
}
