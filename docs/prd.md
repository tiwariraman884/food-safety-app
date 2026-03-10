# Food Safety & Health Hub - Comprehensive Requirements Document

## 1. Application Overview

### 1.1 Application Name
Food Safety & Health Hub

### 1.2 Application Description
A comprehensive web platform designed to serve patients and health-conscious individuals worldwide, providing extensive food safety information, health condition management, dietary habit assessment, nutrition calculation tools, and educational resources. The platform supports users from India and international countries, covering all major health conditions and food allergies with professional guidance.

### 1.3 Target Users
- Patients with chronic health conditions (diabetes, hypertension, heart disease, kidney disease, liver disease, thyroid disorders, PCOD/PCOS, cancer patients, autoimmune diseases)
- Individuals with food allergies and intolerances
- Elderly patients managing multiple medications
- Pregnant and lactating women
- Children with special dietary needs
- Post-surgery recovery patients
- Mental health patients requiring dietary support
- General health-conscious individuals
- International users from diverse cultural backgrounds
- Caregivers and family members of patients

## 2. Core Features

### 2.1 User Authentication System

#### 2.1.1 Sign In/Sign Up Tab
- Prominent Sign In/Sign Up button in top-right corner of header (adjacent to user profile icon)
- Modal-based authentication interface
- Sign Up form fields:
  - Full Name (text input)
  - Email Address (email input with validation)
  - Password (password input with strength indicator)
  - Confirm Password (password input)
  - Terms and Conditions checkbox
  - Sign Up button
- Sign In form fields:
  - Email Address (email input)
  - Password (password input)
  - Remember Me checkbox
  - Forgot Password link
  - Sign In button
- Alternative authentication options:
  - Google Sign In (OSS Google login method)
  - Social media login options
- Toggle between Sign In and Sign Up forms
- Email verification process after registration
- Password reset functionality via email
- Session management and auto-login

#### 2.1.2 Automatic Profile Redirect After Sign In
- Upon successful sign in or sign up, user is automatically redirected to their profile page
- Profile page displays personalized user dashboard with all saved information
- Seamless transition from authentication to profile without additional clicks

#### 2.1.3 User Profile Features
- Profile photo upload functionality:
  - Upload button prominently displayed on profile page
  - Supported formats: JPG, PNG, GIF (max 5MB)
  - Image cropping tool for profile picture adjustment
  - Preview before saving
  - Change/remove photo option
  - Default avatar icon if no photo uploaded
- Personalized user dashboard
- Save and access health questionnaire results
- Track food scanner history
- Save calculator results
- Bookmark favorite articles and resources
- Download history tracking
- Personalized content recommendations
- Account settings and profile management
- Edit personal information (name, email, password)
- Privacy settings control
- Notification preferences

### 2.2 Food Scanner

#### 2.2.1 Location
- Prominently displayed on homepage
- Quick access button in main navigation
- Accessible from user dashboard

#### 2.2.2 Functionality
- Camera access permission request
- Real-time food item scanning using device camera
- Image capture and processing
- Food item identification and recognition
- Barcode scanning capability for packaged foods

#### 2.2.3 Analysis and Feedback
- Automatic cross-reference with user's health profile from questionnaire
- Personalized feedback generation based on:
  - User's diagnosed health conditions
  - Food allergies and intolerances
  - Current medications and potential food-drug interactions
  - Dietary restrictions and preferences
  - Nutritional goals
- Detailed nutritional information display
- Safety rating: Safe, Caution, Avoid
- Specific warnings for allergens
- Alternative food suggestions
- Portion size recommendations

#### 2.2.4 Output Format
- Visual feedback with color-coded indicators (Green: Safe, Yellow: Caution, Red: Avoid)
- Detailed explanation of recommendations
- Nutritional breakdown
- Health impact assessment
- Save scan history
- Share results option

### 2.3 Food Safety Information Section

#### 2.3.1 Information Categories
- Understanding Food Labels: Comprehensive guide to reading ingredient lists, nutritional facts, allergen warnings, and manufacturing details
- Food Allergens Encyclopedia: Complete database of all food allergens with identification and management strategies
- Food Storage Guidelines: Proper storage methods, shelf life, and safety protocols
- Healthy Eating for Specific Conditions: Condition-specific dietary recommendations
- Food Safety News: Latest updates, recalls, and alerts from global health authorities
- Cultural Food Safety: Region-specific food safety practices for Indian and international cuisines
- Food-Drug Interactions: Comprehensive guide on foods to avoid with specific medications

#### 2.3.2 Content Format
- Detailed informational articles with medical references
- Visual infographics and illustrations
- Video tutorials and demonstrations
- Quick reference guides and checklists
- Comprehensive FAQ section
- Downloadable PDF resources

### 2.4 Health Conditions Database

#### 2.4.1 Covered Health Conditions
**Metabolic Disorders**
- Type 1 Diabetes
- Type 2 Diabetes
- Gestational Diabetes
- Prediabetes
- Metabolic Syndrome
- Obesity

**Cardiovascular Conditions**
- Hypertension (High Blood Pressure)
- Hypotension (Low Blood Pressure)
- Heart Disease
- High Cholesterol
- Atherosclerosis
- Heart Failure

**Digestive Disorders**
- Celiac Disease
- Irritable Bowel Syndrome (IBS)
- Crohn's Disease
- Ulcerative Colitis
- Acid Reflux/GERD
- Gastritis
- Lactose Intolerance

**Kidney and Liver Conditions**
- Chronic Kidney Disease
- Kidney Stones
- Fatty Liver Disease
- Cirrhosis
- Hepatitis

**Endocrine Disorders**
- Hypothyroidism
- Hyperthyroidism
- PCOD/PCOS
- Adrenal Insufficiency

**Autoimmune Diseases**
- Rheumatoid Arthritis
- Lupus
- Multiple Sclerosis
- Psoriasis

**Cancer and Treatment**
- Cancer patients undergoing chemotherapy
- Cancer patients undergoing radiation
- Post-cancer recovery

**Mental Health**
- Depression
- Anxiety Disorders
- Eating Disorders

**Other Conditions**
- Anemia
- Osteoporosis
- Gout
- Asthma
- Pregnancy and Lactation
- Pediatric Nutrition Needs

#### 2.4.2 Condition-Specific Information
For each condition:
- Detailed description and symptoms
- Recommended foods and nutrients
- Foods to avoid
- Meal planning guidelines
- Sample meal plans
- Medication interactions
- Lifestyle recommendations

### 2.5 Food Allergies and Intolerances Database

#### 2.5.1 Major Food Allergens
**Common Allergens**
- Milk and Dairy Products
- Eggs
- Peanuts
- Tree Nuts (almonds, cashews, walnuts, pistachios, etc.)
- Soy and Soy Products
- Wheat and Gluten
- Fish (salmon, tuna, cod, etc.)
- Shellfish (shrimp, crab, lobster, etc.)

**Additional Allergens**
- Sesame Seeds
- Mustard
- Celery
- Lupin
- Molluscs
- Sulfites
- Corn
- Nightshades (tomatoes, potatoes, peppers, eggplant)

**Regional Allergens (India-specific)**
- Chickpeas and Lentils
- Coconut
- Spices (cumin, coriander, turmeric, etc.)
- Tamarind
- Asafoetida (Hing)

#### 2.5.2 Allergen Management Features
- Allergen identification guide with images
- Hidden allergen sources in processed foods
- Cross-contamination prevention tips
- Emergency response protocols
- Alternative ingredient suggestions
- Label reading for allergen detection
- Restaurant dining safety tips

