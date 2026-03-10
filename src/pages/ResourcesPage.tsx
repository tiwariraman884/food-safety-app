import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { BookOpen, Download, Video, FileText, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function ResourcesPage() {
  const [selectedResources, setSelectedResources] = useState<string[]>([]);
  const [downloadStatus, setDownloadStatus] = useState('');

  const resources = [
    {
      id: 'diabetes-meal-plan',
      category: 'Meal Plans',
      title: 'Diabetes-Friendly Meal Plan',
      description: '7-day meal plan with carb counting',
      size: '2.4 MB',
      format: 'PDF',
      icon: <FileText className="h-5 w-5" />,
      url: 'https://www.cdc.gov/diabetes/pdfs/managing/Diabetes-Meal-Planning.pdf'
    },
    {
      id: 'heart-healthy-plan',
      category: 'Meal Plans',
      title: 'Heart-Healthy DASH Diet Plan',
      description: 'Low sodium, high potassium meals',
      size: '2.1 MB',
      format: 'PDF',
      icon: <FileText className="h-5 w-5" />,
      url: 'https://www.nhlbi.nih.gov/files/docs/public/heart/new_dash.pdf'
    },
    {
      id: 'gluten-free-plan',
      category: 'Meal Plans',
      title: 'Gluten-Free Meal Plan',
      description: 'Safe meals for celiac disease',
      size: '1.8 MB',
      format: 'PDF',
      icon: <FileText className="h-5 w-5" />,
      url: 'https://celiac.org/wp-content/uploads/2021/10/Gluten-Free-Diet-Guide.pdf'
    },
    {
      id: 'vegetarian-plan',
      category: 'Meal Plans',
      title: 'Vegetarian Protein-Rich Plan',
      description: 'Plant-based protein sources',
      size: '2.0 MB',
      format: 'PDF',
      icon: <FileText className="h-5 w-5" />,
      url: 'https://www.eatright.org/-/media/files/eatright-documents/national-nutrition-month/vegetarian-nutrition.pdf'
    },
    {
      id: 'weight-loss-plan',
      category: 'Meal Plans',
      title: 'Weight Loss Meal Plan',
      description: 'Calorie-controlled balanced meals',
      size: '2.3 MB',
      format: 'PDF',
      icon: <FileText className="h-5 w-5" />,
      url: 'https://www.niddk.nih.gov/health-information/weight-management/healthy-eating-physical-activity-for-life'
    },
    {
      id: 'kidney-friendly-plan',
      category: 'Meal Plans',
      title: 'Kidney-Friendly Diet Plan',
      description: 'Low phosphorus and potassium',
      size: '1.9 MB',
      format: 'PDF',
      icon: <FileText className="h-5 w-5" />,
      url: 'https://www.kidney.org/sites/default/files/docs/kidney_disease_diet_plan.pdf'
    },
    {
      id: 'grocery-list',
      category: 'Shopping Lists',
      title: 'Healthy Grocery Shopping List',
      description: 'Complete shopping guide',
      size: '0.8 MB',
      format: 'PDF',
      icon: <Download className="h-5 w-5" />,
      url: 'https://www.heart.org/-/media/files/healthy-living/healthy-eating/eat-smart/nutrition-center/grocery-shopping-list.pdf'
    },
    {
      id: 'allergen-free-guide',
      category: 'Shopping Lists',
      title: 'Allergen-Free Shopping Guide',
      description: 'Safe food alternatives',
      size: '1.2 MB',
      format: 'PDF',
      icon: <Download className="h-5 w-5" />,
      url: 'https://www.foodallergy.org/sites/default/files/2021-03/FARE-Food-Allergy-Guide.pdf'
    },
    {
      id: 'budget-foods',
      category: 'Shopping Lists',
      title: 'Budget-Friendly Healthy Foods',
      description: 'Affordable nutrition options',
      size: '0.9 MB',
      format: 'PDF',
      icon: <Download className="h-5 w-5" />,
      url: 'https://www.choosemyplate.gov/sites/default/files/budget/BudgetCookbook.pdf'
    },
    {
      id: 'seasonal-produce',
      category: 'Shopping Lists',
      title: 'Seasonal Produce Guide',
      description: 'Monthly produce calendar',
      size: '1.5 MB',
      format: 'PDF',
      icon: <Download className="h-5 w-5" />,
      url: 'https://www.ams.usda.gov/sites/default/files/media/Seasonal%20Produce%20Guide.pdf'
    },
    {
      id: 'recipe-database',
      category: 'Recipes',
      title: '100+ Healthy Recipes Collection',
      description: 'With full nutrition information',
      size: '8.5 MB',
      format: 'PDF',
      icon: <BookOpen className="h-5 w-5" />,
      url: 'https://www.heart.org/-/media/files/healthy-living/healthy-eating/eat-smart/nutrition-center/simple-cooking-with-heart.pdf'
    },
    {
      id: 'quick-meals',
      category: 'Recipes',
      title: 'Quick 30-Minute Meals',
      description: 'Fast and healthy recipes',
      size: '3.2 MB',
      format: 'PDF',
      icon: <BookOpen className="h-5 w-5" />,
      url: 'https://www.choosemyplate.gov/sites/default/files/tentips/DGTipsheet1ChooseMyPlate.pdf'
    },
    {
      id: 'batch-cooking',
      category: 'Recipes',
      title: 'Batch Cooking Recipes',
      description: 'Meal prep made easy',
      size: '2.8 MB',
      format: 'PDF',
      icon: <BookOpen className="h-5 w-5" />,
      url: 'https://www.eatright.org/-/media/files/eatright-documents/national-nutrition-month/meal-prep-guide.pdf'
    },
    {
      id: 'allergen-free-recipes',
      category: 'Recipes',
      title: 'Allergen-Free Recipes',
      description: 'Safe for common allergies',
      size: '3.5 MB',
      format: 'PDF',
      icon: <BookOpen className="h-5 w-5" />,
      url: 'https://www.foodallergy.org/sites/default/files/2021-03/FARE-Allergy-Free-Recipes.pdf'
    },
    {
      id: 'food-labels-video',
      category: 'Videos',
      title: 'How to Read Food Labels',
      description: 'Video tutorial (15 min)',
      size: '45 MB',
      format: 'MP4',
      icon: <Video className="h-5 w-5" />,
      url: 'https://www.youtube.com/watch?v=AnKBKWFRQWs'
    },
    {
      id: 'meal-prep-video',
      category: 'Videos',
      title: 'Meal Prep Tutorials',
      description: 'Step-by-step guide (20 min)',
      size: '60 MB',
      format: 'MP4',
      icon: <Video className="h-5 w-5" />,
      url: 'https://www.youtube.com/watch?v=x6utyuP1wNM'
    }
  ];

  const categories = ['All', 'Meal Plans', 'Shopping Lists', 'Recipes', 'Videos'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredResources = activeCategory === 'All' 
    ? resources 
    : resources.filter(r => r.category === activeCategory);

  const toggleResource = (id: string) => {
    setSelectedResources(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    setSelectedResources(filteredResources.map(r => r.id));
  };

  const deselectAll = () => {
    setSelectedResources([]);
  };

  const downloadSelected = () => {
    if (selectedResources.length === 0) {
      setDownloadStatus('Please select at least one resource to download.');
      return;
    }
    
    // Download each selected resource
    selectedResources.forEach(id => {
      const resource = resources.find(r => r.id === id);
      if (resource && resource.url) {
        const link = document.createElement('a');
        link.href = resource.url;
        link.download = `${resource.title}.${resource.format.toLowerCase()}`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    });
    
    setDownloadStatus(`Downloading ${selectedResources.length} file(s)...`);
    setTimeout(() => {
      setDownloadStatus(`Successfully initiated download for ${selectedResources.length} resource(s)!`);
      setTimeout(() => setDownloadStatus(''), 3000);
    }, 1000);
  };

  const downloadSingle = (id: string, title: string) => {
    const resource = resources.find(r => r.id === id);
    if (resource && resource.url) {
      const link = document.createElement('a');
      link.href = resource.url;
      link.download = `${title}.${resource.format.toLowerCase()}`;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setDownloadStatus(`Downloading "${title}"...`);
      setTimeout(() => {
        setDownloadStatus(`Successfully initiated download for "${title}"!`);
        setTimeout(() => setDownloadStatus(''), 3000);
      }, 500);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 xl:py-12">
      {/* Header */}
      <div className="mb-8 text-center animate-fade-in-up">
        <h1 className="mb-4 text-4xl font-bold xl:text-5xl bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          Educational Resources
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Download meal plans, recipes, guides, and educational materials to support your health journey
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-6 flex flex-wrap gap-2 justify-center">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? 'default' : 'outline'}
            onClick={() => setActiveCategory(category)}
            className={activeCategory === category ? 'gradient-primary text-white' : ''}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Bulk Actions */}
      <Card className="mb-6 border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <CardContent className="pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Button variant="outline" onClick={selectAll}>
                Select All ({filteredResources.length})
              </Button>
              <Button variant="outline" onClick={deselectAll}>
                Deselect All
              </Button>
              <span className="text-sm text-muted-foreground">
                {selectedResources.length} selected
              </span>
            </div>
            <Button 
              onClick={downloadSelected}
              disabled={selectedResources.length === 0}
              className="gradient-primary text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <Download className="mr-2 h-4 w-4" />
              Download Selected ({selectedResources.length})
            </Button>
          </div>
          {downloadStatus && (
            <div className="mt-4 flex items-center gap-2 text-sm text-success">
              <CheckCircle className="h-4 w-4" />
              {downloadStatus}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Resources Grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredResources.map((resource, index) => (
          <Card 
            key={resource.id} 
            className={`transition-all duration-300 hover:shadow-xl border-2 ${
              selectedResources.includes(resource.id) ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
            } card-3d animate-fade-in-scale`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <Checkbox
                    checked={selectedResources.includes(resource.id)}
                    onCheckedChange={() => toggleResource(resource.id)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="mb-2 text-primary">{resource.icon}</div>
                    <CardTitle className="text-lg">{resource.title}</CardTitle>
                    <CardDescription>{resource.description}</CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-3">
                <div className="flex gap-2">
                  <Badge variant="outline">{resource.format}</Badge>
                  <Badge variant="outline">{resource.size}</Badge>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => downloadSingle(resource.id, resource.title)}
              >
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Info Card */}
      <Card className="mt-12 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border-2">
        <CardHeader>
          <CardTitle>About Our Resources</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            All resources are developed by registered dietitians and healthcare professionals. 
            Content is evidence-based and regularly updated to reflect the latest nutrition science and dietary guidelines.
            Resources are free to download and use for personal health management.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
