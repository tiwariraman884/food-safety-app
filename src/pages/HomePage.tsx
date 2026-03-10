import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Activity,
  AlertCircle,
  Shield,
  FileText,
  Calculator,
  Gamepad2,
  Users,
  Heart,
  Apple,
  TrendingUp,
  Info,
  Camera,
  BookOpen,
  ArrowRight,
  CheckCircle,
  Pill
} from 'lucide-react';
import FoodScanner from '@/components/FoodScanner';
import AuthModal from '@/components/auth/AuthModal';
import { useAuth } from '@/context/AuthContext';
import CookieConsentStrip from '@/components/CookieConsentStrip';

export default function HomePage() {
  const { user, loading } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Show auth modal automatically when user is not authenticated
  useEffect(() => {
    if (!loading && !user) {
      setAuthModalOpen(true);
    }
  }, [user, loading]);
  const features = [
    {
      icon: <Activity className="h-8 w-8" />,
      title: 'Health Conditions Database',
      description: 'Comprehensive information on 40+ health conditions with dietary recommendations',
      link: '/health-conditions',
      color: 'text-primary'
    },
    {
      icon: <AlertCircle className="h-8 w-8" />,
      title: 'Food Allergies Guide',
      description: 'Complete database of 30+ allergens with management strategies',
      link: '/food-allergies',
      color: 'text-destructive'
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Food Safety Information',
      description: 'Latest updates, guidelines, and best practices for safe food handling',
      link: '/food-safety',
      color: 'text-secondary'
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: 'Health Questionnaire',
      description: 'Get personalized dietary recommendations based on your health profile',
      link: '/questionnaire',
      color: 'text-info'
    },
    {
      icon: <Calculator className="h-8 w-8" />,
      title: 'Nutrition Calculators',
      description: '7 powerful tools for BMI, calories, macros, and more',
      link: '/calculators',
      color: 'text-warning'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Healthcare Professional Portal',
      description: 'Clinical resources, professional guidance, and evidence-based support tools',
      link: '/healthcare-portal',
      color: 'text-primary'
    },
    {
      icon: <Gamepad2 className="h-8 w-8" />,
      title: 'Educational Game',
      description: 'Learn about nutrition and food safety through interactive gameplay',
      link: '/game',
      color: 'text-success'
    }
  ];

  const stats = [
    { value: '50,000+', label: 'Users Helped', icon: <Users className="h-5 w-5" /> },
    { value: '40+', label: 'Conditions Covered', icon: <Heart className="h-5 w-5" /> },
    { value: '30+', label: 'Allergens Tracked', icon: <AlertCircle className="h-5 w-5" /> },
    { value: '500+', label: 'Food Items Database', icon: <Apple className="h-5 w-5" /> }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      condition: 'Type 2 Diabetes',
      text: 'This platform helped me understand which foods to eat and avoid. My blood sugar levels have improved significantly!',
      rating: 5
    },
    {
      name: 'John Anderson',
      condition: 'Celiac Disease',
      text: 'The allergen database is incredibly detailed. It has made grocery shopping so much easier for my family.',
      rating: 5
    },
    {
      name: 'Fatima Al-Rashid',
      condition: 'Hypertension',
      text: 'The DASH diet recommendations and meal calculator have been life-changing. Highly recommend!',
      rating: 5
    }
  ];

  const healthConditionCategories = [
    { name: 'Metabolic Disorders', count: '6+', icon: <TrendingUp className="h-5 w-5" /> },
    { name: 'Cardiovascular', count: '5+', icon: <Heart className="h-5 w-5" /> },
    { name: 'Digestive Disorders', count: '6+', icon: <Activity className="h-5 w-5" /> },
    { name: 'Kidney & Liver', count: '4+', icon: <Pill className="h-5 w-5" /> },
    { name: 'Endocrine Disorders', count: '3+', icon: <Activity className="h-5 w-5" /> },
    { name: 'Mental Health', count: '3+', icon: <Heart className="h-5 w-5" /> }
  ];

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-[650px] xl:min-h-[750px] flex items-center overflow-hidden">
        {/* Background Image with Minimal Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://miaoda-site-img.s3cdn.medo.dev/images/b2bca632-4149-4f26-8409-8c0ac8b13f94.jpg"
            alt="Healthy food background"
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
          {/* Minimal dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/30 to-black/40"></div>
        </div>

        {/* Animated Floating Elements */}
        <div className="absolute top-20 left-10 w-24 h-24 bg-primary/20 rounded-full blur-2xl animate-float shadow-2xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/20 rounded-full blur-2xl animate-float shadow-2xl [animation-delay:1s]"></div>
        <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-secondary/20 rounded-full blur-2xl animate-float shadow-2xl [animation-delay:2s]"></div>
        <div className="absolute top-1/3 left-1/4 w-28 h-28 bg-warning/20 rounded-full blur-2xl animate-float shadow-2xl [animation-delay:1.5s]"></div>

        <div className="container relative z-10 mx-auto px-4 py-24 xl:py-36">
          <div className="mx-auto max-w-6xl">
            {/* Hero Title */}
            <div className="text-center mb-14">
              <Badge className="mb-6 bg-white/25 text-white hover:bg-white/35 backdrop-blur-md animate-fade-in-scale shadow-xl border border-white/30 px-6 py-2 text-sm font-semibold">
                ✨ Trusted by 50,000+ Users Worldwide
              </Badge>
              <h1 className="mb-8 text-5xl font-extrabold tracking-tight text-white xl:text-7xl animate-fade-in-up drop-shadow-2xl leading-tight">
                Your Trusted Partner for{' '}
                <span className="inline-block bg-gradient-to-r from-yellow-200 via-yellow-300 to-orange-300 bg-clip-text text-transparent animate-pulse-3d drop-shadow-lg">
                  Safe
                </span>{' '}
                and{' '}
                <span className="inline-block bg-gradient-to-r from-green-200 via-green-300 to-emerald-300 bg-clip-text text-transparent animate-pulse-3d drop-shadow-lg [animation-delay:0.5s]">
                  Healthy
                </span>{' '}
                Eating
              </h1>
              <p className="mb-10 text-xl text-white/95 xl:text-2xl animate-fade-in-up stagger-1 max-w-4xl mx-auto leading-relaxed drop-shadow-lg font-medium">
                Comprehensive food safety information, health condition management, and personalized nutrition guidance for patients and health-conscious individuals worldwide.
              </p>
              
              {/* Key Features Pills */}
              <div className="flex flex-wrap justify-center gap-3 mb-8 animate-fade-in-up stagger-2">
                <span className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white text-sm font-medium border border-white/30 shadow-lg">
                  🏥 40+ Health Conditions
                </span>
                <span className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white text-sm font-medium border border-white/30 shadow-lg">
                  🥜 30+ Allergen Database
                </span>
                <span className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white text-sm font-medium border border-white/30 shadow-lg">
                  📊 7 Nutrition Calculators
                </span>
                <span className="px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white text-sm font-medium border border-white/30 shadow-lg">
                  🤖 AI Food Scanner
                </span>
              </div>
            </div>

            {/* Tabs Section */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 bg-white/15 backdrop-blur-xl border border-white/30 shadow-2xl p-1">
                <TabsTrigger value="overview" className="data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-xl font-semibold transition-all duration-300">
                  <Info className="mr-2 h-4 w-4" />
                  Overview
                </TabsTrigger>
                <TabsTrigger value="scanner" className="data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-xl font-semibold transition-all duration-300">
                  <Camera className="mr-2 h-4 w-4" />
                  AI Food Scanner
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:justify-center animate-fade-in-up">
                  <Link to="/questionnaire">
                    <Button size="lg" className="w-full sm:w-auto bg-white text-primary hover:bg-white/95 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 font-bold text-lg px-8 py-6 border-2 border-white/50">
                      <FileText className="mr-3 h-6 w-6" />
                      Complete Your Health Profile
                    </Button>
                  </Link>
                  <Link to="/health-conditions">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/15 backdrop-blur-md shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 font-bold text-lg px-8 py-6">
                      <BookOpen className="mr-3 h-6 w-6" />
                      Explore Health Conditions
                    </Button>
                  </Link>
                </div>
              </TabsContent>

              <TabsContent value="scanner" className="animate-fade-in-up">
                <div className="bg-white/15 backdrop-blur-xl rounded-2xl p-8 border border-white/30 shadow-2xl">
                  <FoodScanner />
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 gradient-rainbow opacity-10"></div>
        
        <div className="container relative z-10 mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 xl:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in-scale">
                <div className="mb-4 flex justify-center">
                  <div className="rounded-full bg-gradient-to-br from-primary to-accent p-4 text-white shadow-lg animate-pulse-3d">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent xl:text-4xl">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 xl:py-24 relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <div className="mb-12 text-center animate-fade-in-up">
            <h2 className="mb-4 text-3xl font-bold xl:text-4xl bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Comprehensive Health Resources
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Everything you need to make informed dietary decisions and manage your health conditions effectively
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, index) => (
              <Link key={index} to={feature.link}>
                <Card className="h-full transition-all duration-300 hover:shadow-2xl border-2 hover:border-primary/50 card-3d group animate-fade-in-scale overflow-hidden" style={{ animationDelay: `${index * 0.1}s` }}>
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/10 group-hover:to-accent/10 transition-all duration-300"></div>
                  
                  <CardHeader className="relative z-10">
                    <div className={`mb-4 ${feature.color} transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                      {feature.icon}
                    </div>
                    <CardTitle className="group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <Button variant="ghost" className="group/btn w-full">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-2" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Health Condition Selector */}
      <section className="relative py-16 xl:py-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://miaoda-site-img.s3cdn.medo.dev/images/35b3399a-38e0-4806-b3a2-ec53a3fa7d95.jpg"
            alt="Medical background"
            className="w-full h-full object-cover opacity-35"
          />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <div className="mb-12 text-center animate-fade-in-up">
            <h2 className="mb-4 text-3xl font-bold xl:text-4xl">Browse by Health Condition</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Find personalized dietary recommendations for your specific health needs
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {healthConditionCategories.map((category, index) => (
              <Link key={index} to={`/health-conditions?category=${category.name.toLowerCase().replace(/ /g, '-')}`}>
                <Card className="transition-all duration-300 hover:shadow-xl border-2 hover:border-secondary/50 group animate-slide-in-right overflow-hidden" style={{ animationDelay: `${index * 0.1}s` }}>
                  {/* Gradient background on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-secondary/0 to-primary/0 group-hover:from-secondary/10 group-hover:to-primary/10 transition-all duration-300"></div>
                  
                  <CardContent className="relative z-10 flex items-center justify-between p-6">
                    <div className="flex items-center space-x-3">
                      <div className="text-secondary transform transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">
                        {category.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold group-hover:text-secondary transition-colors">{category.name}</h3>
                        <p className="text-sm text-muted-foreground">{category.count} conditions</p>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-secondary group-hover:translate-x-2 transition-all" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center animate-fade-in-up stagger-3">
            <Link to="/health-conditions">
              <Button size="lg" className="gradient-secondary text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                View All 40+ Health Conditions
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 xl:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold xl:text-4xl">Success Stories</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Real people achieving better health through informed dietary choices
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card">
                <CardHeader>
                  <div className="mb-2 flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                      <Badge variant="secondary" className="mt-1">
                        {testimonial.condition}
                      </Badge>
                    </div>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-warning">★</span>
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 xl:py-24 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://miaoda-site-img.s3cdn.medo.dev/images/5b3f8d82-f583-4ad5-ac47-f9b6e81b30af.jpg"
            alt="Wellness background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Animated circles */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-float [animation-delay:1.5s]"></div>

        <div className="container relative z-10 mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white xl:text-4xl animate-fade-in-up">
            Ready to Take Control of Your Health?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/90 animate-fade-in-up stagger-1">
            Complete our comprehensive health questionnaire to receive personalized dietary recommendations tailored to your unique needs.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center animate-fade-in-up stagger-2">
            <Link to="/questionnaire">
              <Button size="lg" className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110">
                <FileText className="mr-2 h-5 w-5" />
                Start Health Assessment
              </Button>
            </Link>
            <Link to="/calculators">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/20 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110">
                <Calculator className="mr-2 h-5 w-5" />
                Try Nutrition Calculators
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      {/* Trusted Health Organizations */}
      <section className="py-16 xl:py-24 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center animate-fade-in-up">
            <h2 className="mb-4 text-3xl font-bold xl:text-4xl bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Trusted by Leading Health Organizations
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Our information is aligned with guidelines from world-renowned health and food safety authorities
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 xl:grid-cols-4 mb-12">
            {/* WHO */}
            <a
              href="https://www.who.int"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center gap-4"
            >
              <div className="h-24 w-full flex items-center justify-center overflow-hidden">
                <img
                  src="https://miaoda-site-img.s3cdn.medo.dev/images/0f0ffe91-9e4c-4de5-a0ce-ebd102219d04.jpg"
                  alt="WHO - World Health Organization"
                  className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <p className="text-sm font-medium text-center text-muted-foreground group-hover:text-primary transition-colors">
                World Health Organization
              </p>
            </a>

            {/* FDA */}
            <a
              href="https://www.fda.gov"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center gap-4"
            >
              <div className="h-24 w-full flex items-center justify-center overflow-hidden">
                <img
                  src="https://miaoda-site-img.s3cdn.medo.dev/images/deb3bb96-84ea-4c28-aa8c-1753d6a27cbc.jpg"
                  alt="FDA - Food and Drug Administration"
                  className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <p className="text-sm font-medium text-center text-muted-foreground group-hover:text-primary transition-colors">
                US FDA
              </p>
            </a>

            {/* CDC */}
            <a
              href="https://www.cdc.gov"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center gap-4"
            >
              <div className="h-24 w-full flex items-center justify-center overflow-hidden">
                <img
                  src="https://miaoda-site-img.s3cdn.medo.dev/images/c4960bbf-b776-435b-a97c-7687f18606be.jpg"
                  alt="CDC - Centers for Disease Control and Prevention"
                  className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <p className="text-sm font-medium text-center text-muted-foreground group-hover:text-primary transition-colors">
                US CDC
              </p>
            </a>

            {/* FSSAI */}
            <a
              href="https://www.fssai.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center gap-4"
            >
              <div className="h-24 w-full flex items-center justify-center overflow-hidden">
                <img
                  src="https://miaoda-site-img.s3cdn.medo.dev/images/1d9d024f-3505-403e-a893-a349fa414f5f.jpg"
                  alt="FSSAI - Food Safety and Standards Authority of India"
                  className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <p className="text-sm font-medium text-center text-muted-foreground group-hover:text-primary transition-colors">
                FSSAI India
              </p>
            </a>

            {/* ICMR */}
            <a
              href="https://www.icmr.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center gap-4"
            >
              <div className="h-24 w-full flex items-center justify-center overflow-hidden">
                <img
                  src="https://miaoda-site-img.s3cdn.medo.dev/images/d0604217-459f-4223-8311-f9db12a150da.jpg"
                  alt="ICMR - Indian Council of Medical Research"
                  className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <p className="text-sm font-medium text-center text-muted-foreground group-hover:text-primary transition-colors">
                ICMR India
              </p>
            </a>

            {/* NHS */}
            <a
              href="https://www.nhs.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center gap-4"
            >
              <div className="h-24 w-full flex items-center justify-center overflow-hidden">
                <img
                  src="https://miaoda-site-img.s3cdn.medo.dev/images/278a57c5-2268-4739-82f5-797abc446dd0.jpg"
                  alt="NHS - National Health Service UK"
                  className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <p className="text-sm font-medium text-center text-muted-foreground group-hover:text-primary transition-colors">
                NHS UK
              </p>
            </a>

            {/* USDA */}
            <a
              href="https://www.usda.gov"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center gap-4"
            >
              <div className="h-24 w-full flex items-center justify-center overflow-hidden">
                <img
                  src="https://miaoda-site-img.s3cdn.medo.dev/images/db2f0764-b468-4f89-9097-3a796085e301.jpg"
                  alt="USDA - United States Department of Agriculture"
                  className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <p className="text-sm font-medium text-center text-muted-foreground group-hover:text-primary transition-colors">
                USDA
              </p>
            </a>

            {/* EFSA */}
            <a
              href="https://www.efsa.europa.eu"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-card rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center gap-4"
            >
              <div className="h-24 w-full flex items-center justify-center overflow-hidden">
                <img
                  src="https://miaoda-site-img.s3cdn.medo.dev/images/b54f9b1b-a40f-4ef1-aa6c-4dcef16cc7e7.jpg"
                  alt="EFSA - European Food Safety Authority"
                  className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <p className="text-sm font-medium text-center text-muted-foreground group-hover:text-primary transition-colors">
                EFSA Europe
              </p>
            </a>
          </div>

          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Our content is regularly updated to align with the latest guidelines from these trusted organizations
            </p>
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="relative border-y border-destructive/30 py-8 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-destructive/20 via-destructive/10 to-destructive/20"></div>
        
        <div className="container relative z-10 mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 xl:flex-row">
            <div className="flex items-center space-x-3">
              <div className="rounded-full bg-destructive p-3 text-destructive-foreground shadow-lg animate-pulse-3d">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-destructive">Emergency Allergy or Health Crisis?</h3>
                <p className="text-sm text-muted-foreground">Access emergency protocols and contact information</p>
              </div>
            </div>
            <Link to="/emergency">
              <Button variant="destructive" size="lg" className="shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                View Emergency Resources
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-8 text-center">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-success" />
              <span className="text-sm font-medium">Evidence-Based Information</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-success" />
              <span className="text-sm font-medium">Expert-Reviewed Content</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-success" />
              <span className="text-sm font-medium">WCAG 2.1 AA Accessible</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-success" />
              <span className="text-sm font-medium">GDPR Compliant</span>
            </div>
          </div>
        </div>
      </section>

      {/* Auth Modal - Required for unauthenticated users */}
      <AuthModal
        open={authModalOpen}
        onOpenChange={setAuthModalOpen}
        defaultTab="signin"
        required={true}
      />
      <CookieConsentStrip />
    </div>
  );
}
