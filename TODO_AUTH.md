# Task: Create Sign In/Sign Up System with Profile Photo Upload

## Plan
- [x] Step 1: Database Setup
  - [x] Add profile_photo_url column to profiles table
  - [x] Create Supabase Storage bucket for profile photos
  - [x] Set up bucket policies for authenticated users
  - [x] Create trigger for auto-syncing users to profiles
  - [x] Disable email verification using supabase_verification
- [x] Step 2: Update AuthContext
  - [x] Add profile_photo_url to Profile interface
  - [x] Add refreshProfile function for updating profile data
  - [x] Ensure proper error handling
- [x] Step 3: Create Sign In/Sign Up Modal
  - [x] Create AuthModal component with tabs (Sign In / Sign Up)
  - [x] Implement Sign In form (username, password)
  - [x] Implement Sign Up form (username, password, confirm password)
  - [x] Add form validation and error messages
  - [x] Add loading states and success feedback
  - [x] Auto-close modal after successful authentication
- [x] Step 4: Create Profile Page/Section
  - [x] Create ProfilePage component
  - [x] Display user information (username, email, role)
  - [x] Implement profile photo upload with preview
  - [x] Add image compression (max 1MB, convert to WEBP)
  - [x] Add progress bar for upload
  - [x] Add success/error notifications
  - [x] Allow users to update their profile photo
- [x] Step 5: Update Header Component
  - [x] Add Sign In button when user not logged in
  - [x] Show profile icon/photo when user logged in
  - [x] Add dropdown menu with Profile and Logout options
  - [x] Integrate AuthModal
- [x] Step 6: Add Routes
  - [x] Add /login route for AuthModal page
  - [x] Add /profile route for ProfilePage
  - [x] Update PUBLIC_ROUTES in RouteGuard
- [x] Step 7: Update App.tsx
  - [x] Ensure AuthProvider wraps the app
  - [x] Ensure RouteGuard is properly placed
- [x] Step 8: Validation
  - [x] Run npm run lint

## Notes
### Implementation Summary:
**Database Setup:**
- Added profile_photo_url column to profiles table
- Created Supabase Storage bucket: app-8odhbbqprapt_profile_images
- Set up storage policies for authenticated users to upload/update/delete
- Public read access for profile photos
- Created handle_new_user() trigger function for auto-syncing users to profiles
- First user automatically becomes admin
- Disabled email verification for seamless signup experience

**Authentication System:**
- Uses Supabase Auth with username + password
- Username format: username@miaoda.com (simulated email)
- Username validation: only letters, numbers, and underscores
- Password minimum length: 6 characters
- Auto-login after signup (no email verification needed)

**AuthModal Component:**
- Tabbed interface with Sign In and Sign Up tabs
- Sign In form: username, password with show/hide toggle
- Sign Up form: username, password, confirm password with validation
- Real-time form validation and error messages
- Loading states during authentication
- Success toast notifications
- Auto-closes modal after successful authentication

**ProfilePage Component:**
- Displays user avatar with fallback initials
- Shows username, email, role, and member since date
- Profile photo upload with camera icon button
- File type validation: JPEG, PNG, GIF, WEBP, AVIF
- Automatic image compression to under 1MB
- Converts images to WEBP format for optimization
- Resizes to max 1080p while maintaining aspect ratio
- Quality settings: 0.8 initially, degrades to 0.6 if needed
- Real-time upload progress bar
- Success notification with final file size
- Deletes old photo before uploading new one

**Header Component Updates:**
- Mobile and desktop auth UI
- When not logged in: Sign In and Sign Up buttons
- When logged in: Profile avatar dropdown menu
- Dropdown shows username, email, Profile link, and Logout option
- Profile photo displayed in avatar
- Fallback to initials if no photo
- Smooth transitions and hover effects

**Routes and Navigation:**
- Added /profile route for ProfilePage
- Updated PUBLIC_ROUTES to include all necessary pages
- Profile page accessible to both logged in and logged out users
- Shows appropriate message if not logged in

**Security and Permissions:**
- RLS policies on profiles table
- Admins have full access to all profiles
- Users can view and update their own profile
- Users cannot change their own role
- Storage bucket policies for authenticated uploads
- Public read access for profile photos

**User Experience:**
- Seamless signup and login flow
- No email verification required
- Auto-login after signup
- Profile photo upload with visual feedback
- Compression happens automatically
- Clear error messages and success notifications
- Responsive design for mobile and desktop

**Bug Fix - AuthProvider Context Error:**
- Fixed "useAuth must be used within an AuthProvider" error
- Root cause: MainLayout (containing Header with useAuth) was inside RouteGuard
- RouteGuard also uses useAuth, creating initialization timing issue
- Solution: Moved MainLayout outside RouteGuard in App.tsx
- New structure: AuthProvider → Router → MainLayout → RouteGuard → Routes
- Header now has proper access to AuthContext without timing conflicts
- RouteGuard still protects routes as intended

Lint passes successfully with 112 files checked
