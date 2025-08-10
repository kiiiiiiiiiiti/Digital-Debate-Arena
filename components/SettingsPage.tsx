import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { 
  User, 
  Moon, 
  Bell, 
  Shield, 
  LogOut, 
  Edit3, 
  Check,
  Mail,
  Smartphone
} from 'lucide-react';

export function SettingsPage({ user, isDarkMode, onToggleDarkMode, onNavigate, onLogout }) {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user.name,
    email: user.email
  });
  const [notifications, setNotifications] = useState({
    dailyReminder: true,
    weeklyReport: true,
    encouragements: false
  });

  const handleProfileChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveProfile = () => {
    // In a real app, this would save to backend
    setIsEditing(false);
  };

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-calm p-4 pt-8">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="text-center animate-fade-in">
          <h1 className="text-2xl font-semibold text-gray-800 mb-1">
            Settings
          </h1>
          <p className="text-gray-600">
            Customize your Serenity experience
          </p>
        </div>

        {/* Profile Section */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-3xl animate-fade-in-up">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-medium text-gray-700 flex items-center">
                <User className="h-5 w-5 mr-2 text-primary" />
                Profile
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                className="h-8 w-8 p-0 rounded-full hover:bg-gray-100"
              >
                {isEditing ? <Check className="h-4 w-4" /> : <Edit3 className="h-4 w-4" />}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="px-6 pb-6 space-y-4">
            {/* Avatar */}
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-pastel-blue rounded-full flex items-center justify-center text-2xl">
                {user.avatar}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">Member since</p>
                <p className="font-medium text-gray-800">
                  {new Date(user.joinDate).toLocaleDateString('en', { 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </p>
              </div>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-700">Name</Label>
              <Input
                id="name"
                name="name"
                value={profileData.name}
                onChange={handleProfileChange}
                disabled={!isEditing}
                className={`rounded-2xl border-0 ${
                  isEditing ? 'bg-gray-50 focus:ring-2 focus:ring-primary/30' : 'bg-gray-100'
                } text-gray-700`}
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={profileData.email}
                onChange={handleProfileChange}
                disabled={!isEditing}
                className={`rounded-2xl border-0 ${
                  isEditing ? 'bg-gray-50 focus:ring-2 focus:ring-primary/30' : 'bg-gray-100'
                } text-gray-700`}
              />
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-3xl animate-fade-in-up">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-medium text-gray-700 flex items-center">
              <Moon className="h-5 w-5 mr-2 text-secondary" />
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent className="px-6 pb-6">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl">
              <div>
                <h4 className="font-medium text-gray-700">Dark Mode</h4>
                <p className="text-sm text-gray-600">Switch to dark theme</p>
              </div>
              <Switch
                checked={isDarkMode}
                onCheckedChange={onToggleDarkMode}
                className="data-[state=checked]:bg-secondary"
              />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-3xl animate-fade-in-up">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-medium text-gray-700 flex items-center">
              <Bell className="h-5 w-5 mr-2 text-accent" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="px-6 pb-6 space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl">
              <div className="flex items-center space-x-3">
                <Smartphone className="h-4 w-4 text-gray-500" />
                <div>
                  <h4 className="font-medium text-gray-700">Daily Reminder</h4>
                  <p className="text-sm text-gray-600">Check-in notifications</p>
                </div>
              </div>
              <Switch
                checked={notifications.dailyReminder}
                onCheckedChange={() => handleNotificationChange('dailyReminder')}
                className="data-[state=checked]:bg-primary"
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-500" />
                <div>
                  <h4 className="font-medium text-gray-700">Weekly Report</h4>
                  <p className="text-sm text-gray-600">Mood insights summary</p>
                </div>
              </div>
              <Switch
                checked={notifications.weeklyReport}
                onCheckedChange={() => handleNotificationChange('weeklyReport')}
                className="data-[state=checked]:bg-primary"
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl">
              <div className="flex items-center space-x-3">
                <Bell className="h-4 w-4 text-gray-500" />
                <div>
                  <h4 className="font-medium text-gray-700">Encouragements</h4>
                  <p className="text-sm text-gray-600">Motivational messages</p>
                </div>
              </div>
              <Switch
                checked={notifications.encouragements}
                onCheckedChange={() => handleNotificationChange('encouragements')}
                className="data-[state=checked]:bg-primary"
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Security */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-3xl animate-fade-in-up">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-medium text-gray-700 flex items-center">
              <Shield className="h-5 w-5 mr-2 text-gray-500" />
              Privacy & Security
            </CardTitle>
          </CardHeader>
          <CardContent className="px-6 pb-6 space-y-3">
            <Button
              variant="ghost"
              className="w-full justify-start p-3 h-auto bg-gray-50 hover:bg-gray-100 rounded-2xl"
            >
              <div className="text-left">
                <h4 className="font-medium text-gray-700">Export Data</h4>
                <p className="text-sm text-gray-600">Download your check-in history</p>
              </div>
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start p-3 h-auto bg-gray-50 hover:bg-gray-100 rounded-2xl"
            >
              <div className="text-left">
                <h4 className="font-medium text-gray-700">Privacy Policy</h4>
                <p className="text-sm text-gray-600">How we protect your data</p>
              </div>
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start p-3 h-auto bg-gray-50 hover:bg-gray-100 rounded-2xl"
            >
              <div className="text-left">
                <h4 className="font-medium text-gray-700">Terms of Service</h4>
                <p className="text-sm text-gray-600">App usage guidelines</p>
              </div>
            </Button>
          </CardContent>
        </Card>

        {/* Support */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-3xl animate-fade-in-up">
          <CardContent className="p-6 space-y-3">
            <Button
              variant="ghost"
              className="w-full justify-start p-3 h-auto bg-gray-50 hover:bg-gray-100 rounded-2xl"
            >
              <div className="text-left">
                <h4 className="font-medium text-gray-700">Help & Support</h4>
                <p className="text-sm text-gray-600">Get help using the app</p>
              </div>
            </Button>

            <Button
              variant="ghost"
              className="w-full justify-start p-3 h-auto bg-gray-50 hover:bg-gray-100 rounded-2xl"
            >
              <div className="text-left">
                <h4 className="font-medium text-gray-700">Send Feedback</h4>
                <p className="text-sm text-gray-600">Help us improve</p>
              </div>
            </Button>
          </CardContent>
        </Card>

        {/* Sign Out */}
        <Card className="bg-red-50 border-0 card-shadow-soft rounded-3xl animate-fade-in-up">
          <CardContent className="p-6">
            <Button
              onClick={onLogout}
              variant="ghost"
              className="w-full justify-start p-3 h-auto text-red-600 hover:bg-red-100 rounded-2xl"
            >
              <LogOut className="h-5 w-5 mr-3" />
              <div className="text-left">
                <h4 className="font-medium">Sign Out</h4>
                <p className="text-sm text-red-500">Log out of your account</p>
              </div>
            </Button>
          </CardContent>
        </Card>

        {/* App Version */}
        <div className="text-center text-gray-500 text-sm animate-fade-in">
          <p>Serenity Check-In v1.0.0</p>
          <p>Made with 💙 for your wellbeing</p>
        </div>
      </div>
    </div>
  );
}