### 2.6 Enhanced Health Questionnaire

#### 2.6.1 Questionnaire Structure
**Section 0: Patient Name**
- Question 0: What is your name? (Text input placeholder: Enter your full name)

**Section 1: Basic Information**
- Question 1: What is your age? (Text input)
- Question 2: What is your gender? (Radio buttons: Male, Female, Other, Prefer not to say)
- Question 3: What is your country of residence? (Dropdown: India, USA, UK, Canada, Australia, UAE, Other)
- Question 4: What is your height? (Text input: cm or feet/inches)
- Question 5: What is your current weight? (Text input: kg or lbs)
- Question 6: Are you pregnant or lactating? (Radio buttons: Yes - Pregnant, Yes - Lactating, No, Not Applicable)

**Section 2: Health Conditions**
- Question 7: Do you have any diagnosed health conditions? (Checkboxes: Select all that apply from comprehensive list of 40+ conditions)
- Question 8: Are you currently taking any medications? (Radio buttons: Yes/No, with text area for medication names if Yes)
- Question 9: Do you have any food allergies? (Checkboxes: Select all that apply from comprehensive allergen list)
- Question 10: Do you have any food intolerances? (Checkboxes: Lactose, Gluten, Fructose, Histamine, Other with text input)
- Question 11: Have you had any recent surgeries or medical procedures? (Radio buttons: Yes/No, with text area if Yes)

**Section 3: Dietary Habits**
- Question 12: How many meals do you eat per day? (Radio buttons: 1-2, 3, 4-5, 6 or more)
- Question 13: How often do you consume fruits? (Radio buttons: Daily, 4-6 times per week, 2-3 times per week, Once a week, Rarely)
- Question 14: How often do you consume vegetables? (Radio buttons: Daily, 4-6 times per week, 2-3 times per week, Once a week, Rarely)
- Question 15: How often do you eat processed or packaged foods? (Radio buttons: Daily, 4-6 times per week, 2-3 times per week, Once a week, Rarely)
- Question 16: Do you read food labels before purchasing? (Radio buttons: Always, Often, Sometimes, Rarely, Never)
- Question 17: How much water do you drink daily? (Radio buttons: Less than 4 glasses, 4-6 glasses, 7-8 glasses, 9-10 glasses, More than 10 glasses)
- Question 18: How often do you consume sugary beverages? (Radio buttons: Daily, 4-6 times per week, 2-3 times per week, Once a week, Rarely, Never)
- Question 19: How often do you eat out or order takeaway? (Radio buttons: Daily, 4-6 times per week, 2-3 times per week, Once a week, Rarely, Never)

**Section 4: Dietary Preferences and Restrictions**
- Question 20: Do you follow any specific diet? (Checkboxes: Vegetarian, Vegan, Pescatarian, Gluten-free, Dairy-free, Low-carb, Keto, Paleo, Mediterranean, DASH, No specific diet)
- Question 21: Are there any foods you avoid for religious or cultural reasons? (Text area)
- Question 22: What are your main dietary goals? (Checkboxes: Weight loss, Weight gain, Muscle building, Disease management, Better energy, Improved digestion, General wellness, Athletic performance)

**Section 5: Lifestyle Factors**
- Question 23: What is your activity level? (Radio buttons: Sedentary, Lightly active, Moderately active, Very active, Extremely active)
- Question 24: Do you smoke? (Radio buttons: Yes - Daily, Yes - Occasionally, Former smoker, Never)
- Question 25: Do you consume alcohol? (Radio buttons: Never, Occasionally, 1-2 times per week, 3-4 times per week, Daily)

#### 2.6.2 Automatic Profile Creation
- Upon questionnaire completion, system automatically generates personalized patient profile
- Profile includes:
  - Patient name (from Question 0)
  - Complete health profile summary
  - Personalized dietary habit assessment
  - Health risk score based on responses
  - Condition-specific recommendations
  - Allergen management plan
  - Detailed improvement suggestions
- Profile is automatically saved and linked to user account
- Profile accessible via user profile icon in header
- Profile can be updated anytime by retaking questionnaire

#### 2.6.3 Results Display
- Comprehensive health profile summary
- Personalized dietary habit assessment
- Health risk score based on responses
- Condition-specific recommendations
- Allergen management plan
- Detailed improvement suggestions
- Printable health report
- Option to save and update profile
- Recommendations for medical consultation if needed

#### 2.6.4 Download Health Report Feature
- Prominent Download Health Report button displayed after questionnaire completion
- Button location: Below results summary, clearly visible and accessible
- Icon: Download icon (downward arrow) with text label Download Health Report
- Functionality:
  - One-click download of complete health report
  - Report format: PDF
  - Report includes:
    - Patient name and completion date
    - All questionnaire responses
    - Comprehensive health profile summary
    - Personalized dietary habit assessment
    - Health risk score with detailed explanation
    - Condition-specific recommendations
    - Allergen management plan
    - Detailed improvement suggestions
    - Recommended foods list
    - Foods to avoid list
    - Sample meal plan
    - Medical consultation recommendations
    - Platform branding and disclaimer
  - File naming convention: HealthReport_PatientName_Date.pdf
  - File size optimization for easy sharing
  - Professional PDF layout with clear sections and formatting
  - Printable format with page numbers
  - Watermark with generation date for authenticity
