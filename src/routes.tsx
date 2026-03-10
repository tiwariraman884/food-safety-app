import type { ReactNode } from 'react';
import HomePage from './pages/HomePage';
import HealthConditionsPage from './pages/HealthConditionsPage';
import HealthConditionDetailPage from './pages/HealthConditionDetailPage';
import FoodAllergiesPage from './pages/FoodAllergiesPage';
import AllergenDetailPage from './pages/AllergenDetailPage';
import FoodSafetyPage from './pages/FoodSafetyPage';
import QuestionnairePage from './pages/QuestionnairePage';
import CalculatorsPage from './pages/CalculatorsPage';
import GamePage from './pages/GamePage';
import ResourcesPage from './pages/ResourcesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import EmergencyPage from './pages/EmergencyPage';
import SupportGroupsPage from './pages/SupportGroupsPage';
import GroupDetailPage from './pages/GroupDetailPage';
import HealthcareProfessionalPage from './pages/HealthcareProfessionalPage';
import ResearchPage from './pages/ResearchPage';
import NutritionGuidelinesPage from './pages/NutritionGuidelinesPage';
import FoodSafetyStandardsPage from './pages/FoodSafetyStandardsPage';
import AccessibilityPage from './pages/AccessibilityPage';
import AuthCallbackPage from './pages/AuthCallbackPage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  { name: 'Home', path: '/', element: <HomePage /> },
  { name: 'Health Conditions', path: '/health-conditions', element: <HealthConditionsPage /> },
  { name: 'Health Condition Detail', path: '/health-conditions/:id', element: <HealthConditionDetailPage />, visible: false },
  { name: 'Food Allergies', path: '/food-allergies', element: <FoodAllergiesPage /> },
  { name: 'Allergen Detail', path: '/food-allergies/:id', element: <AllergenDetailPage />, visible: false },
  { name: 'Food Safety', path: '/food-safety', element: <FoodSafetyPage /> },
  { name: 'Health Questionnaire', path: '/questionnaire', element: <QuestionnairePage /> },
  { name: 'Nutrition Calculators', path: '/calculators', element: <CalculatorsPage /> },
  { name: 'Educational Game', path: '/game', element: <GamePage /> },
  { name: 'Resources', path: '/resources', element: <ResourcesPage /> },
  { name: 'About Us', path: '/about', element: <AboutPage /> },
  { name: 'Contact', path: '/contact', element: <ContactPage /> },
  { name: 'Emergency Resources', path: '/emergency', element: <EmergencyPage /> },
  { name: 'Patient Support Groups', path: '/support-groups', element: <SupportGroupsPage />, visible: false },
  { name: 'Group Detail', path: '/support-groups/:groupName', element: <GroupDetailPage />, visible: false },
  { name: 'Healthcare Professional Portal', path: '/healthcare-portal', element: <HealthcareProfessionalPage />, visible: false },
  { name: 'Research & Studies', path: '/research', element: <ResearchPage />, visible: false },
  { name: 'Nutrition Guidelines', path: '/nutrition-guidelines', element: <NutritionGuidelinesPage />, visible: false },
  { name: 'Food Safety Standards', path: '/food-safety-standards', element: <FoodSafetyStandardsPage />, visible: false },
  { name: 'Accessibility Statement', path: '/accessibility', element: <AccessibilityPage />, visible: false },
  { name: 'Auth', path: '/auth', element: <AuthPage />, visible: false },
  { name: 'Auth Callback', path: '/auth/callback', element: <AuthCallbackPage />, visible: false },
  { name: 'Google Auth Callback', path: '/auth/callback/google', element: <AuthCallbackPage />, visible: false },
  { name: 'Apple Auth Callback', path: '/auth/callback/apple', element: <AuthCallbackPage />, visible: false },
  { name: 'Profile', path: '/profile', element: <ProfilePage />, visible: false }
];

export default routes;
