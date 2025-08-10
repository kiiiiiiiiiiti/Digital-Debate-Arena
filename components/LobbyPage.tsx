import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  MessageSquare, 
  Users, 
  Clock, 
  Plus, 
  Filter,
  Trophy,
  Settings,
  Bell,
  Search,
  Play,
  Eye,
  Swords,
  TrendingUp,
  Calendar,
  Globe
} from 'lucide-react';

export function LobbyPage({ user, debates, onNavigate, onJoinDebate, notifications, onMarkNotificationRead }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedDuration, setSelectedDuration] = useState('all');

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'technology', label: 'Technology' },
    { value: 'politics', label: 'Politics' },
    { value: 'environment', label: 'Environment' },
    { value: 'society', label: 'Society' },
    { value: 'science', label: 'Science' },
    { value: 'economics', label: 'Economics' }
  ];

  const difficulties = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
    { value: 'expert', label: 'Expert' }
  ];

  const durations = [
    { value: 'all', label: 'Any Duration' },
    { value: 'short', label: 'Quick (5-10 min)' },
    { value: 'medium', label: 'Standard (15-20 min)' },
    { value: 'long', label: 'Extended (25-30 min)' }
  ];

  const filteredDebates = debates.filter(debate => {
    if (selectedCategory !== 'all' && debate.category.toLowerCase() !== selectedCategory) return false;
    if (selectedDifficulty !== 'all' && debate.difficulty.toLowerCase() !== selectedDifficulty) return false;
    if (selectedDuration !== 'all') {
      const duration = parseInt(debate.duration);
      if (selectedDuration === 'short' && duration > 10) return false;
      if (selectedDuration === 'medium' && (duration < 15 || duration > 20)) return false;
      if (selectedDuration === 'long' && duration < 25) return false;
    }
    return true;
  });

  const liveDebates = filteredDebates.filter(d => d.status === 'live');
  const upcomingDebates = filteredDebates.filter(d => d.status === 'upcoming');
  const trendingDebates = filteredDebates.slice(0, 3);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'live':
        return <Badge className="bg-red-100 text-red-700 border-red-200">🔴 LIVE</Badge>;
      case 'upcoming':
        return <Badge className="bg-blue-100 text-blue-700 border-blue-200">📅 UPCOMING</Badge>;
      case 'completed':
        return <Badge className="bg-gray-100 text-gray-700 border-gray-200">✅ COMPLETED</Badge>;
      default:
        return null;
    }
  };

  const formatTimeUntil = (startTime) => {
    const diff = new Date(startTime) - new Date();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) return `${hours}h ${minutes % 60}m`;
    return `${minutes}m`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Debate Lobby</h1>
                  <p className="text-xs text-gray-600">Welcome back, {user.name}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigate('leaderboard')}
                className="hidden md:flex"
              >
                <Trophy className="h-4 w-4 mr-2" />
                Leaderboard
              </Button>
              
              <div className="relative">
                <Button variant="outline" size="sm">
                  <Bell className="h-4 w-4" />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                      {notifications.length}
                    </span>
                  )}
                </Button>
              </div>
              
              <Avatar className="h-8 w-8 cursor-pointer" onClick={() => onNavigate('profile')}>
                <AvatarFallback>{user.avatar}</AvatarFallback>
              </Avatar>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('settings')}
              >
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto py-6 space-y-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-0 card-shadow" onClick={() => onNavigate('create-debate')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Plus className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Create Debate</h3>
              <p className="text-sm text-gray-600">Start a new debate room</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-0 card-shadow" onClick={() => onNavigate('leaderboard')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Trophy className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Leaderboard</h3>
              <p className="text-sm text-gray-600">View top debaters</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-0 card-shadow" onClick={() => onNavigate('profile')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">My Profile</h3>
              <p className="text-sm text-gray-600">View your stats</p>
            </CardContent>
          </Card>

          <Card className="border-0 card-shadow">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Rating: {user.stats?.rating || 1250}</h3>
              <p className="text-sm text-gray-600">{user.stats?.rank || 'Silver'} Rank</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-0 card-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold text-gray-900 flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Filter Debates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Category</label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Difficulty</label>
                <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {difficulties.map((difficulty) => (
                      <SelectItem key={difficulty.value} value={difficulty.value}>
                        {difficulty.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Duration</label>
                <Select value={selectedDuration} onValueChange={setSelectedDuration}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {durations.map((duration) => (
                      <SelectItem key={duration.value} value={duration.value}>
                        {duration.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="live" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white border">
            <TabsTrigger value="live" className="data-[state=active]:bg-red-50 data-[state=active]:text-red-700">
              🔴 Live ({liveDebates.length})
            </TabsTrigger>
            <TabsTrigger value="upcoming" className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
              📅 Upcoming ({upcomingDebates.length})
            </TabsTrigger>
            <TabsTrigger value="trending" className="data-[state=active]:bg-purple-50 data-[state=active]:text-purple-700">
              🔥 Trending
            </TabsTrigger>
          </TabsList>

          <TabsContent value="live" className="space-y-4">
            {liveDebates.length === 0 ? (
              <Card className="border-0 card-shadow">
                <CardContent className="p-12 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <MessageSquare className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No Live Debates</h3>
                  <p className="text-gray-600 mb-4">No debates are currently live. Start one or check upcoming debates.</p>
                  <Button onClick={() => onNavigate('create-debate')} className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                    Create New Debate
                  </Button>
                </CardContent>
              </Card>
            ) : (
              liveDebates.map((debate) => (
                <Card key={debate.id} className="border-0 card-shadow hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          {getStatusBadge(debate.status)}
                          <Badge variant="outline">{debate.category}</Badge>
                          <Badge variant="outline">{debate.difficulty}</Badge>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{debate.topic}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {debate.duration}
                          </span>
                          <span className="flex items-center">
                            <Eye className="h-4 w-4 mr-1" />
                            {debate.spectators} watching
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <div className="flex items-center space-x-2 mb-1">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{debate.participants.pro.avatar}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-sm">{debate.participants.pro.name}</p>
                              <p className="text-xs text-green-600">PRO</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center">
                          <Swords className="h-5 w-5 text-gray-400" />
                        </div>
                        
                        <div className="text-center">
                          <div className="flex items-center space-x-2 mb-1">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{debate.participants.con.avatar}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-sm">{debate.participants.con.name}</p>
                              <p className="text-xs text-red-600">CON</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onJoinDebate(debate, 'spectator')}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Watch
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="upcoming" className="space-y-4">
            {upcomingDebates.length === 0 ? (
              <Card className="border-0 card-shadow">
                <CardContent className="p-12 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Calendar className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No Upcoming Debates</h3>
                  <p className="text-gray-600 mb-4">No debates are scheduled. Create one to get started!</p>
                  <Button onClick={() => onNavigate('create-debate')} className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                    Create New Debate
                  </Button>
                </CardContent>
              </Card>
            ) : (
              upcomingDebates.map((debate) => (
                <Card key={debate.id} className="border-0 card-shadow hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          {getStatusBadge(debate.status)}
                          <Badge variant="outline">{debate.category}</Badge>
                          <Badge variant="outline">{debate.difficulty}</Badge>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{debate.topic}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            Starts in {formatTimeUntil(debate.startTime)}
                          </span>
                          <span className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {debate.spectators} interested
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <div className="flex items-center space-x-2 mb-1">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{debate.participants.pro.avatar}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-sm">{debate.participants.pro.name}</p>
                              <p className="text-xs text-green-600">PRO</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center">
                          <span className="text-2xl">VS</span>
                        </div>
                        
                        <div className="text-center">
                          {debate.participants.con ? (
                            <div className="flex items-center space-x-2 mb-1">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback>{debate.participants.con.avatar}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-sm">{debate.participants.con.name}</p>
                                <p className="text-xs text-red-600">CON</p>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center">
                                <Plus className="h-4 w-4 text-gray-400" />
                              </div>
                              <div>
                                <p className="font-medium text-sm text-gray-500">Open Spot</p>
                                <p className="text-xs text-red-600">CON</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        {!debate.participants.con && (
                          <Button
                            size="sm"
                            onClick={() => onJoinDebate(debate, 'debater')}
                            className="bg-red-500 hover:bg-red-600 text-white"
                          >
                            Join as CON
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onJoinDebate(debate, 'spectator')}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Watch
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="trending" className="space-y-4">
            {trendingDebates.map((debate, index) => (
              <Card key={debate.id} className="border-0 card-shadow hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      #{index + 1}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getStatusBadge(debate.status)}
                        <Badge variant="outline">{debate.category}</Badge>
                        <Badge className="bg-orange-100 text-orange-700">🔥 Trending</Badge>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{debate.topic}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                        <span className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          {debate.spectators} viewers
                        </span>
                        <span className="flex items-center">
                          <TrendingUp className="h-4 w-4 mr-1" />
                          High engagement
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <span className="text-sm text-gray-600">
                            {debate.participants.pro.name} vs {debate.participants.con?.name || 'TBD'}
                          </span>
                        </div>
                        
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onJoinDebate(debate, 'spectator')}
                        >
                          {debate.status === 'live' ? (
                            <>
                              <Play className="h-4 w-4 mr-1" />
                              Watch Live
                            </>
                          ) : (
                            <>
                              <Eye className="h-4 w-4 mr-1" />
                              View Details
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}