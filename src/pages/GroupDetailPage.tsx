import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Users, MessageCircle, ArrowLeft, Send, Clock, User as UserIcon } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { isGroupMember, getGroupPosts, createGroupPost, getGroupMemberCount, type GroupPost } from '@/db/groupApi';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNow } from 'date-fns';

export default function GroupDetailPage() {
  const { groupName } = useParams<{ groupName: string }>();
  const { user, profile } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isMember, setIsMember] = useState(false);
  const [posts, setPosts] = useState<GroupPost[]>([]);
  const [memberCount, setMemberCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [postTitle, setPostTitle] = useState('');
  const [postContent, setPostContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const decodedGroupName = groupName ? decodeURIComponent(groupName) : '';

  useEffect(() => {
    checkMembershipAndLoadData();
  }, [user, groupName]);

  const checkMembershipAndLoadData = async () => {
    if (!user || !groupName) {
      navigate('/support-groups');
      return;
    }

    setLoading(true);
    const memberStatus = await isGroupMember(user.id, decodedGroupName);
    
    if (!memberStatus) {
      toast({
        title: 'Access Denied',
        description: 'You must join this group to view its activities.',
        variant: 'destructive',
      });
      navigate('/support-groups');
      return;
    }

    setIsMember(true);
    await loadGroupData();
    setLoading(false);
  };

  const loadGroupData = async () => {
    const [postsData, count] = await Promise.all([
      getGroupPosts(decodedGroupName),
      getGroupMemberCount(decodedGroupName),
    ]);
    setPosts(postsData);
    setMemberCount(count);
  };

  const handleSubmitPost = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user || !profile) {
      toast({
        title: 'Error',
        description: 'You must be logged in to post.',
        variant: 'destructive',
      });
      return;
    }

    if (!postTitle.trim() || !postContent.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Please provide both title and content for your post.',
        variant: 'destructive',
      });
      return;
    }

    setSubmitting(true);
    const result = await createGroupPost(
      decodedGroupName,
      user.id,
      profile.username || 'Anonymous',
      postTitle,
      postContent
    );

    if (result.success && result.post) {
      setPosts([result.post, ...posts]);
      setPostTitle('');
      setPostContent('');
      toast({
        title: 'Post Created!',
        description: 'Your post has been shared with the group.',
      });
    } else {
      toast({
        title: 'Error',
        description: result.error || 'Failed to create post.',
        variant: 'destructive',
      });
    }

    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 xl:py-12">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
            <p className="mt-4 text-muted-foreground">Loading group activities...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 xl:py-12">
      {/* Header */}
      <div className="mb-8">
        <Link to="/support-groups">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Support Groups
          </Button>
        </Link>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold xl:text-4xl bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              {decodedGroupName}
            </h1>
            <p className="text-muted-foreground flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {memberCount} members
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="h-4 w-4" />
                {posts.length} posts
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Welcome Message */}
      <Card className="mb-8 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-primary" />
            Welcome to the Community!
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Connect with others facing similar health challenges. Share experiences, get support, and learn from a caring community. 
            Feel free to post questions, share tips, and offer encouragement to fellow members.
          </p>
        </CardContent>
      </Card>

      {/* Create Post Form */}
      <Card className="mb-8 border-2 border-primary/30">
        <CardHeader>
          <CardTitle>Share with the Group</CardTitle>
          <CardDescription>Post a question, share your experience, or offer support to others</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmitPost} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="post-title">Title</Label>
              <Input
                id="post-title"
                placeholder="Enter a title for your post..."
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                disabled={submitting}
                className="border-2 focus:border-primary"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="post-content">Content</Label>
              <Textarea
                id="post-content"
                placeholder="Share your thoughts, questions, or experiences..."
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                disabled={submitting}
                rows={4}
                className="border-2 focus:border-primary resize-none"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full gradient-primary text-white"
              disabled={submitting || !postTitle.trim() || !postContent.trim()}
            >
              {submitting ? (
                <>
                  <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  Posting...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Post to Group
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Group Posts */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold mb-4">Group Activities</h2>
        
        {posts.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <MessageCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No posts yet. Be the first to share!</p>
            </CardContent>
          </Card>
        ) : (
          posts.map((post) => (
            <Card key={post.id} className="border-2 border-border hover:border-primary/50 transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{post.title}</CardTitle>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <UserIcon className="h-3 w-3" />
                        {post.username}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                      </span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground whitespace-pre-wrap">{post.content}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
