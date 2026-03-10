# Task: Implement Sign In/Up as Required Popup on Landing Page

## Plan

1. [ ] Modify RouteGuard.tsx - Add state tracking for showing required auth modal
2. [ ] Update HomePage.tsx - Show AuthModal as required popup when user is not authenticated
3. [ ] Test Google Sign-In flow works properly

## Implementation Steps

### Step 1: Modify RouteGuard.tsx

- Add logic to track if we're on home page and user needs authentication
- Redirect unauthenticated users from protected routes but allow home page with modal

### Step 2: Update HomePage.tsx

- Import AuthModal component
- Show AuthModal automatically when user is not authenticated (required - cannot close)
- User must sign in/up before accessing any content

### Step 3: Verify Google Sign-In

- Ensure signInWithGoogle in AuthContext properly configures OAuth redirect