- Additional features:
  - Email report option (send to user's registered email)
  - Share report option (generate shareable link)
  - Save to profile for future access
  - Re-download anytime from user dashboard
  - Download history tracking
  - Multiple language support for report content

### 2.7 Advanced Nutrition Calculator Tools

#### 2.7.1 Calculator Types

**BMI Calculator**
- Input fields: Height (cm/feet-inches), Weight (kg/lbs)
- Output: BMI value, WHO category classification, health risk assessment, personalized recommendations

**Daily Calorie Needs Calculator**
- Input fields: Age, Gender, Weight, Height, Activity level, Health goals
- Output: Basal Metabolic Rate (BMR), Total Daily Energy Expenditure (TDEE), recommended calorie intake for goals, macronutrient breakdown

**Meal Calorie and Nutrition Calculator**
- Comprehensive food database with 5000+ items including Indian and international foods
- Input: Food item selection, serving size, number of servings
- Output: Calories, protein, carbohydrates, fats, fiber, vitamins, minerals
- Multi-item meal builder
- Daily nutrition tracking
- Comparison with recommended daily values

**Water Intake Calculator**
- Input: Weight, activity level, climate, health conditions
- Output: Personalized daily water intake recommendation in liters and glasses

**Protein Requirement Calculator**
- Input: Weight, activity level, health goals, age
- Output: Daily protein requirement, protein-rich food suggestions

**Macro Calculator for Specific Diets**
- Support for Keto, Low-carb, High-protein, Balanced diets
- Customized macronutrient ratios

**Glycemic Load Calculator**
- For diabetic patients
- Calculate glycemic load of meals
- Blood sugar impact prediction

#### 2.7.2 Calculator Features
- Unit conversion (metric/imperial)
- Save calculation history
- Compare multiple calculations
- Visual charts and graphs
- Export results as PDF
- Share results option
- Integration with health questionnaire data

### 2.8 Food-Themed Educational Game

#### 2.8.1 Game Name
Nutri-Match Challenge

#### 2.8.2 Game Description
An interactive educational game where players match food items with their nutritional benefits, allergen information, and health condition suitability, helping users learn about healthy eating in an engaging way.

#### 2.8.3 Gameplay
- Multiple game modes: Matching, Quiz, Timed Challenge
- Match food items with nutritional benefits
- Identify allergens in food items
- Match foods suitable for specific health conditions
- Timer: 60-120 seconds per round depending on difficulty
- Scoring: +10 points correct match, -5 points wrong match, bonus for speed
- Levels: Easy (10 items), Medium (20 items), Hard (30 items), Expert (40 items)
- Global leaderboard
- Achievement badges
- Daily challenges

#### 2.8.4 Game Categories
- Fruits and vitamins
- Vegetables and minerals
- Protein sources
- Healthy vs unhealthy foods
- Food allergen identification
- Foods for specific health conditions
- Cultural foods and nutrition
- Superfoods and benefits

## 3. Website Structure

### 3.1 Navigation Menu

#### 3.1.1 Primary Navigation Items
- Home
- Food Scanner
- Health Conditions (Dropdown with all conditions)
- Food Allergies Guide
- Food Safety Information
- Health Questionnaire
- Nutrition Calculators (Dropdown with all calculators)
- Educational Game
- Download Resources
- About Us
- Contact Us
- Emergency Resources

#### 3.1.2 Download Resources Dropdown Menu
This primary menu item contains the following submenu links, each opening the corresponding page in a new browser tab:
- Patient Support Groups
- Healthcare Professional Portal
- Research and Studies
- Nutrition Guidelines
- Food Safety Standards
- Accessibility Statement
- Language Options

#### 3.1.3 Navigation Bar Design Options

**Design Option 1: Modern Gradient Navigation**
- Background: Subtle gradient from #1e3a5f (deep blue) to #2c5282 (medium blue)
- Font: Inter or Poppins, 16px, medium weight, letter-spacing 0.5px
- Text color: #ffffff (white)
- Hover effect: Smooth color transition to #60a5fa (light blue) with 0.3s ease, bottom border animation (2px solid #60a5fa sliding in from left)
- Active state: Bottom border 2px solid #60a5fa
- Dropdown background: #2c5282 with subtle shadow

**Design Option 2: Clean Minimalist Navigation**
- Background: Solid #ffffff (white) with subtle shadow (0 2px 8px rgba(0,0,0,0.08))
- Font: Roboto or Open Sans, 15px, regular weight, letter-spacing 0.3px
- Text color: #1f2937 (dark gray)
- Hover effect: Text color changes to #2563eb (blue) with underline animation (2px solid #2563eb expanding from center, 0.25s ease)
- Active state: Text color #2563eb with full underline
- Dropdown background: #f9fafb with border #e5e7eb

**Design Option 3: Professional Dark Accent Navigation**
- Background: #0f172a (very dark blue) with top border 3px solid #3b82f6 (bright blue accent)
- Font: Montserrat or Nunito Sans, 15px, semi-bold, letter-spacing 0.8px
- Text color: #e2e8f0 (light gray)
- Hover effect: Background color changes to #1e293b (lighter dark blue) with 0.2s ease, text color brightens to #ffffff
- Active state: Background #1e293b, text #ffffff, left border 3px solid #3b82f6
- Dropdown background: #1e293b with subtle glow effect

### 3.2 Homepage Layout

#### 3.2.1 Header Section
- Professional website logo displayed prominently in header (left side)
- Navigation bar with selected design option
- Language selector dropdown in top-right corner (see section 3.2.4)
- Sign In/Sign Up button in top-right corner (adjacent to user profile icon)
- User profile icon in top-right corner (see section 3.2.2)
- Background image: High-quality health and nutrition themed background image without color filter overlay

#### 3.2.2 User Profile Icon
- Location: Top-right corner of homepage header, adjacent to navigation menu and Sign In/Sign Up button
- Icon Design: Outline of a person (circular avatar icon)
- Label: Clearly labeled as Your Health Profile Results (displayed on hover or adjacent to icon)
- Functionality: Clickable link directing to user dashboard or personal health results page displaying automatically generated profile from questionnaire
- Visual Style: Consistent with navigation bar design, with hover effect (color change or subtle scale animation)
- Responsive Behavior: On mobile devices, icon remains accessible in collapsed menu or as floating button
- Profile Photo Display: When user uploads profile photo, the circular avatar icon displays the uploaded photo instead of default icon

#### 3.2.3 Hero Section and Content
- Hero section: Your Trusted Partner for Safe and Healthy Eating Worldwide
- Food Scanner feature prominently displayed with camera icon and Scan Food Now call-to-action button
- Quick access cards to main features
- Health condition selector for personalized content
- Featured articles carousel
- Latest food safety alerts
- Success stories and testimonials
- Statistics: Users helped, conditions covered, allergens tracked
- Call-to-action: Complete Your Health Profile
- Emergency helpline information

#### 3.2.4 Language Selector in Header
- Location: Top-right corner of header, adjacent to Sign In/Sign Up button and user profile icon
- Design: Dropdown menu with globe icon and current language label
- Supported Languages:
  - English (Primary)
  - Hindi
  - Spanish
  - French
  - Arabic
  - Mandarin Chinese
  - Portuguese
  - German
  - Japanese
  - Russian
  - Italian
  - Korean
- Functionality:
  - Click to open dropdown menu displaying all available languages
  - Each language option displayed with native name and flag icon
  - Hover effect on language options
  - Selected language highlighted
  - Instant language switch upon selection
  - Persistent language preference saved in user profile or browser cookies
  - Automatic language detection based on browser settings (first visit)
  - Complete translation of all interface elements
  - Right-to-left (RTL) support for Arabic
  - Language-specific formatting (dates, numbers, currency)
- Visual Style: Consistent with navigation bar design
- Responsive Behavior: On mobile devices, language selector remains accessible in header or collapsed menu

### 3.3 Page Background Images
- All pages include relevant background images:
  - Homepage: Health and nutrition themed background without color filter overlay
  - Health Conditions pages: Medical and wellness themed backgrounds
  - Food Safety pages: Food safety and quality themed backgrounds
  - Calculator pages: Clean, professional backgrounds
  - Game page: Fun, engaging food-themed background
  - Resource pages: Educational and professional backgrounds
  - Emergency pages: Urgent care themed backgrounds

### 3.4 Professional Footer

#### 3.4.1 Footer Structure (4 Columns)

**Column 1: About Food Safety & Health Hub**
- Professional website logo
- Brief description: A comprehensive platform dedicated to helping patients and health-conscious individuals worldwide make informed dietary decisions
- Mission statement
- Certifications and partnerships logos
- Social media icons (Facebook, Twitter, Instagram, LinkedIn, YouTube)

**Column 2: Quick Links**
- Home
- Food Scanner
- Health Conditions A-Z
- Food Allergies Database
- Nutrition Calculators
- Health Questionnaire
- Educational Resources
- Blog
- FAQs
- Sitemap

**Column 3: Resources & Support**
- Download Resources (Active link to dedicated page)
- Patient Support Groups (Active link to dedicated page)
- Healthcare Professional Portal (Active link to dedicated page)
- Research and Studies (Active link to dedicated page)
- Nutrition Guidelines (Active link to dedicated page)
- Food Safety Standards (Active link to dedicated page)
- Accessibility Statement (Active link to dedicated page)
- Language Options (Active language selector)

**Column 4: Contact & Legal**
- Contact Us (Active link to contact page)
- Email: support@foodsafetyhub.com (Active mailto link)
- Phone: +91-XXXX-XXXXXX (India) (Active tel link)
- International: +1-XXX-XXX-XXXX (Active tel link)
- Emergency Helpline: Available 24/7 (Active link to emergency resources)
- Office Address (Active link to location map)
- Privacy Policy (Active link to dedicated page)
- Terms of Service (Active link to dedicated page)
- Cookie Policy (Active link to dedicated page)
- Disclaimer (Active link to dedicated page)

#### 3.4.2 Footer Bottom Bar
- Copyright notice: © 2026 Food Safety & Health Hub. All rights reserved.
- Medical Disclaimer: This website provides general information only and is not a substitute for professional medical advice. Always consult your healthcare provider.
- Accreditation badges: ISO Certified, HIPAA Compliant, GDPR Compliant
- Payment security icons (if applicable)
- Accessibility: WCAG 2.1 AA Compliant

#### 3.4.3 Newsletter Subscription
- Embedded in footer
- Email input field
- Subscribe button
- Text: Get weekly health tips, food safety alerts, and nutrition insights delivered to your inbox
- Privacy assurance: We respect your privacy and never share your information

## 4. Design Requirements

### 4.1 Visual Elements
- Professional website logo design featuring health and food safety themes
- Professional, trustworthy, and accessible design
- Medical-grade color scheme with calming tones
- High-quality food and health imagery
- Background images on all pages with appropriate themes
- Homepage background image displayed without color filter overlay
- Consistent branding throughout
- Responsive design for all devices
- High contrast for readability
- Cultural sensitivity in imagery
- Multilingual support indicators

### 4.2 Dark Mode Color Theme Enhancement

#### 4.2.1 Enhanced Dark Mode Color Palette

**Primary Background Color**
- Hex Code: #0a0e1a (Very dark blue-black)
- Usage: Main page background, body background
- Rationale: Provides deep, rich background that reduces eye strain while maintaining professional appearance

**Secondary/Container Background Color**
- Hex Code: #1a1f35 (Dark blue-gray)
- Usage: Cards, containers, sections, modal backgrounds
- Rationale: Creates visual hierarchy and depth, distinguishes content areas from main background

**Primary Text Color**
- Hex Code: #e8edf5 (Very light blue-gray)
- Usage: Body text, headings, primary content
- Rationale: Ensures WCAG AAA contrast ratio (minimum 7:1) against dark backgrounds for optimal readability

**Secondary Text Color**
- Hex Code: #a0aec0 (Medium gray-blue)
- Usage: Secondary information, captions, metadata
- Rationale: Provides visual hierarchy while maintaining sufficient contrast (minimum 4.5:1)

**Accent/Button Color**
- Hex Code: #4f9eff (Vibrant blue)
- Usage: Primary buttons, links, call-to-action elements, interactive components
- Rationale: High visibility against dark backgrounds, conveys trust and professionalism in healthcare context

**Secondary Accent Color**
- Hex Code: #7c3aed (Deep purple)
- Usage: Secondary buttons, highlights, badges, special features
- Rationale: Adds visual interest and complements primary accent color

**Navigation Bar Color**
- Hex Code: #141824 (Very dark blue-gray with subtle transparency)
- Usage: Top navigation bar, header background
- Rationale: Slightly lighter than main background to create subtle distinction while maintaining cohesive dark theme

**Success/Safe Color**
- Hex Code: #10b981 (Emerald green)
- Usage: Success messages, safe food indicators, positive feedback

**Warning/Caution Color**
- Hex Code: #f59e0b (Amber)
- Usage: Warning messages, caution indicators, moderate risk alerts

**Error/Avoid Color**
- Hex Code: #ef4444 (Red)
- Usage: Error messages, avoid food indicators, high risk alerts

**Border/Divider Color**
- Hex Code: #2d3548 (Dark blue-gray)
- Usage: Borders, dividers, separators
- Rationale: Subtle separation without harsh contrast

#### 4.2.2 Dark Mode Accessibility Compliance
- All text-background combinations meet WCAG 2.1 AA standards (minimum 4.5:1 for normal text, 3:1 for large text)
- Primary text color (#e8edf5) on primary background (#0a0e1a) achieves 13.2:1 contrast ratio (exceeds AAA standard)
- Accent color (#4f9eff) on primary background achieves 8.1:1 contrast ratio
- Focus indicators use high-contrast colors for keyboard navigation
- Color is not the only means of conveying information (icons and text labels accompany color coding)

#### 4.2.3 Dark Mode Toggle
- Prominent dark mode toggle switch in header (sun/moon icon)
- User preference saved in local storage
- Smooth transition animation between light and dark modes (0.3s ease)
- System preference detection (automatically applies dark mode if user's OS is set to dark mode)

### 4.3 User Experience
- Intuitive navigation with breadcrumbs
- Fast loading times (under 3 seconds)
- Clear call-to-action buttons
- Easy-to-read fonts (minimum 16px body text)
- Accessible for users with disabilities (WCAG 2.1 AA)
- Advanced search functionality
- Personalized content based on user profile
- Mobile-first design approach
- Offline access to critical information

## 5. Technical Requirements

### 5.1 Platform
- Web-based application
- Progressive Web App (PWA) capabilities
- Cross-browser compatible
- Mobile-responsive design
- Optimized for slow internet connections

### 5.2 Core Technologies
- Frontend: React + Tailwind CSS + Shadcn

### 5.3 Features Implementation
- User authentication system with secure login/registration
- Session management and token-based authentication
- Automatic redirect to profile page after successful sign in/sign up
- Profile photo upload, crop, and storage functionality
- Camera API integration for food scanner
- Image recognition and processing
- Advanced form validation
- Local storage for user preferences
- Interactive game mechanics
- Dynamic content loading
- Real-time search and filtering
- Data export functionality
- Print-friendly pages
- Google Maps API integration for hospital locator
- Click-to-call functionality for emergency contacts
- PDF generation and download functionality for Download Resources menu items
- Video streaming and download functionality for educational videos
- New tab/window opening for external resource links
- Automatic profile generation system upon questionnaire completion
- Direct file download functionality (PDFs, videos, recipes, guides)
- Support group join functionality with user authentication and group access management
- Multilingual content management system
- Language detection and switching functionality
- PDF generation for health reports with multilingual support
- Active link functionality for all footer legal section items

## 6. Content Requirements

### 6.1 Food Safety Information
- 100+ comprehensive articles
- 50+ visual guides and infographics
- 20+ video tutorials
- Regular updates with global food safety news
- Multilingual content support

### 6.2 Health Conditions Database
- Detailed information for 40+ health conditions
- Evidence-based dietary recommendations
- Medical references and citations
- Expert-reviewed content

### 6.3 Food Allergies Database
- Complete information on 30+ allergens
- Identification guides with images
- Management strategies
- Emergency protocols

### 6.4 Questionnaire
- 26 comprehensive questions (including patient name)
- Automated scoring algorithm
- Personalized recommendations engine
- Automatic profile generation system
- Health report PDF generation with download functionality

### 6.5 Calculators
- 7 different calculator tools
- Accurate medical formulas
- 5000+ food item database

### 6.6 Game
- 100+ food items with nutritional data
- Multiple game modes
- Progressive difficulty levels

### 6.7 Food Scanner Database
- Comprehensive food item recognition database
- Nutritional information for 10000+ food items
- Allergen information database
- Health condition compatibility matrix

## 7. Additional Features

### 7.1 User Engagement
- Newsletter subscription
- Social sharing buttons
- User comments and ratings
- Community forum
- Expert Q&A section
- Live chat support

### 7.2 Educational Resources (Active Page with Direct Download)

#### 7.2.1 Page Description
Comprehensive resource center providing downloadable meal plans, videos, recipes, guides, and educational materials to support users' health journey. All resources are directly downloadable without requiring additional steps.

#### 7.2.2 Download Resources Section
**Content Categories:**

**Meal Plans**
- Condition-specific meal plans (PDF format)
- Weekly meal planners with shopping lists
- Seasonal meal plans
- Budget-friendly meal plans
- Family meal plans
- Direct download button for each meal plan
- File size and page count displayed

**Video Resources**
- Cooking demonstration videos (MP4 format)
- Nutrition education videos
- Food safety tutorial videos
- Expert interview videos
- Exercise and wellness videos
- Direct download button for each video
- Video duration and file size displayed
- Streaming option available before download

**Recipe Collections**
- Nutritious recipes with detailed nutritional information (PDF format)
- Condition-specific recipe books
- Quick and easy recipes
- Cultural and regional recipes
- Allergen-free recipes
- Direct download button for each recipe collection
- Number of recipes and total pages displayed

**Nutrition Guides**
- Comprehensive nutrition guides for various health conditions (PDF format)
- Vitamin and mineral guides
- Macronutrient guides
- Supplement guides
- Reading food labels guide
- Direct download button for each guide

**Food Safety Checklists**
- Printable checklists for food safety practices (PDF format)
- Kitchen safety checklists
- Shopping safety checklists
- Storage guidelines checklists
- Direct download button for each checklist

**Allergen Cards**
- Wallet-sized allergen information cards (PDF format)
- Emergency contact cards
- Dietary restriction cards
- Translation cards for travel
- Direct download and print option

**Emergency Protocols**
- Step-by-step emergency response guides (PDF format)
- Anaphylaxis action plans
- Choking response guides
- Food poisoning protocols
- Direct download button for each protocol

**Shopping Lists**
- Healthy shopping lists by dietary needs (PDF format)
- Condition-specific shopping lists
- Budget shopping lists
- Seasonal produce lists
- Direct download button for each list

**Educational Infographics**
- Visual guides on nutrition and food safety (PDF/PNG format)
- Portion size guides
- Nutrient comparison charts
- Food pyramid infographics
- Direct download button for each infographic

**Research Papers**
- Evidence-based nutrition research (PDF format)
- Clinical studies
- Meta-analyses
- Review articles
- Direct download button for each paper

**Webinar Recordings**
- Educational webinar videos (MP4 format)
- Expert presentations
- Q&A sessions
- Workshop recordings
- Direct download button for each webinar
- Streaming option available

**E-books**
- Comprehensive health and nutrition e-books (PDF/EPUB format)
- Condition management e-books
- Healthy lifestyle e-books
- Cookbook e-books
- Direct download button for each e-book
- Format options (PDF/EPUB) displayed

#### 7.2.3 Download Options
- Download All Resources: Single prominent button to download complete resource package as ZIP file (displays total file size)
- Download by Category: Separate download buttons for each category (downloads all items in that category as ZIP)
- Individual Downloads: Each resource has its own clearly labeled download button with file name, format, and size
- Selective Download: Checkbox system allowing users to select multiple specific resources before downloading (Add to Download Cart button, then Download Selected button)
- Download History: Track previously downloaded resources (requires user login)
- New Resource Notifications: Alert users when new resources are added (email notification option)
- Quick Download: One-click download without additional confirmation dialogs
- Download Progress Indicator: Visual progress bar for large files
- Resume Download: Ability to resume interrupted downloads

#### 7.2.4 Page Features
- Search functionality to find specific resources (search by keyword, category, file type)
- Advanced filter options:
  - Filter by category
  - Filter by file type (PDF, MP4, PNG, EPUB)
  - Filter by health condition
  - Filter by file size
  - Filter by date added (newest first, oldest first)
- Preview option before downloading (PDF preview, video thumbnail preview)
- Resource ratings and user reviews (5-star rating system)
- Download counter showing popularity (Most Downloaded section)
- Related resources recommendations (Based on your downloads)
- Sorting options (alphabetical, most popular, newest, file size)
- Responsive grid layout with resource cards
- Clear visual indicators for file types (icons for PDF, video, image)
- Estimated download time based on connection speed
- Mobile-optimized download experience
- Accessibility features (screen reader compatible, keyboard navigation)

#### 7.2.5 User Account Integration
- Login required for download history tracking
- Saved favorites/bookmarks for quick access
- Personalized recommendations based on health profile
- Download quota management (if applicable)
- Automatic organization of downloaded resources in user dashboard

### 7.3 Patient Support Groups (Active Page)

**Content Structure:**
- Overview of available support groups organized by health condition
- Group descriptions and meeting schedules
- Online community forum access
- Virtual meetup calendar with registration links
- Peer support resources and success stories
- Moderated discussion boards by condition
- Expert-led support sessions schedule
- Group guidelines and community rules
- Contact information for group moderators
- Testimonials from group members

**Interactive Features:**
- Join Group buttons for each condition (Active functionality)
  - Each Join Group button is fully functional and clickable
  - Upon clicking, user is directed to group registration/onboarding process
  - Registration process includes:
    - User authentication (login required - if not logged in, redirect to Sign In/Sign Up modal)
    - Group selection confirmation (modal displaying group name, description, and guidelines)
    - Community guidelines acceptance (checkbox with full guidelines text)
    - Profile setup for group participation (optional: add profile photo, bio, health condition details)
    - Welcome message with group details (confirmation screen with group access instructions)
  - After joining, user gains access to:
    - Group-specific discussion forums (threaded conversations, reply functionality, like/react options)
    - Private group messaging (direct messaging between group members)
    - Virtual meetup calendar (upcoming events, RSVP functionality, calendar integration)
    - Shared resources and documents (downloadable PDFs, videos, articles specific to the group)
    - Member directory (view other group members, send connection requests, filter by location/condition)
  - Join button text changes to Joined or View Group after successful registration
  - User receives confirmation email with group access details (email includes group link, meeting schedule, moderator contact)
  - Functionality includes: Connect with others facing similar health challenges. Share experiences, get support, and learn from a caring community.
- RSVP for upcoming virtual meetups (calendar integration, reminder notifications)
- Discussion forum participation (post topics, reply to threads, upvote/downvote, report inappropriate content)
- Private messaging between members (one-on-one chat, group chat, file sharing)
- Resource sharing within groups (upload documents, share links, collaborative folders)

**Support Group Resources Section:**

**Downloadable PDF Guides:**
1. Living with Diabetes: A Complete Guide
   - Comprehensive guide for diabetes management
   - Format: PDF, 45 pages
   - File size: 8.5 MB
   - Direct download button with file details
   - Preview option available
   - Content includes: Meal planning, medication management, exercise guidelines, blood sugar monitoring, complication prevention
   - Authentic PDF document with professional medical content, charts, meal plans, and expert recommendations

2. Heart Health Handbook
   - Essential information for cardiovascular health
   - Format: PDF, 38 pages
   - File size: 7.2 MB
   - Direct download button with file details
   - Preview option available
   - Content includes: Heart-healthy diet, exercise recommendations, stress management, medication adherence, warning signs
   - Authentic PDF document with medical illustrations, dietary guidelines, exercise plans, and cardiovascular health monitoring tools

3. Food Allergy Emergency Action Plan
   - Step-by-step emergency protocols
   - Format: PDF, 12 pages
   - File size: 3.1 MB
   - Direct download button with file details
   - Preview option available
   - Printable wallet card included
   - Content includes: Recognizing allergic reactions, emergency response steps, epinephrine administration, when to call emergency services, prevention strategies
   - Authentic PDF document with emergency action flowcharts, symptom recognition guides, and printable emergency contact cards

**Educational Videos (Watch Immediately or Download):**
1. Managing Diabetes Through Diet
   - Expert nutritionist explains meal planning
   - Duration: 25 minutes
   - Format: MP4, 1080p
   - File size: 450 MB
   - Streaming player embedded on page (watch immediately)
   - Direct download button available
   - Video controls: Play/pause, volume, fullscreen, playback speed
   - Closed captions available in multiple languages
   - Content includes: Carbohydrate counting, glycemic index, portion control, meal timing, healthy substitutions
   - Authentic video featuring certified nutritionist demonstrating meal planning techniques, cooking demonstrations, and patient testimonials

2. Coping with Food Allergies
   - Practical tips for daily life
   - Duration: 18 minutes
   - Format: MP4, 1080p
   - File size: 320 MB
   - Streaming player embedded on page (watch immediately)
   - Direct download button available
   - Video controls: Play/pause, volume, fullscreen, playback speed
   - Closed captions available in multiple languages
   - Content includes: Reading labels, cross-contamination prevention, dining out safely, traveling with allergies, emergency preparedness
   - Authentic video featuring allergist explaining allergen identification, real-life scenarios, restaurant communication tips, and emergency response demonstrations

3. Mental Health and Chronic Illness
   - Understanding the connection
   - Duration: 30 minutes
   - Format: MP4, 1080p
   - File size: 540 MB
   - Streaming player embedded on page (watch immediately)
   - Direct download button available
   - Video controls: Play/pause, volume, fullscreen, playback speed
   - Closed captions available in multiple languages
   - Content includes: Emotional impact of chronic illness, coping strategies, support systems, stress management, when to seek professional help
   - Authentic video featuring licensed psychologist discussing mental health challenges, patient interviews, mindfulness techniques, and professional counseling resources

**Resource Features:**
- All PDFs and videos are directly accessible without additional registration
- Streaming videos can be watched immediately on the page with embedded video player
- Download buttons clearly labeled with file format and size
- Progress indicators for downloads
- Bookmark/save favorite resources (requires login)
- Share resources with other group members (share button with copy link option)
- Rate and review resources (5-star system with written reviews)
- Related resources recommendations (based on user's health profile and viewing history)
- Mobile-optimized viewing and downloading (responsive video player, touch-friendly controls)
- Offline viewing option for downloaded videos (save to device for offline access)

### 7.4 Healthcare Professional Portal (Active Page)

**Portal Sections:**
- Professional registration and verification system
- Clinical guidelines and protocols library
- Patient referral system with tracking
- Continuing Medical Education (CME) materials
- Professional development webinars
- Research collaboration opportunities board
- Case study submissions and discussions
- Professional networking features
- Access to premium research databases
- Tools for patient education material creation

**Resources Available:**
- Evidence-based clinical guidelines (PDF format)
- Patient education handouts (customizable templates)
- Nutrition prescription templates
- Professional certification courses
- Latest research updates and journals
- Collaboration tools for multi-disciplinary teams

### 7.5 Research and Studies (Active Page)

**Content Categories:**
- Published Research Papers: Database of peer-reviewed nutrition and food safety research
- Ongoing Clinical Trials: Information about current trials with participation opportunities
- Evidence-Based Studies: Systematic reviews and meta-analyses
- Research Collaboration Board: Opportunities for researchers to connect
- Grant and Funding Information: Research funding opportunities
- Research Methodology Resources: Tools and guides for conducting nutrition research

**Features:**
- Advanced search by topic, author, publication date
- Citation tools (APA, MLA, Chicago formats)
- Save and organize research papers
- Research alerts for new publications
- Collaboration request system
- Research proposal submission portal

### 7.6 Nutrition Guidelines (Active Page with Downloadable PDFs)

**Page Description:**
Evidence-based nutrition guidelines developed by healthcare professionals and registered dietitians. All guidelines are available as downloadable PDF documents with comprehensive, authentic content.

**Guidelines Database:**

**1. Balanced Diet Fundamentals**
- Category: General Nutrition
- Pages: 24 pages
- File Format: PDF
- File Size: 5.2 MB
- Description: Essential principles of a balanced diet including macronutrients, micronutrients, and portion control
- Content Includes:
  - Understanding macronutrients (carbohydrates, proteins, fats)
  - Micronutrient requirements (vitamins and minerals)
  - Portion control guidelines with visual aids
  - Meal planning strategies
  - Healthy eating plate model
  - Daily recommended intake charts
  - Food group classifications
  - Hydration guidelines
  - Practical meal examples
  - Shopping tips for balanced nutrition
- Direct Download Button: Clearly labeled with Download Balanced Diet Fundamentals PDF
- Preview Option: Available before download
- Authentic PDF: Professional layout with charts, tables, infographics, and evidence-based recommendations

**2. Diabetes Nutrition Guide**
- Category: Condition-Specific
- Pages: 32 pages
- File Format: PDF
- File Size: 7.8 MB
- Description: Comprehensive guide to managing blood sugar through diet, including meal planning and carbohydrate counting
- Content Includes:
  - Understanding diabetes and blood sugar management
  - Carbohydrate counting techniques
  - Glycemic index and glycemic load explained
  - Meal timing and frequency
  - Portion control for diabetics
  - Sample meal plans (breakfast, lunch, dinner, snacks)
  - Foods to include and foods to limit
  - Reading nutrition labels for diabetes management
  - Dining out strategies
  - Managing blood sugar during illness
  - Exercise and nutrition coordination
  - Medication and meal timing
- Direct Download Button: Clearly labeled with Download Diabetes Nutrition Guide PDF
- Preview Option: Available before download
- Authentic PDF: Professional medical content with meal plans, carbohydrate counting charts, glycemic index tables, and expert recommendations

**3. Heart-Healthy Eating**
- Category: Condition-Specific
- Pages: 28 pages
- File Format: PDF
- File Size: 6.5 MB
- Description: Guidelines for cardiovascular health including sodium reduction, healthy fats, and cholesterol management
- Content Includes:
  - Understanding cardiovascular health and nutrition
  - Sodium reduction strategies
  - Healthy fats vs unhealthy fats
  - Cholesterol management through diet
  - DASH diet principles
  - Mediterranean diet guidelines
  - Heart-healthy food choices
  - Foods to limit or avoid
  - Sample heart-healthy meal plans
  - Reading labels for heart health
  - Cooking methods for heart health
  - Dining out tips
- Direct Download Button: Clearly labeled with Download Heart-Healthy Eating PDF
- Preview Option: Available before download
- Authentic PDF: Professional content with dietary guidelines, meal plans, food lists, and cardiovascular health monitoring tools

**4. Food Allergy Management**
- Category: Food Safety
- Pages: 20 pages
- File Format: PDF
- File Size: 4.3 MB
- Description: Safe eating practices, allergen avoidance, and emergency protocols for food allergies
- Content Includes:
  - Understanding food allergies and intolerances
  - Common food allergens identification
  - Reading labels for allergens
  - Cross-contamination prevention
  - Safe food preparation techniques
  - Dining out with food allergies
  - Traveling with food allergies
  - Emergency action plans
  - Epinephrine administration guide
  - Allergen-free meal planning
  - Substitute ingredients guide
  - Communication strategies for restaurants
- Direct Download Button: Clearly labeled with Download Food Allergy Management PDF
- Preview Option: Available before download
- Authentic PDF: Professional content with allergen identification guides, emergency protocols, safe food lists, and practical management strategies

**5. Pregnancy Nutrition**
- Category: Life Stage
- Pages: 26 pages
- File Format: PDF
- File Size: 6.0 MB
- Description: Nutritional requirements during pregnancy and lactation for maternal and fetal health
- Content Includes:
  - Nutritional needs during pregnancy
  - Trimester-specific nutrition guidelines
  - Essential nutrients for fetal development
  - Foods to include and foods to avoid
  - Managing pregnancy symptoms through diet
  - Weight gain guidelines
  - Lactation nutrition requirements
  - Sample meal plans for pregnancy
  - Supplement recommendations
  - Food safety during pregnancy
  - Hydration guidelines
  - Postpartum nutrition
- Direct Download Button: Clearly labeled with Download Pregnancy Nutrition PDF
- Preview Option: Available before download
- Authentic PDF: Professional content with trimester-specific guidelines, meal plans, nutrient charts, and expert recommendations for maternal and fetal health

**6. Pediatric Nutrition**
- Category: Life Stage
- Pages: 30 pages
- File Format: PDF
- File Size: 7.1 MB
- Description: Age-appropriate nutrition guidelines for infants, children, and adolescents
- Content Includes:
  - Infant nutrition (0-12 months)
  - Toddler nutrition (1-3 years)
  - Preschool nutrition (3-5 years)
  - School-age nutrition (6-12 years)
  - Adolescent nutrition (13-18 years)
  - Breastfeeding and formula feeding
  - Introduction to solid foods
  - Picky eating strategies
  - Healthy snack ideas
  - School lunch planning
  - Growth and development nutrition
  - Special dietary needs for children
- Direct Download Button: Clearly labeled with Download Pediatric Nutrition PDF
- Preview Option: Available before download
- Authentic PDF: Professional content with age-specific guidelines, growth charts, meal plans, and pediatric nutrition recommendations

**Additional Guidelines Available:**
- WHO International Nutrition Standards (PDF)
- FDA Dietary Guidelines USA (PDF)
- FSSAI Food Safety Standards India (PDF)
- NHS Nutrition Guidelines UK (PDF)
- Country-specific dietary recommendations for 50+ countries (PDF)
- Age-specific nutrition guidelines (infants, children, adults, elderly) (PDF)
- Condition-specific nutrition protocols for all covered health conditions (PDF)
- Special population guidelines (pregnancy, lactation, athletes) (PDF)

**Page Features:**
- All PDFs are authentic, professionally designed documents with comprehensive content
- Each guideline includes:
  - Evidence-based recommendations
  - Medical references and citations
  - Visual aids (charts, tables, infographics)
  - Practical meal plans and examples
  - Expert-reviewed content
- Search functionality to find specific guidelines
- Filter by category (General Nutrition, Condition-Specific, Food Safety, Life Stage)
- Filter by page count
- Filter by file size
- Sort by popularity, newest, alphabetical
- Preview option before downloading
- One-click direct download
- Download progress indicator
- Download history tracking (requires login)
- Bookmark favorite guidelines
- Share guidelines via email or social media
- Print-friendly format
- Mobile-optimized viewing and downloading
- Multilingual support for all guidelines
- Regular updates notification system
- Historical guideline archives
- Interactive guideline comparison tools
- Video explanations of key guidelines

### 7.7 Food Safety Standards (Active Page)

**Standards Coverage:**
- Global Food Safety Regulations: International food safety laws and regulations
- Certification Standards: ISO, HACCP, GMP certifications explained
- Quality Assurance Protocols: Industry best practices
- Food Handling Guidelines: Safe food handling and preparation
- Storage and Transportation Standards: Temperature control and logistics
- Labeling Requirements: International labeling standards
- Industry Compliance Information: Regulatory compliance guides
- Food Safety Auditing: Audit checklists and procedures

**Resources:**
- Downloadable standards documents (PDF)
- Compliance checklists
- Training materials for food handlers
- Certification preparation guides
- Regulatory update alerts

### 7.8 Accessibility Statement (Active Page)

**Content Sections:**
- WCAG 2.1 AA Conformance Details: Comprehensive explanation of compliance
- Accessibility Features List: Detailed list of all accessibility features implemented
- Assistive Technology Compatibility: Screen readers, keyboard navigation, voice control
- Accessibility Testing Results: Third-party audit reports
- Known Limitations: Transparent disclosure of any accessibility gaps
- Improvement Roadmap: Planned accessibility enhancements
- Contact Information: Dedicated accessibility support team contact
- Feedback Mechanism: Form for reporting accessibility issues
- Alternative Format Requests: Process for requesting content in alternative formats
- Accessibility Policy: Organizational commitment to accessibility

### 7.9 Language Options (Active Feature)

**Supported Languages:**
- English (Primary)
- Hindi
- Spanish
- French
- Arabic
- Mandarin Chinese
- Portuguese
- German
- Japanese
- Russian
- Italian
- Korean

**Implementation:**
- Automatic language detection based on browser settings
- Manual language switcher in header (globe icon with dropdown - see section 3.2.4)
- Manual language switcher in footer (text links)
- Persistent language preference saved in user profile
- Complete translation of all interface elements
- Culturally adapted content where necessary
- Right-to-left (RTL) support for Arabic
- Language-specific formatting (dates, numbers, currency)
- Multilingual search functionality
- Language-specific customer support
- All downloadable resources available in multiple languages
- Health report PDF generation in user's selected language

### 7.10 Accessibility Features
- Screen reader compatibility
- Keyboard navigation
- Alt text for all images
- Adjustable font sizes
- High contrast mode
- Text-to-speech functionality
- Multiple language support

### 7.11 Emergency Resources

#### 7.11.1 Emergency Contact Numbers by Country (Active Feature)

**Database Structure:**
- Comprehensive database covering India and 50+ international countries
- Contact categories for each country:
  - Emergency Medical Services (Ambulance)
  - Poison Control Centers
  - Allergy Emergency Hotlines
  - Mental Health Crisis Lines
  - Food Safety Reporting Numbers
  - Child Helplines
  - Women's Helplines

**India Emergency Contacts (Active with Call Functionality):**
- National Emergency Number: 112 (Call icon - click to dial)
- Ambulance: 102 (Call icon - click to dial)
- Police: 100 (Call icon - click to dial)
- Fire: 101 (Call icon - click to dial)
- Women Helpline: 1091 (Call icon - click to dial)
- Child Helpline: 1098 (Call icon - click to dial)
- Senior Citizen Helpline: 14567 (Call icon - click to dial)
- Mental Health Helpline: 08046110007 (Call icon - click to dial)
- Poison Control: +91-11-26589391 (Call icon - click to dial)
- Food Safety Helpline: 1800-112-100 (Call icon - click to dial)
- COVID-19 Helpline: 1075 (Call icon - click to dial)
- National Disaster Management: 1078 (Call icon - click to dial)

**International Emergency Contacts:**
- Similar comprehensive listings for USA, UK, Canada, Australia, UAE, and 45+ other countries
- Each number displayed with country flag icon
- Click-to-call functionality for mobile devices
- Copy to clipboard option for desktop users

**Page Features:**
- Search by country name
- Quick access buttons for user's detected location
- Downloadable emergency contact list (PDF format)
- Printable wallet card with key emergency numbers
- Multi-language support for emergency phrases
- Offline access capability
- Share emergency contacts via SMS/email

#### 7.11.2 Find Nearest Hospital (Active Feature)

**Core Functionality:**
- Google Maps API integration
- Automatic user location detection (with permission)
- Manual location input option (address or coordinates)
- Real-time hospital search within customizable radius
- Interactive map display with hospital markers

**Hospital Information Display:**
- Hospital name and type (General, Specialty, Emergency)
- Complete address
- Phone number with click-to-call functionality
- Distance from user location
- Estimated travel time (driving, walking, public transport)
- Emergency services availability indicator
- 24/7 operation status
- Specialty departments available
- User ratings and reviews
- Current wait time estimates (if available)

**Advanced Features:**
- Turn-by-turn navigation to selected hospital
- Filter options:
  - Emergency services available
  - Specialty departments (Cardiology, Neurology, etc.)
  - 24/7 availability
  - Insurance accepted
  - Language support
- Save favorite hospitals for quick access
- Hospital comparison tool
- Offline map caching for critical areas
- Share hospital location via SMS/email
- Add hospital to device contacts
- Report incorrect information

**Mobile Optimization:**
- One-tap emergency hospital finder
- Large, easy-to-tap buttons
- Simplified interface for emergency situations
- Voice-activated search
- Quick dial emergency services
- Battery-saving mode for extended use

## 8. Internationalization

### 8.1 Language Support
- English (Primary)
- Hindi
- Spanish
- French
- Arabic
- Mandarin
- Portuguese
- German
- Japanese
- Russian
- Italian
- Korean

### 8.2 Regional Customization
- Country-specific food databases
- Regional dietary guidelines
- Local food safety regulations
- Cultural food practices
- Currency and unit conversions

## 9. Success Metrics

- User engagement: Average session duration > 8 minutes
- Questionnaire completion rate > 70%
- Calculator usage: At least 3 calculations per user visit
- Food scanner usage: Average 5 scans per user
- Game engagement: Average 5 rounds per user
- Return visitor rate > 50%
- Content sharing rate > 20%
- User satisfaction score > 4.5/5
- Mobile traffic > 60%
- International user base > 30%
- Emergency resource usage tracking
- Download resource engagement rate > 40%
- Active support group participation > 25%
- User profile icon click-through rate > 35%
- Dark mode adoption rate > 40%
- Automatic profile creation success rate > 95%
- User registration rate > 50%
- Sign in/sign up conversion rate > 30%
- Direct download success rate > 90%
- Support group join rate > 20%
- Video streaming engagement rate > 35%
- Profile photo upload rate > 60%
- Automatic profile redirect success rate > 98%
- Health report download rate > 65%
- Language switcher usage rate > 25%
- Multilingual content engagement rate > 30%
- Nutrition guidelines PDF download rate > 55%
- Footer legal section link click-through rate > 15%

## 10. Compliance and Security

### 10.1 Medical Compliance
- Medical disclaimer on all pages
- Evidence-based information only
- Regular content review by healthcare professionals
- Clear distinction between information and medical advice

### 10.2 Data Privacy
- GDPR compliant
- HIPAA considerations for health data
- Secure data storage
- User consent management
- Right to data deletion
- Transparent privacy policy
- Camera access permission management
- Secure image processing and storage
- Secure storage of automatically generated patient profiles
- Encrypted user authentication
- Secure password storage (hashed and salted)
- Two-factor authentication option
- Session timeout for security
- Secure file download protocols
- Secure profile photo storage with encryption
- Image file validation and sanitization
- Secure health report PDF generation and storage

### 10.3 Accessibility Compliance
- WCAG 2.1 AA standards
- Regular accessibility audits
- User testing with disabled users

## 11. Future Enhancements

- Mobile app development
- AI-powered meal planning
- Integration with wearable devices
- Telemedicine consultation booking
- Grocery delivery integration
- Recipe creator with nutritional analysis
- Medication reminder system
- Symptom tracker
- Advanced food scanner with nutritional analysis
- Barcode database expansion
- Social login integration (Facebook, Apple)
- Personalized notification system
- Gamification with rewards program

## 12. Professional Partnerships

- Collaboration with registered dietitians
- Partnerships with hospitals and clinics
- Endorsements from medical associations
- Research institution collaborations
- Food safety authority partnerships
- Pharmaceutical company information sharing
- Patient advocacy group partnerships
- Technology partners for food recognition AI

## 13. Legal Section Pages (Active Links in Footer)

### 13.1 Privacy Policy (Active Page)
**Page Description:**
Comprehensive privacy policy explaining how user data is collected, used, stored, and protected.

**Content Sections:**
- Information Collection: Types of data collected (personal information, health data, usage data)
- Data Usage: How collected data is used (service provision, personalization, analytics)
- Data Storage: Where and how data is stored securely
- Data Sharing: Third-party sharing policies and limitations
- User Rights: Rights to access, modify, delete personal data
- Cookies Policy: Use of cookies and tracking technologies
- Security Measures: Encryption, secure servers, access controls
- Children's Privacy: Special protections for users under 18
- International Data Transfers: Cross-border data handling
- Policy Updates: How users are notified of policy changes
- Contact Information: Privacy officer contact details
- GDPR Compliance: European data protection rights
- CCPA Compliance: California consumer privacy rights

### 13.2 Terms of Service (Active Page)
**Page Description:**
Legal terms and conditions governing the use of the platform.

**Content Sections:**
- Acceptance of Terms: User agreement to terms upon platform use
- User Accounts: Account creation, responsibilities, and termination
- Permitted Use: Acceptable use policies and restrictions
- Prohibited Activities: Activities that violate terms (spam, hacking, misuse)
- Intellectual Property: Copyright, trademarks, and content ownership
- User-Generated Content: Rights and responsibilities for user submissions
- Medical Disclaimer: Platform is informational, not medical advice
- Limitation of Liability: Legal limitations on platform liability
- Indemnification: User responsibility for violations
- Dispute Resolution: Arbitration and legal jurisdiction
- Termination: Conditions for account suspension or termination
- Modifications: Right to modify terms with notice
- Contact Information: Legal department contact details

### 13.3 Cookie Policy (Active Page)
**Page Description:**
Detailed explanation of cookie usage and user control options.

**Content Sections:**
- What Are Cookies: Definition and types of cookies used
- Essential Cookies: Necessary cookies for platform functionality
- Performance Cookies: Analytics and performance tracking
- Functional Cookies: User preferences and personalization
- Targeting Cookies: Advertising and marketing cookies
- Third-Party Cookies: External service cookies (Google Analytics, etc.)
- Cookie Management: How to control and delete cookies
- Browser Settings: Instructions for major browsers (Chrome, Firefox, Safari, Edge)
- Cookie Consent: Opt-in and opt-out mechanisms
- Cookie Duration: How long cookies are stored
- Updates to Policy: Notification of cookie policy changes
- Contact Information: Cookie policy inquiries contact

### 13.4 Disclaimer (Active Page)
**Page Description:**
Comprehensive legal disclaimer clarifying platform limitations and user responsibilities.

**Content Sections:**
- Medical Disclaimer: Platform provides general information, not medical advice
- Professional Consultation: Importance of consulting healthcare professionals
- Accuracy of Information: Efforts to ensure accuracy but no guarantees
- No Doctor-Patient Relationship: Platform does not create medical relationships
- Emergency Situations: Platform not for medical emergencies, call emergency services
- Third-Party Content: Disclaimer for external links and resources
- User Responsibility: Users responsible for their health decisions
- Limitation of Liability: Platform not liable for health outcomes
- Regional Variations: Information may not apply to all regions
- Updates and Changes: Content subject to change without notice
- Endorsements: No endorsement of specific products or services
- Contact Information: Disclaimer inquiries contact

**Page Features for All Legal Pages:**
- Clear, readable formatting with section headings
- Table of contents for easy navigation
- Last updated date prominently displayed
- Print-friendly format
- Download as PDF option
- Search functionality within page
- Multilingual versions available
- Mobile-optimized layout
- Accessible design (WCAG 2.1 AA compliant)
- Contact form for legal inquiries
- Related legal documents cross-linked
- Version history archive
- Email notification option for policy updates