import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, MessageCircle, Calendar, Globe, Heart, Activity, Download, FileText, Video, CheckCircle, UserPlus, UserMinus } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getUserGroupMemberships, joinGroup, leaveGroup } from '@/db/groupApi';
import { useToast } from '@/hooks/use-toast';

export default function SupportGroupsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [joinedGroups, setJoinedGroups] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    if (user) {
      loadUserMemberships();
    }
  }, [user]);

  const loadUserMemberships = async () => {
    if (!user) return;
    const memberships = await getUserGroupMemberships(user.id);
    setJoinedGroups(new Set(memberships.map(m => m.group_name)));
  };

  const handleJoinLeaveGroup = async (groupName: string) => {
    if (!user) {
      toast({
        title: 'Authentication Required',
        description: 'Please sign in using the sign in button in the header to join support groups.',
        variant: 'destructive',
      });
      return;
    }

    setLoading({ ...loading, [groupName]: true });

    const isJoined = joinedGroups.has(groupName);
    const result = isJoined 
      ? await leaveGroup(user.id, groupName)
      : await joinGroup(user.id, groupName);

    if (result.success) {
      const newJoinedGroups = new Set(joinedGroups);
      if (isJoined) {
        newJoinedGroups.delete(groupName);
        toast({
          title: 'Left Group',
          description: `You have left ${groupName}.`,
        });
      } else {
        newJoinedGroups.add(groupName);
        toast({
          title: 'Joined Group!',
          description: `Welcome to ${groupName}! Connect with others facing similar health challenges.`,
        });
      }
      setJoinedGroups(newJoinedGroups);
    } else {
      toast({
        title: 'Error',
        description: result.error || 'Failed to update group membership.',
        variant: 'destructive',
      });
    }

    setLoading({ ...loading, [groupName]: false });
  };

  const downloadResource = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: 'Download Started',
      description: `Downloading ${filename}...`,
    });
  };

  const watchVideo = (url: string, title: string) => {
    window.open(url, '_blank');
    toast({
      title: 'Opening Video',
      description: `Opening ${title} in a new tab...`,
    });
  };
  const supportGroups = [
    {
      name: 'Diabetes Support Community',
      category: 'Metabolic Disorders',
      members: '15,000+',
      description: 'Connect with others managing diabetes, share experiences, and get support from peers and healthcare professionals.',
      icon: <Activity className="h-6 w-6" />,
      color: 'text-primary'
    },
    {
      name: 'Heart Health Warriors',
      category: 'Cardiovascular',
      members: '12,000+',
      description: 'Support group for individuals with heart conditions, focusing on lifestyle changes and emotional support.',
      icon: <Heart className="h-6 w-6" />,
      color: 'text-destructive'
    },
    {
      name: 'Food Allergy Parents Network',
      category: 'Food Allergies',
      members: '20,000+',
      description: 'Parents supporting parents in managing children with food allergies, sharing recipes and safety tips.',
      icon: <Users className="h-6 w-6" />,
      color: 'text-warning'
    },
    {
      name: 'Digestive Health Support',
      category: 'Digestive Disorders',
      members: '8,500+',
      description: 'Community for those with IBS, Crohn\'s, celiac disease, and other digestive conditions.',
      icon: <MessageCircle className="h-6 w-6" />,
      color: 'text-secondary'
    },
    {
      name: 'Cancer Nutrition Support',
      category: 'Cancer Care',
      members: '10,000+',
      description: 'Nutritional support and guidance for cancer patients and survivors during treatment and recovery.',
      icon: <Activity className="h-6 w-6" />,
      color: 'text-accent'
    },
    {
      name: 'Mental Health & Nutrition',
      category: 'Mental Health',
      members: '7,000+',
      description: 'Exploring the connection between nutrition and mental health with peer support.',
      icon: <Heart className="h-6 w-6" />,
      color: 'text-info'
    }
  ];

  const upcomingEvents = [
    {
      title: 'Diabetes Management Workshop',
      date: 'January 15, 2026',
      time: '2:00 PM EST',
      type: 'Virtual Webinar'
    },
    {
      title: 'Heart-Healthy Cooking Class',
      date: 'January 20, 2026',
      time: '6:00 PM EST',
      type: 'Interactive Session'
    },
    {
      title: 'Food Allergy Safety Q&A',
      date: 'January 25, 2026',
      time: '7:00 PM EST',
      type: 'Live Q&A'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 xl:py-12">
      {/* Header */}
      <div className="mb-8 text-center animate-fade-in-up">
        <h1 className="mb-4 text-4xl font-bold xl:text-5xl bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          Patient Support Groups
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Connect with others facing similar health challenges. Share experiences, get support, and learn from a caring community.
        </p>
      </div>

      {/* Support Groups Grid */}
      <div className="mb-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {supportGroups.map((group, index) => (
          <Card key={index} className="transition-all duration-300 hover:shadow-xl border-2 hover:border-primary/50 card-3d animate-fade-in-scale" style={{ animationDelay: `${index * 0.1}s` }}>
            <CardHeader>
              <div className={`mb-4 ${group.color}`}>
                {group.icon}
              </div>
              <CardTitle>{group.name}</CardTitle>
              <CardDescription>
                <span className="font-semibold">{group.category}</span> • {group.members} members
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">{group.description}</p>
              <div className="space-y-2">
                {joinedGroups.has(group.name) ? (
                  <>
                    <Link to={`/support-groups/${encodeURIComponent(group.name)}`} className="block">
                      <Button className="w-full gradient-primary text-white">
                        <MessageCircle className="mr-2 h-4 w-4" />
                        Enter Group
                      </Button>
                    </Link>
                    <Button 
                      variant="outline"
                      className="w-full"
                      onClick={() => handleJoinLeaveGroup(group.name)}
                      disabled={loading[group.name]}
                    >
                      {loading[group.name] ? (
                        <>
                          <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
                          Processing...
                        </>
                      ) : (
                        <>
                          <UserMinus className="mr-2 h-4 w-4" />
                          Leave Group
                        </>
                      )}
                    </Button>
                  </>
                ) : (
                  <Button 
                    className="w-full gradient-primary text-white"
                    onClick={() => handleJoinLeaveGroup(group.name)}
                    disabled={loading[group.name]}
                  >
                    {loading[group.name] ? (
                      <>
                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                        Joining...
                      </>
                    ) : (
                      <>
                        <UserPlus className="mr-2 h-4 w-4" />
                        Join Group
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Upcoming Events */}
      <div className="mb-12">
        <h2 className="mb-6 text-3xl font-bold text-center">Upcoming Events</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {upcomingEvents.map((event, index) => (
            <Card key={index} className="border-2 border-primary/20 hover:border-primary/50 transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">{event.type}</span>
                </div>
                <CardTitle className="text-lg">{event.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-1">{event.date}</p>
                <p className="text-sm text-muted-foreground mb-4">{event.time}</p>
                <Button variant="outline" className="w-full">Register Now</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <Card className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border-2">
        <CardHeader>
          <CardTitle className="text-2xl">Benefits of Joining Support Groups</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-start space-x-3">
              <MessageCircle className="h-5 w-5 text-primary mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Peer Support</h3>
                <p className="text-sm text-muted-foreground">Connect with others who understand your journey</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Globe className="h-5 w-5 text-secondary mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Expert Guidance</h3>
                <p className="text-sm text-muted-foreground">Access to healthcare professionals and nutritionists</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Calendar className="h-5 w-5 text-accent mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Regular Events</h3>
                <p className="text-sm text-muted-foreground">Workshops, webinars, and educational sessions</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Heart className="h-5 w-5 text-destructive mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Emotional Support</h3>
                <p className="text-sm text-muted-foreground">Share experiences in a safe, supportive environment</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Resources Tabs */}
      <div className="mt-12">
        <h2 className="mb-6 text-3xl font-bold text-center">Support Group Resources</h2>
        <Tabs defaultValue="guides" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="guides">Guides & PDFs</TabsTrigger>
            <TabsTrigger value="videos">Video Resources</TabsTrigger>
            <TabsTrigger value="links">Helpful Links</TabsTrigger>
          </TabsList>

          <TabsContent value="guides" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Living with Diabetes: A Complete Guide
                </CardTitle>
                <CardDescription>Comprehensive guide for diabetes management (PDF, 45 pages)</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={() => downloadResource('https://www.cdc.gov/diabetes/pdfs/managing/Diabetes-Meal-Planning.pdf', 'Living-with-Diabetes-Complete-Guide.pdf')}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Heart Health Handbook
                </CardTitle>
                <CardDescription>Essential information for cardiovascular health (PDF, 38 pages)</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={() => downloadResource('https://www.nhlbi.nih.gov/files/docs/public/heart/new_dash.pdf', 'Heart-Health-Handbook.pdf')}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Food Allergy Emergency Action Plan
                </CardTitle>
                <CardDescription>Step-by-step emergency protocols (PDF, 12 pages)</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full" 
                  variant="outline"
                  onClick={() => downloadResource('https://www.foodallergy.org/sites/default/files/2021-03/FARE-Emergency-Action-Plan.pdf', 'Food-Allergy-Emergency-Action-Plan.pdf')}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="videos" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-primary" />
                  Managing Diabetes Through Diet
                </CardTitle>
                <CardDescription>Expert nutritionist explains meal planning (25 min)</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full gradient-primary text-white"
                  onClick={() => watchVideo('https://www.youtube.com/watch?v=AnKBKWFRQWs', 'Managing Diabetes Through Diet')}
                >
                  <Video className="mr-2 h-4 w-4" />
                  Watch Video
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-primary" />
                  Coping with Food Allergies
                </CardTitle>
                <CardDescription>Practical tips for daily life (18 min)</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full gradient-primary text-white"
                  onClick={() => watchVideo('https://www.youtube.com/watch?v=x6utyuP1wNM', 'Coping with Food Allergies')}
                >
                  <Video className="mr-2 h-4 w-4" />
                  Watch Video
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-primary" />
                  Mental Health and Chronic Illness
                </CardTitle>
                <CardDescription>Understanding the connection (30 min)</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full gradient-primary text-white"
                  onClick={() => watchVideo('https://www.youtube.com/watch?v=kBdfcR-8hEY', 'Mental Health and Chronic Illness')}
                >
                  <Video className="mr-2 h-4 w-4" />
                  Watch Video
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="links" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>American Diabetes Association</CardTitle>
                <CardDescription>Official resources and research</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline" asChild>
                  <a href="https://diabetes.org" target="_blank" rel="noopener noreferrer">
                    Visit Website
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Food Allergy Research & Education (FARE)</CardTitle>
                <CardDescription>Leading food allergy organization</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline" asChild>
                  <a href="https://foodallergy.org" target="_blank" rel="noopener noreferrer">
                    Visit Website
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>American Heart Association</CardTitle>
                <CardDescription>Heart health information and support</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="outline" asChild>
                  <a href="https://heart.org" target="_blank" rel="noopener noreferrer">
                    Visit Website
                  </a>
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
