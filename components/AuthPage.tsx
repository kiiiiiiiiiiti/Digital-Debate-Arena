import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { MessageSquare, ArrowLeft, Mail, Lock, User, Trophy } from 'lucide-react';

export function AuthPage({ onNavigate }) {
  const [authMode, setAuthMode] = useState('signup');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    experience: 'beginner'
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create mock user
    const mockUser = {
      id: 1,
      name: formData.name || 'Alex Champion',
      email: formData.email || 'alex@example.com',
      avatar: '👨‍💼',
      joinDate: new Date().toISOString(),
      stats: {
        totalDebates: 24,
        wins: 16,
        winRate: 67,
        rating: 1250,
        rank: 'Silver',
        streak: 3,
        favoriteCategories: ['Technology', 'Politics', 'Science']
      },
      badges: [
        { id: 1, name: 'First Victory', icon: '🏆', earned: true },
        { id: 2, name: 'Tech Expert', icon: '💻', earned: true },
        { id: 3, name: 'Debate Master', icon: '🎯', earned: false }
      ]
    };

    onNavigate('lobby', { user: mockUser });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <Button
            variant="ghost"
            className="mb-4 text-gray-600 hover:text-gray-900"
            onClick={() => onNavigate('landing')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <MessageSquare className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Digital Debate Arena</h1>
              <p className="text-xs text-gray-600">Where Ideas Clash</p>
            </div>
          </div>
        </div>

        <Card className="border-0 card-shadow-lg animate-fade-in-up">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl font-bold text-gray-900">
              {authMode === 'login' ? 'Welcome Back!' : 'Join the Arena'}
            </CardTitle>
            <p className="text-gray-600 mt-2">
              {authMode === 'login' 
                ? 'Continue your debating journey' 
                : 'Start your path to becoming a debate champion'
              }
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <Tabs value={authMode} onValueChange={setAuthMode} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-gray-100">
                <TabsTrigger value="login" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
                  Sign In
                </TabsTrigger>
                <TabsTrigger value="signup" className="data-[state=active]:bg-white data-[state=active]:text-blue-600">
                  Sign Up
                </TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-700">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="pl-10 bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-gray-700">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="pl-10 bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-3 debate-button"
                  >
                    Enter the Arena
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup" className="space-y-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-700">Display Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Choose your debate name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="pl-10 bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-700">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="pl-10 bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-gray-700">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="pl-10 bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience" className="text-gray-700">Debate Experience</Label>
                    <select
                      id="experience"
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="beginner">Beginner - New to debating</option>
                      <option value="intermediate">Intermediate - Some experience</option>
                      <option value="advanced">Advanced - Experienced debater</option>
                      <option value="expert">Expert - Competition level</option>
                    </select>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-3 debate-button"
                  >
                    Join the Arena
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            {/* Features Highlight */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-600 text-center mb-3">What you'll get:</p>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-1">
                    <MessageSquare className="h-4 w-4 text-blue-600" />
                  </div>
                  <span className="text-xs text-gray-600">Live Debates</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mb-1">
                    <Trophy className="h-4 w-4 text-purple-600" />
                  </div>
                  <span className="text-xs text-gray-600">Rankings</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mb-1">
                    <User className="h-4 w-4 text-green-600" />
                  </div>
                  <span className="text-xs text-gray-600">Community</span>
                </div>
              </div>
            </div>

            {authMode === 'signup' && (
              <p className="text-xs text-gray-500 text-center">
                By signing up, you agree to our Terms of Service and Privacy Policy.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Social Proof */}
        <div className="mt-8 text-center animate-fade-in">
          <p className="text-sm text-gray-600 mb-3">Trusted by debaters worldwide</p>
          <div className="flex justify-center space-x-6 text-xs text-gray-500">
            <span>🌍 150+ Countries</span>
            <span>👥 10K+ Members</span>
            <span>🏆 50K+ Debates</span>
          </div>
        </div>
      </div>
    </div>
  );
}