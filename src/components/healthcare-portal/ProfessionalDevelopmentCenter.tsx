import { useState, useMemo } from 'react';
import {
  GraduationCap,
  CheckCircle2,
  FileCheck,
  Badge,
  Calendar,
  Award,
  BookOpen,
  Download,
  ExternalLink,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge as UiBadge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export interface LearningTrack {
  id: string;
  title: string;
  credits: number;
  completion: number;
  renewalDeadline: string;
  accreditation: string;
  certificateId: string;
  modules: string[];
  description?: string;
  complexity?: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedHours?: number;
  instructor?: string;
}

interface ProfessionalDevelopmentCenterProps {
  learningTracks: LearningTrack[];
}

export function ProfessionalDevelopmentCenter({ learningTracks }: ProfessionalDevelopmentCenterProps) {
  const [activeTab, setActiveTab] = useState('overview');

  // Calculate statistics
  const stats = useMemo(() => {
    const totalCredits = learningTracks.reduce((sum, track) => sum + track.credits, 0);
    const totalCompletion = learningTracks.reduce((sum, track) => sum + track.completion, 0);
    const avgCompletion = Math.round(totalCompletion / learningTracks.length);
    const upcomingRenewals = learningTracks.filter((track) => {
      const deadline = new Date(track.renewalDeadline);
      const today = new Date();
      const daysUntil = Math.floor((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      return daysUntil > 0 && daysUntil <= 90;
    }).length;

    return {
      totalCredits,
      averageCompletion: avgCompletion,
      upcomingRenewals,
      completedTracks: learningTracks.filter((t) => t.completion === 100).length,
    };
  }, [learningTracks]);

  const sortedTracks = useMemo(() => {
    return [...learningTracks].sort((a, b) => b.completion - a.completion);
  }, [learningTracks]);

  const getComplexityColor = (complexity?: string) => {
    if (complexity === 'Beginner') return 'bg-green-100 text-green-800 border-green-300';
    if (complexity === 'Intermediate') return 'bg-amber-100 text-amber-800 border-amber-300';
    return 'bg-red-100 text-red-800 border-red-300';
  };

  const getDaysUntilRenewal = (deadline: string): number => {
    const deadlineDate = new Date(deadline);
    const today = new Date();
    return Math.floor((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-lg border border-blue-100 bg-gradient-to-r from-blue-50/80 to-cyan-50/60 p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <GraduationCap className="h-6 w-6 text-blue-700" />
          <h2 className="text-2xl font-bold text-slate-900">Professional Development Center</h2>
        </div>
        <p className="text-slate-600 max-w-3xl">
          Accredited learning tracks with structured certifications, digital credentials, and verifiable qualifications. Earn CPE credits and build your professional profile with industry-recognized certifications.
        </p>
      </section>

      {/* Dashboard Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <Award className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Total Credits Available</p>
            <p className="text-2xl font-bold text-blue-700">{stats.totalCredits}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <TrendingUp className="h-5 w-5 text-blue-700 mb-2" />
            <p className="text-sm text-slate-500">Average Progress</p>
            <p className="text-2xl font-bold text-blue-700">{stats.averageCompletion}%</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <CheckCircle2 className="h-5 w-5 text-green-600 mb-2" />
            <p className="text-sm text-slate-500">Completed Tracks</p>
            <p className="text-2xl font-bold text-green-600">{stats.completedTracks}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-100 bg-white">
          <CardContent className="pt-6">
            <AlertCircle className="h-5 w-5 text-amber-600 mb-2" />
            <p className="text-sm text-slate-500">Renewals Due Soon</p>
            <p className="text-2xl font-bold text-amber-600">{stats.upcomingRenewals}</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Learning Tracks</TabsTrigger>
          <TabsTrigger value="credentials">Credentials</TabsTrigger>
          <TabsTrigger value="renewal">Renewal Schedule</TabsTrigger>
        </TabsList>

        {/* Learning Tracks Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-6">
            {sortedTracks.map((track) => {
              const daysUntil = getDaysUntilRenewal(track.renewalDeadline);

              return (
                <Card
                  key={track.id}
                  className="border-blue-100 hover:shadow-lg transition-shadow overflow-hidden"
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{track.title}</CardTitle>
                        {track.description && (
                          <p className="text-sm text-slate-600 line-clamp-2">{track.description}</p>
                        )}
                      </div>
                      <div className="flex-shrink-0 text-right">
                        {track.complexity && (
                          <UiBadge
                            className={`${getComplexityColor(track.complexity)} mb-2 block font-semibold`}
                          >
                            {track.complexity}
                          </UiBadge>
                        )}
                        <div className="inline-flex items-center gap-1 text-sm font-bold text-blue-700">
                          <Award className="h-4 w-4" />
                          {track.credits} CPE
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Progress Section */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-700">Progress</p>
                        <p className="text-sm font-bold text-blue-700">{track.completion}%</p>
                      </div>
                      <Progress value={track.completion} className="h-2" />
                    </div>

                    {/* Track Details Grid */}
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="p-2 bg-slate-50 rounded">
                        <p className="text-slate-500 text-xs font-medium">Accreditation</p>
                        <p className="font-semibold text-slate-900 line-clamp-1">{track.accreditation}</p>
                      </div>
                      <div className="p-2 bg-slate-50 rounded">
                        <p className="text-slate-500 text-xs font-medium">Certificate ID</p>
                        <p className="font-mono text-xs text-slate-900">{track.certificateId}</p>
                      </div>
                      {track.estimatedHours && (
                        <div className="p-2 bg-slate-50 rounded">
                          <p className="text-slate-500 text-xs font-medium">Est. Hours</p>
                          <p className="font-semibold text-slate-900">{track.estimatedHours} hrs</p>
                        </div>
                      )}
                      <div className="p-2 bg-slate-50 rounded">
                        <p className="text-slate-500 text-xs font-medium">Renewal Due</p>
                        <p
                          className={`font-semibold ${
                            daysUntil <= 30 ? 'text-red-700' : daysUntil <= 90 ? 'text-amber-700' : 'text-green-700'
                          }`}
                        >
                          {daysUntil} days
                        </p>
                      </div>
                    </div>

                    {/* Modules Section */}
                    <div className="pt-3 border-t border-slate-200">
                      <p className="text-sm font-semibold text-slate-700 mb-2">Course Modules</p>
                      <div className="space-y-2">
                        {track.modules.map((module, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 p-2 rounded bg-blue-50 text-sm"
                          >
                            {track.completion > (idx / track.modules.length) * 100 ? (
                              <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0" />
                            ) : (
                              <BookOpen className="h-4 w-4 text-slate-400 flex-shrink-0" />
                            )}
                            <span className="text-slate-800">{module}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-3 border-t border-slate-200">
                      <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
                        <BookOpen className="h-4 w-4 mr-1" />
                        {track.completion === 100 ? 'View Certificate' : 'Continue Learning'}
                      </Button>
                      {track.completion === 100 && (
                        <Button size="sm" variant="outline" className="flex-1">
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Credentials Tab */}
        <TabsContent value="credentials" className="space-y-4">
          <Card className="border-blue-100 bg-white/95">
            <CardHeader>
              <CardTitle>Digital Credentials</CardTitle>
              <CardDescription>Verifiable certificates and professional badges</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                {sortedTracks
                  .filter((track) => track.completion === 100)
                  .map((track) => (
                    <Card key={track.id} className="border-emerald-100 bg-emerald-50">
                      <CardHeader>
                        <CardTitle className="text-base flex items-center gap-2">
                          <FileCheck className="h-5 w-5 text-emerald-600" />
                          {track.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="space-y-1">
                          <p className="text-xs text-slate-600">Certificate ID</p>
                          <p className="font-mono text-sm font-semibold text-slate-900">
                            {track.certificateId}
                          </p>
                        </div>
                        <div className="flex gap-2 pt-2 border-t border-emerald-200">
                          <Button size="sm" variant="outline" className="flex-1 text-xs">
                            <Download className="h-3.5 w-3.5 mr-1" />
                            PDF
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1 text-xs">
                            <ExternalLink className="h-3.5 w-3.5 mr-1" />
                            LinkedIn
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1 text-xs">
                            <Badge className="h-3.5 w-3.5 mr-1" />
                            QR
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
              {sortedTracks.filter((t) => t.completion === 100).length === 0 && (
                <div className="p-6 text-center bg-slate-50 rounded">
                  <GraduationCap className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-slate-600 font-medium">No completed certifications yet</p>
                  <p className="text-sm text-slate-500 mt-1">Complete a learning track to earn credentials</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Renewal Schedule Tab */}
        <TabsContent value="renewal" className="space-y-4">
          <Card className="border-blue-100 bg-white/95">
            <CardHeader>
              <CardTitle>Renewal Schedule</CardTitle>
              <CardDescription>Track your credential renewal deadlines</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {sortedTracks
                  .sort((a, b) => new Date(a.renewalDeadline).getTime() - new Date(b.renewalDeadline).getTime())
                  .map((track) => {
                    const daysUntil = getDaysUntilRenewal(track.renewalDeadline);
                    const isUrgent = daysUntil <= 30;
                    const isUpcoming = daysUntil <= 90;

                    return (
                      <div
                        key={track.id}
                        className={`p-3 rounded border ${
                          isUrgent
                            ? 'border-red-200 bg-red-50'
                            : isUpcoming
                              ? 'border-amber-200 bg-amber-50'
                              : 'border-green-200 bg-green-50'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-semibold text-slate-900">{track.title}</p>
                            <div className="flex items-center gap-2 mt-1 text-sm text-slate-600">
                              <Calendar className="h-4 w-4" />
                              <span>{track.renewalDeadline}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p
                              className={`font-bold text-lg ${
                                isUrgent
                                  ? 'text-red-700'
                                  : isUpcoming
                                    ? 'text-amber-700'
                                    : 'text-green-700'
                              }`}
                            >
                              {daysUntil} days
                            </p>
                            {isUrgent && (
                              <p className="text-xs text-red-600 font-semibold mt-1">ACTION NEEDED</p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
