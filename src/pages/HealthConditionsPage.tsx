import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, ArrowRight, Heart, Activity, Pill } from 'lucide-react';
import { healthConditions } from '@/data/healthConditions';

export default function HealthConditionsPage() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || 'all');

  const categories = [
    { id: 'all', name: 'All Conditions', icon: <Heart className="h-4 w-4" /> },
    { id: 'metabolic', name: 'Metabolic Disorders', icon: <Activity className="h-4 w-4" /> },
    { id: 'cardiovascular', name: 'Cardiovascular', icon: <Heart className="h-4 w-4" /> },
    { id: 'digestive', name: 'Digestive Disorders', icon: <Activity className="h-4 w-4" /> },
    { id: 'kidney-liver', name: 'Kidney & Liver', icon: <Pill className="h-4 w-4" /> },
    { id: 'endocrine', name: 'Endocrine Disorders', icon: <Activity className="h-4 w-4" /> },
    { id: 'autoimmune', name: 'Autoimmune', icon: <Activity className="h-4 w-4" /> },
    { id: 'mental-health', name: 'Mental Health', icon: <Heart className="h-4 w-4" /> },
    { id: 'other', name: 'Other Conditions', icon: <Pill className="h-4 w-4" /> }
  ];

  const filteredConditions = useMemo(() => {
    let filtered = healthConditions;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(condition => condition.category === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(condition =>
        condition.name.toLowerCase().includes(query) ||
        condition.description.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [selectedCategory, searchQuery]);

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      metabolic: 'bg-primary/10 text-primary',
      cardiovascular: 'bg-destructive/10 text-destructive',
      digestive: 'bg-warning/10 text-warning',
      'kidney-liver': 'bg-secondary/10 text-secondary',
      endocrine: 'bg-info/10 text-info',
      autoimmune: 'bg-chart-4/10 text-chart-4',
      'mental-health': 'bg-chart-5/10 text-chart-5',
      other: 'bg-muted text-muted-foreground'
    };
    return colors[category] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://miaoda-site-img.s3cdn.medo.dev/images/c5df7493-6fcf-4ecb-ad43-62f12daa7057.jpg"
          alt="Health background"
          className="w-full h-full object-cover opacity-5"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-8 xl:py-12">
        {/* Header */}
        <div className="mb-8 text-center animate-fade-in-up">
          <h1 className="mb-4 text-4xl font-bold xl:text-5xl bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Health Conditions Database
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Comprehensive dietary guidance for 40+ health conditions. Find personalized recommendations for your specific needs.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8 animate-fade-in-up stagger-1">
          <div className="relative mx-auto max-w-2xl">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search health conditions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-2 border-primary/20 focus:border-primary shadow-lg"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8 animate-fade-in-up stagger-2">
          <TabsList className="grid w-full grid-cols-3 xl:grid-cols-9 h-auto gap-2 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 p-2">
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="flex items-center gap-2 text-xs xl:text-sm data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-secondary data-[state=active]:text-white transition-all duration-300 hover:scale-105"
              >
                {category.icon}
                <span className="hidden xl:inline">{category.name}</span>
                <span className="xl:hidden">{category.name.split(' ')[0]}</span>
              </TabsTrigger>
            ))}
          </TabsList>
      </Tabs>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Showing {filteredConditions.length} condition{filteredConditions.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Conditions Grid */}
      {filteredConditions.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredConditions.map((condition, index) => (
            <Link key={condition.id} to={`/health-conditions/${condition.id}`}>
              <Card className="h-full transition-all duration-300 hover:shadow-2xl border-2 hover:border-primary/50 card-3d group overflow-hidden animate-fade-in-scale" style={{ animationDelay: `${index * 0.05}s` }}>
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-300"></div>
                
                <CardHeader className="relative z-10">
                  <div className="mb-2 flex items-start justify-between">
                    <Badge className={`${getCategoryColor(condition.category)} transition-transform duration-300 group-hover:scale-110`}>
                      {condition.category.replace('-', ' ')}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{condition.name}</CardTitle>
                  <CardDescription className="line-clamp-3">
                    {condition.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="space-y-3">
                    <div>
                      <p className="mb-1 text-sm font-semibold text-success">Recommended Foods:</p>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {condition.recommendedFoods.slice(0, 3).join(', ')}
                        {condition.recommendedFoods.length > 3 && '...'}
                      </p>
                    </div>
                    <div>
                      <p className="mb-1 text-sm font-semibold text-destructive">Foods to Avoid:</p>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {condition.foodsToAvoid.slice(0, 3).join(', ')}
                        {condition.foodsToAvoid.length > 3 && '...'}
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
            No health conditions found matching your search.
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

      {/* Info Banner */}
      <div className="mt-12 rounded-lg border border-border bg-muted/30 p-6">
        <h3 className="mb-2 font-semibold">Need Personalized Recommendations?</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          Complete our health questionnaire to receive customized dietary guidance based on your specific health conditions and lifestyle.
        </p>
        <Link to="/questionnaire">
          <Button>Complete Health Questionnaire</Button>
        </Link>
      </div>
      </div>
    </div>
  );
}
