import { useEffect, useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/db/supabase';
import { useToast } from '@/hooks/use-toast';
import { Camera, Loader2, Upload, User, Mail, Shield, Calendar, Trash2, X, Check } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ProfilePage() {
  const { user, profile, refreshProfile } = useAuth();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');

  // Validation constants
  const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
  const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
  const metadataUsername = typeof user?.user_metadata?.username === 'string' ? user.user_metadata.username : '';
  const metadataPhotoUrl = typeof user?.user_metadata?.profile_photo_url === 'string' ? user.user_metadata.profile_photo_url : '';
  const effectiveUsername = profile?.username || metadataUsername || user?.email?.split('@')[0] || '';
  const effectiveEmail = profile?.email || user?.email || '';
  const effectivePhotoUrl = profile?.profile_photo_url || metadataPhotoUrl || undefined;

  useEffect(() => {
    setUsername(effectiveUsername);
    setEmail(effectiveEmail);
  }, [effectiveUsername, effectiveEmail]);

  const validateFile = (file: File): { valid: boolean; error?: string } => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return { 
        valid: false, 
        error: 'Invalid file type. Please upload JPEG, PNG, or WEBP images only.' 
      };
    }
    
    if (file.size > MAX_FILE_SIZE) {
      return { 
        valid: false, 
        error: `File too large. Maximum size is 2MB. Your file is ${(file.size / 1024 / 1024).toFixed(2)}MB.` 
      };
    }
    
    return { valid: true };
  };

  const validateUsername = (value: string): { valid: boolean; error?: string } => {
    const trimmed = value.trim();

    if (!trimmed) {
      return { valid: false, error: 'Username is required.' };
    }

    if (trimmed.length < 3) {
      return { valid: false, error: 'Username must be at least 3 characters long.' };
    }

    if (!/^[a-zA-Z0-9_]+$/.test(trimmed)) {
      return { valid: false, error: 'Username can only contain letters, numbers, and underscores.' };
    }

    return { valid: true };
  };

  const handleSaveProfile = async () => {
    if (!user) return;

    const nextUsername = username.trim();
    const nextEmail = email.trim();
    const currentUsername = effectiveUsername;
    const currentEmail = effectiveEmail;

    const usernameValidation = validateUsername(nextUsername);
    if (!usernameValidation.valid) {
      toast({
        title: 'Invalid Username',
        description: usernameValidation.error,
        variant: 'destructive',
      });
      return;
    }

    if (!nextEmail) {
      toast({
        title: 'Invalid Email',
        description: 'Email is required.',
        variant: 'destructive',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
      toast({
        title: 'Invalid Email',
        description: 'Please enter a valid email address.',
        variant: 'destructive',
      });
      return;
    }

    const hasUsernameChanged = nextUsername !== currentUsername;
    const hasEmailChanged = nextEmail !== currentEmail;

    if (!hasUsernameChanged && !hasEmailChanged) {
      setIsEditingProfile(false);
      return;
    }

    setIsSavingProfile(true);

    try {
      const { error: authUpdateError } = await supabase.auth.updateUser({
        ...(hasEmailChanged ? { email: nextEmail } : {}),
        data: {
          ...user.user_metadata,
          username: nextUsername,
        },
      });

      if (authUpdateError) throw authUpdateError;

      let profileSyncFailed = false;
      if (hasUsernameChanged || nextEmail !== (profile?.email || '')) {
        const { error: profileUpdateError } = await supabase
          .from('profiles')
          .upsert(
            {
              id: user.id,
              username: nextUsername,
              email: nextEmail,
            },
            { onConflict: 'id' }
          );

        if (profileUpdateError) {
          profileSyncFailed = true;
          console.warn('Profile table sync failed:', profileUpdateError);
        }
      }

      await refreshProfile();
      setIsEditingProfile(false);

      toast({
        title: 'Profile Updated',
        description: profileSyncFailed
          ? 'Profile updated. Some data sync may complete shortly.'
          : hasEmailChanged
            ? 'Profile saved. Please verify your new email from your inbox.'
            : 'Your profile details were updated successfully.',
      });
    } catch (error) {
      console.error('Profile update error:', error);
      toast({
        title: 'Update Failed',
        description: error instanceof Error ? error.message : 'Failed to update profile information.',
        variant: 'destructive',
      });
    } finally {
      setIsSavingProfile(false);
    }
  };

  const compressImage = async (file: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Resize to max 1080p while maintaining aspect ratio
          const maxDimension = 1080;
          if (width > maxDimension || height > maxDimension) {
            if (width > height) {
              height = (height / width) * maxDimension;
              width = maxDimension;
            } else {
              width = (width / height) * maxDimension;
              height = maxDimension;
            }
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);

          // Convert to WEBP with quality 0.8
          canvas.toBlob(
            (blob) => {
              if (blob) {
                // Check if still over 1MB
                if (blob.size > 1024 * 1024) {
                  // Try with lower quality
                  canvas.toBlob(
                    (blob2) => {
                      if (blob2) {
                        resolve(blob2);
                      } else {
                        reject(new Error('Failed to compress image'));
                      }
                    },
                    'image/webp',
                    0.6
                  );
                } else {
                  resolve(blob);
                }
              } else {
                reject(new Error('Failed to compress image'));
              }
            },
            'image/webp',
            0.8
          );
        };
        img.onerror = () => reject(new Error('Failed to load image'));
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
    });
  };

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    const profileId = profile?.id || user?.id;
    const currentPhotoUrl = effectivePhotoUrl || null;
    if (!file || !profileId) return;

    // Validate file
    const validation = validateFile(file);
    if (!validation.valid) {
      toast({
        title: 'Invalid File',
        description: validation.error,
        variant: 'destructive',
      });
      return;
    }

    setUploading(true);
    setUploadProgress(10);

    try {
      // Compress image
      setUploadProgress(30);
      const compressedBlob = await compressImage(file);
      const compressedFile = new File([compressedBlob], `profile_${profileId}.webp`, {
        type: 'image/webp',
      });

      setUploadProgress(50);

      // Delete old photo if exists
      if (currentPhotoUrl) {
        const oldPath = currentPhotoUrl.split('/').pop();
        if (oldPath) {
          await supabase.storage
            .from('app-8odhbbqprapt_profile_images')
            .remove([oldPath]);
        }
      }

      setUploadProgress(60);

      // Upload new photo
      const fileName = `${profileId}_${Date.now()}.webp`;
      const { error: uploadError } = await supabase.storage
        .from('app-8odhbbqprapt_profile_images')
        .upload(fileName, compressedFile, {
          cacheControl: '3600',
          upsert: true,
        });

      if (uploadError) throw uploadError;

      setUploadProgress(80);

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('app-8odhbbqprapt_profile_images')
        .getPublicUrl(fileName);

      const { error: authUpdateError } = await supabase.auth.updateUser({
        data: {
          ...user?.user_metadata,
          username: username.trim() || effectiveUsername,
          profile_photo_url: publicUrl,
        },
      });

      if (authUpdateError) throw authUpdateError;

      // Update profile table (best effort sync)
      const { error: updateError } = await supabase
        .from('profiles')
        .upsert(
          {
            id: profileId,
            username: username.trim() || effectiveUsername,
            email: email.trim() || effectiveEmail || null,
            profile_photo_url: publicUrl,
          },
          { onConflict: 'id' }
        );

      if (updateError) {
        console.warn('Profile photo sync to profiles table failed:', updateError);
      }

      setUploadProgress(100);

      // Refresh profile
      await refreshProfile();

      const fileSizeKB = (compressedFile.size / 1024).toFixed(2);
      toast({
        title: 'Photo Uploaded!',
        description: `Your profile photo has been updated successfully. Final size: ${fileSizeKB} KB`,
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: 'Upload Failed',
        description: error instanceof Error ? error.message : 'Failed to upload photo',
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
      setUploadProgress(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDeletePhoto = async () => {
    const profileId = profile?.id || user?.id;
    const currentPhotoUrl = effectivePhotoUrl || null;
    if (!profileId || !currentPhotoUrl) return;

    try {
      setUploading(true);

      // Delete from storage
      const oldPath = currentPhotoUrl.split('/').pop();
      if (oldPath) {
        await supabase.storage
          .from('app-8odhbbqprapt_profile_images')
          .remove([oldPath]);
      }

      const { error: authUpdateError } = await supabase.auth.updateUser({
        data: {
          ...user?.user_metadata,
          username: username.trim() || effectiveUsername,
          profile_photo_url: null,
        },
      });

      if (authUpdateError) throw authUpdateError;

      // Update profile table (best effort sync)
      const { error: updateError } = await supabase
        .from('profiles')
        .upsert(
          {
            id: profileId,
            username: username.trim() || effectiveUsername,
            email: email.trim() || effectiveEmail || null,
            profile_photo_url: null,
          },
          { onConflict: 'id' }
        );

      if (updateError) {
        console.warn('Profile photo delete sync to profiles table failed:', updateError);
      }

      await refreshProfile();
      setShowDeleteConfirm(false);

      toast({
        title: 'Photo Deleted',
        description: 'Your profile photo has been removed.',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete photo. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="flex items-center justify-center py-12">
            <p className="text-muted-foreground">Please sign in to view your profile</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getInitials = () => {
    if (effectiveUsername) {
      return effectiveUsername.substring(0, 2).toUpperCase();
    }
    if (user.email) {
      return user.email.substring(0, 2).toUpperCase();
    }
    return 'U';
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6 text-[#1e3a5f]">My Profile</h1>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Profile Photo Card */}
        <Card className="md:col-span-1 border-t-4 border-t-[#1e3a5f]">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Profile Photo</CardTitle>
            <CardDescription>Upload your profile picture</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-4">
            <div className="relative">
              <Avatar className="h-32 w-32 border-4 border-[#1e3a5f]/20">
                <AvatarImage src={effectivePhotoUrl} alt={effectiveUsername || 'User'} />
                <AvatarFallback className="text-3xl bg-[#1e3a5f] text-white font-bold">
                  {getInitials()}
                </AvatarFallback>
              </Avatar>
              
              {!showDeleteConfirm && (
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="absolute bottom-0 right-0 p-2 bg-[#f97316] text-white rounded-full hover:bg-[#ea580c] transition-colors disabled:opacity-50 shadow-lg"
                >
                  {uploading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Camera className="h-4 w-4" />
                  )}
                </button>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileSelect}
              className="hidden"
              title="Upload profile photo"
              aria-label="Upload profile photo"
            />

            {uploading && (
              <div className="w-full space-y-2">
                <Progress value={uploadProgress} className="w-full" />
                <p className="text-xs text-center text-muted-foreground">
                  Uploading... {uploadProgress}%
                </p>
              </div>
            )}

            {showDeleteConfirm ? (
              <div className="w-full space-y-2">
                <Alert variant="destructive" className="text-xs">
                  <AlertDescription>Delete your profile photo?</AlertDescription>
                </Alert>
                <div className="flex gap-2">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleDeletePhoto}
                    disabled={uploading}
                    className="flex-1"
                  >
                    <Trash2 className="mr-1 h-3 w-3" />
                    Delete
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowDeleteConfirm(false)}
                    disabled={uploading}
                    className="flex-1"
                  >
                    <X className="mr-1 h-3 w-3" />
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="w-full space-y-2">
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  variant="outline"
                  className="w-full border-[#1e3a5f] text-[#1e3a5f] hover:bg-[#1e3a5f] hover:text-white"
                >
                  <Upload className="mr-2 h-4 w-4" />
                  {uploading ? 'Uploading...' : effectivePhotoUrl ? 'Change Photo' : 'Upload Photo'}
                </Button>
                
                {effectivePhotoUrl && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowDeleteConfirm(true)}
                    disabled={uploading}
                    className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Photo
                  </Button>
                )}
              </div>
            )}

            <div className="text-xs text-center text-muted-foreground space-y-1">
              <p>Max 2MB • JPEG, PNG, WEBP</p>
              <p>Recommended: Square image, 500x500px</p>
            </div>
          </CardContent>
        </Card>

        {/* Profile Information Card */}
        <Card className="md:col-span-2 border-t-4 border-t-[#f97316]">
          <CardHeader>
            <CardTitle className="text-[#1e3a5f]">Profile Information</CardTitle>
            <CardDescription>Manage your account details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-end gap-2">
              {isEditingProfile ? (
                <>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setUsername(effectiveUsername);
                      setEmail(effectiveEmail);
                      setIsEditingProfile(false);
                    }}
                    disabled={isSavingProfile}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSaveProfile}
                    className="bg-[#1e3a5f] hover:bg-[#152a45]"
                    disabled={isSavingProfile}
                  >
                    {isSavingProfile ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      'Save Changes'
                    )}
                  </Button>
                </>
              ) : (
                <Button
                  variant="outline"
                  onClick={() => setIsEditingProfile(true)}
                  className="border-[#1e3a5f] text-[#1e3a5f] hover:bg-[#1e3a5f] hover:text-white"
                >
                  Edit Profile
                </Button>
              )}
            </div>

            {isEditingProfile ? (
              <div className="space-y-4 p-4 bg-muted/50 rounded-lg border">
                <div className="space-y-2">
                  <Label htmlFor="profile-username">Username</Label>
                  <Input
                    id="profile-username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    disabled={isSavingProfile}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profile-email">Email</Label>
                  <Input
                    id="profile-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email"
                    disabled={isSavingProfile}
                  />
                  <p className="text-xs text-muted-foreground">
                    Changing email may require verification through your inbox.
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                  <User className="h-5 w-5 text-[#1e3a5f]" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground">Username</p>
                    <p className="text-base font-semibold">{effectiveUsername || 'Not set'}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                  <Mail className="h-5 w-5 text-[#1e3a5f]" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground">Email</p>
                    <p className="text-base font-semibold">{effectiveEmail}</p>
                    <span className="text-xs text-green-600 flex items-center gap-1">
                      <Check className="h-3 w-3" />
                      Verified
                    </span>
                  </div>
                </div>
              </>
            )}

            <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
              <Shield className="h-5 w-5 text-[#1e3a5f]" />
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">Account Type</p>
                <p className="text-base font-semibold capitalize">
                  {profile?.role || 'User'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
              <Calendar className="h-5 w-5 text-[#1e3a5f]" />
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">Member Since</p>
                <p className="text-base font-semibold">
                  {profile?.created_at 
                    ? new Date(profile.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })
                    : new Date(user.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })
                  }
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
