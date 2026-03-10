import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, Phone, Sun, Moon, Download, Globe, Heart, AlertCircle, Shield, FileText, Calculator, Gamepad2, BookOpen, Mail, User, LogOut, Settings, ChevronDown, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useTheme } from '@/components/ThemeProvider';
import { useAuth } from '@/context/AuthContext';
import Logo from '@/components/ui/Logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { useTranslation } from 'react-i18next';
import '@/components/layouts/MobileNav.css';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [selectedLanguage, setSelectedLanguage] = useState(() =>
    (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0]
  );

  const metadataUsername =
    user && typeof user.user_metadata?.username === 'string'
      ? user.user_metadata.username
      : '';
  const metadataPhotoUrl =
    user && typeof user.user_metadata?.profile_photo_url === 'string'
      ? user.user_metadata.profile_photo_url
      : '';
  const displayName =
    profile?.username || metadataUsername || user?.email?.split('@')[0] || t('user');
  const userEmail = profile?.email || user?.email || '';
  const avatarUrl = profile?.profile_photo_url || metadataPhotoUrl || undefined;
  const avatarInitial = displayName.charAt(0).toUpperCase() || 'U';

  const languages = [
    { code: 'en', name: 'English', tag: 'EN' },
    { code: 'es', name: 'Espanol', tag: 'ES' },
    { code: 'fr', name: 'French', tag: 'FR' },
    { code: 'de', name: 'German', tag: 'DE' },
    { code: 'zh', name: 'Chinese', tag: 'ZH' },
    { code: 'ja', name: 'Japanese', tag: 'JA' },
    { code: 'hi', name: 'Hindi', tag: 'HI' },
    { code: 'ar', name: 'Arabic', tag: 'AR' },
    { code: 'pt', name: 'Portuguese', tag: 'PT' },
    { code: 'ru', name: 'Russian', tag: 'RU' },
  ];

  useEffect(() => {
    const resolved = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0];
    if (resolved !== selectedLanguage) {
      setSelectedLanguage(resolved);
    }
  }, [i18n.language, i18n.resolvedLanguage, selectedLanguage]);

  const handleLanguageChange = async (languageCode: string) => {
    setSelectedLanguage(languageCode);
    await i18n.changeLanguage(languageCode);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const currentLanguage = languages.find((lang) => lang.code === selectedLanguage) || languages[0];
  
  const healthConditionsCategories = [
    { name: 'Metabolic Disorders', path: '/health-conditions?category=metabolic' },
    { name: 'Cardiovascular', path: '/health-conditions?category=cardiovascular' },
    { name: 'Digestive Disorders', path: '/health-conditions?category=digestive' },
    { name: 'Kidney & Liver', path: '/health-conditions?category=kidney-liver' },
    { name: 'Endocrine Disorders', path: '/health-conditions?category=endocrine' },
    { name: 'View All Conditions', path: '/health-conditions' }
  ];

  const calculatorTypes = [
    { name: 'BMI Calculator', path: '/calculators?type=bmi' },
    { name: 'Calorie Calculator', path: '/calculators?type=calorie' },
    { name: 'Meal Nutrition Calculator', path: '/calculators?type=meal' },
    { name: 'Water Intake Calculator', path: '/calculators?type=water' },
    { name: 'Protein Calculator', path: '/calculators?type=protein' },
    { name: 'View All Calculators', path: '/calculators' }
  ];

  const downloadResources = [
    { name: 'Patient Support Groups', path: '/support-groups' },
    { name: 'Healthcare Professional Portal', path: '/healthcare-professional' },
    { name: 'Research and Studies', path: '/research' },
    { name: 'Nutrition Guidelines', path: '/nutrition-guidelines' },
    { name: 'Food Safety Standards', path: '/food-safety-standards' },
    { name: 'Accessibility Statement', path: '/accessibility' },
    { name: 'Language Options', path: '#', onClick: () => alert('Language selector coming soon!') }
  ];

  // Mobile Navigation Component - Institutional Design System
  const MobileNav = () => {
    const location = useLocation();
    
    // Close menu on route change
    const handleLinkClick = () => {
      // The sheet will auto-close via the Sheet component
    };

    // Check if link is active
    const isActive = (path: string) => location.pathname === path;

    return (
      <div className="flex flex-col h-full bg-[#0B1C2D] backdrop-blur-xl">
        {/* Logo Section - Top */}
        <div className="px-5 py-5 border-b border-slate-600/40">
          <Link 
            to="/" 
            onClick={handleLinkClick}
            className="flex items-center gap-3 group"
          >
            <div className="transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
              <Logo size="md" />
            </div>
            <div className="flex flex-col">
              <p className="font-bold text-base leading-tight text-white">{t('appName')}</p>
              <p className="text-xs font-semibold text-[#F36C21] tracking-wide">{t('appTagline')}</p>
            </div>
          </Link>
        </div>

        {/* Emergency CTA - Prominent at Top */}
        <div className="px-4 py-4 border-b border-slate-600/40 bg-[#F36C21]/10">
          <Link 
            to="/emergency" 
            onClick={handleLinkClick}
            className="emergency-btn flex items-center justify-center gap-3 w-full py-3.5 px-4 rounded-xl bg-[#F36C21] text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] hover:bg-[#E55600]"
          >
            <Phone className="h-5 w-5 animate-pulse" />
            <span>{t('emergency')}</span>
          </Link>
        </div>

        {/* Scrollable Navigation Content */}
        <div className="flex-1 overflow-y-auto py-2 mobile-nav-scroll">
          {/* Main Navigation Section */}
          <div className="px-3 py-2">
            <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('mobileCore')}</div>
            <nav className="space-y-1" role="navigation" aria-label="Main navigation">
              <Link 
                to="/" 
                onClick={handleLinkClick}
                className={`nav-link nav-item-stagger ${isActive('/') ? 'active' : ''}`}
              >
                <Heart className="h-5 w-5 flex-shrink-0 text-[#F36C21]" />
                <span className="font-medium text-white">{t('navHome')}</span>
              </Link>
              <Link 
                to="/health-conditions" 
                onClick={handleLinkClick}
                className={`nav-link nav-item-stagger ${isActive('/health-conditions') ? 'active' : ''}`}
              >
                <Heart className="h-5 w-5 flex-shrink-0 text-[#F36C21]" />
                <span className="font-medium text-white">{t('navHealthConditions')}</span>
              </Link>
              <Link 
                to="/food-allergies" 
                onClick={handleLinkClick}
                className={`nav-link nav-item-stagger ${isActive('/food-allergies') ? 'active' : ''}`}
              >
                <AlertCircle className="h-5 w-5 flex-shrink-0 text-[#F36C21]" />
                <span className="font-medium text-white">{t('navFoodAllergies')}</span>
              </Link>
              <Link 
                to="/food-safety" 
                onClick={handleLinkClick}
                className={`nav-link nav-item-stagger ${isActive('/food-safety') ? 'active' : ''}`}
              >
                <Shield className="h-5 w-5 flex-shrink-0 text-[#F36C21]" />
                <span className="font-medium text-white">{t('navFoodSafety')}</span>
              </Link>
            </nav>
          </div>

          {/* Tools Section */}
          <div className="px-3 py-2 border-t border-slate-600/40">
            <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('mobileToolsResources')}</div>
            <nav className="space-y-1" role="navigation" aria-label="Tools navigation">
              <Link 
                to="/questionnaire" 
                onClick={handleLinkClick}
                className={`nav-link nav-item-stagger ${isActive('/questionnaire') ? 'active' : ''}`}
              >
                <FileText className="h-5 w-5 flex-shrink-0 text-[#F36C21]" />
                <span className="font-medium text-white">{t('navQuestionnaire')}</span>
              </Link>
              <Link 
                to="/calculators" 
                onClick={handleLinkClick}
                className={`nav-link nav-item-stagger ${isActive('/calculators') ? 'active' : ''}`}
              >
                <Calculator className="h-5 w-5 flex-shrink-0 text-[#F36C21]" />
                <span className="font-medium text-white">{t('navCalculators')}</span>
              </Link>
              <Link 
                to="/game" 
                onClick={handleLinkClick}
                className={`nav-link nav-item-stagger ${isActive('/game') ? 'active' : ''}`}
              >
                <Gamepad2 className="h-5 w-5 flex-shrink-0 text-[#F36C21]" />
                <span className="font-medium text-white">{t('navGame')}</span>
              </Link>
            </nav>
          </div>

          {/* Information Section */}
          <div className="px-3 py-2 border-t border-slate-600/40">
            <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('mobileInformation')}</div>
            <nav className="space-y-1" role="navigation" aria-label="Information navigation">
              <Link 
                to="/resources" 
                onClick={handleLinkClick}
                className={`nav-link nav-item-stagger ${isActive('/resources') ? 'active' : ''}`}
              >
                <BookOpen className="h-5 w-5 flex-shrink-0 text-[#F36C21]" />
                <span className="font-medium text-white">{t('navResources')}</span>
              </Link>
              <Link 
                to="/about" 
                onClick={handleLinkClick}
                className={`nav-link nav-item-stagger ${isActive('/about') ? 'active' : ''}`}
              >
                <User className="h-5 w-5 flex-shrink-0 text-[#F36C21]" />
                <span className="font-medium text-white">{t('aboutUs')}</span>
              </Link>
              <Link 
                to="/contact" 
                onClick={handleLinkClick}
                className={`nav-link nav-item-stagger ${isActive('/contact') ? 'active' : ''}`}
              >
                <Mail className="h-5 w-5 flex-shrink-0 text-[#F36C21]" />
                <span className="font-medium text-white">{t('contact')}</span>
              </Link>
            </nav>
          </div>
        </div>

        {/* Settings Section - Bottom */}
        <div className="px-3 py-3 border-t border-slate-600/40 space-y-1 bg-[#102A43]">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => {
              toggleTheme();
              handleLinkClick();
            }}
            className="w-full justify-start gap-3 h-12 px-4 rounded-xl transition-all duration-300 hover:bg-[#F36C21]/20 text-white hover:text-[#F36C21] focus:outline-none focus:ring-2 focus:ring-[#F36C21]/50"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <>
                <Moon className="h-5 w-5" />
                <span className="font-medium">{t('darkMode')}</span>
              </>
            ) : (
              <>
                <Sun className="h-5 w-5" />
                <span className="font-medium">{t('lightMode')}</span>
              </>
            )}
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            className="w-full justify-start gap-3 h-12 px-4 rounded-xl transition-all duration-300 hover:bg-[#F36C21]/20 text-white hover:text-[#F36C21] focus:outline-none focus:ring-2 focus:ring-[#F36C21]/50"
            aria-label={t('selectLanguage')}
          >
            <Globe className="h-5 w-5" />
            <span className="font-medium">{currentLanguage.tag} {currentLanguage.name}</span>
          </Button>
        </div>
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-primary/30 bg-gradient-to-r from-background via-accent/10 to-background backdrop-blur-xl supports-[backdrop-filter]:bg-background/90 shadow-xl transition-all duration-300">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
            <Logo size="md" className="drop-shadow-lg" />
          </div>
          <div className="flex flex-col">
            <div className="website-name-digital-container">
              <span 
                className="text-xl font-bold leading-tight xl:text-3xl website-name-digital website-name-digital-hover tracking-tight"
              >
                {t('appName')}
              </span>
            </div>
            <span 
              className="text-xs font-semibold tracking-widest uppercase text-primary"
            >
              {t('appTagline')}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center space-x-6">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link to="/" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                  {t('navHome')}
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>{t('navHealthConditions')}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                    {healthConditionsCategories.map((category) => (
                      <li key={category.path}>
                        <NavigationMenuLink asChild>
                          <Link
                            to={category.path}
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="text-sm font-medium leading-none">{category.name}</div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link to="/food-allergies" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                  {t('navFoodAllergies')}
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link to="/food-safety" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                  {t('navFoodSafety')}
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link to="/questionnaire" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                  {t('navQuestionnaire')}
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>{t('navCalculators')}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                    {calculatorTypes.map((calc) => (
                      <li key={calc.path}>
                        <NavigationMenuLink asChild>
                          <Link
                            to={calc.path}
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="text-sm font-medium leading-none">{calc.name}</div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link to="/game" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                  {t('navGame')}
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>
                  <Download className="mr-2 h-4 w-4" />
                  {t('navDownloadResources')}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                    {downloadResources.map((resource) => (
                      <li key={resource.path}>
                        <NavigationMenuLink asChild>
                          <Link
                            to={resource.path}
                            target={resource.path !== '#' ? '_blank' : undefined}
                            rel={resource.path !== '#' ? 'noopener noreferrer' : undefined}
                            onClick={resource.onClick}
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="text-sm font-medium leading-none flex items-center gap-2">
                              <Download className="h-3 w-3" />
                              {resource.name}
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link to="/resources" className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                  {t('navResources')}
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>


          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme}
            className="ml-2 transition-all duration-300 hover:scale-110"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="ml-2 transition-all duration-300 hover:scale-110"
                aria-label={t('selectLanguage')}
              >
                <Globe className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>{t('selectLanguage')}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => void handleLanguageChange(lang.code)}
                  className={selectedLanguage === lang.code ? 'bg-primary/10' : ''}
                >
                  <span className="mr-2">{lang.tag}</span>
                  <span>{lang.name}</span>
                  {selectedLanguage === lang.code && (
                    <Check className="ml-auto h-4 w-4 text-primary" />
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link to="/emergency">
            <Button variant="destructive" size="sm" className="ml-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-pulse-3d">
              <Phone className="mr-2 h-4 w-4" />
              {t('emergency')}
            </Button>
          </Link>

          {/* User Profile Section */}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  className="ml-4 flex items-center gap-2 px-2 hover:bg-accent"
                >
                  <Avatar className="h-8 w-8 border-2 border-primary">
                    <AvatarImage src={avatarUrl} alt={displayName} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                      {avatarInitial}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden lg:inline text-sm font-medium max-w-[120px] truncate">
                    {displayName}
                  </span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{displayName}</p>
                    <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/profile')} className="cursor-pointer">
                  <User className="mr-2 h-4 w-4" />
                  {t('profile')}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/settings')} className="cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  {t('settings')}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => void handleSignOut()} 
                  className="cursor-pointer text-destructive focus:text-destructive"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  {t('signOut')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button 
              variant="default" 
              size="sm" 
              className="ml-4 bg-[#1e3a5f] hover:bg-[#152a45]"
              onClick={() => navigate('/auth')}
            >
              <User className="mr-2 h-4 w-4" />
              {t('signIn')}
            </Button>
          )}
        </nav>

        {/* Mobile Navigation */}
        <div className="flex items-center gap-2 xl:hidden">
          <Button
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme}
            className="transition-all duration-300"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="transition-all duration-300"
                aria-label={t('selectLanguage')}
              >
                <Globe className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>{t('selectLanguage')}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => void handleLanguageChange(lang.code)}
                  className={selectedLanguage === lang.code ? 'bg-primary/10' : ''}
                >
                  <span className="mr-2">{lang.tag}</span>
                  <span>{lang.name}</span>
                  {selectedLanguage === lang.code && (
                    <Check className="ml-auto h-4 w-4 text-primary" />
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="transition-all duration-300 hover:bg-primary/10"
                  aria-label={t('profile')}
                >
                  <Avatar className="h-8 w-8 border-2 border-primary">
                    <AvatarImage src={avatarUrl} alt={displayName} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                      {avatarInitial}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{displayName}</p>
                    <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/profile')} className="cursor-pointer">
                  <User className="mr-2 h-4 w-4" />
                  {t('profile')}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => void handleSignOut()}
                  className="cursor-pointer text-destructive focus:text-destructive"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  {t('signOut')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              className="transition-all duration-300 hover:bg-primary/10"
              onClick={() => navigate('/auth')}
              aria-label={t('signIn')}
            >
              <User className="h-5 w-5" />
            </Button>
          )}
          
          <Sheet>
          <SheetTrigger asChild className="xl:hidden">
            <Button 
              variant="ghost" 
              size="icon" 
              className="transition-all duration-300 hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent 
            side="right" 
            className="w-[320px] sm:w-[380px] p-0 flex flex-col border-l border-border/50 shadow-2xl"
          >
            <MobileNav />
          </SheetContent>
        </Sheet>
        </div>
      </div>

    </header>
  );
}
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             