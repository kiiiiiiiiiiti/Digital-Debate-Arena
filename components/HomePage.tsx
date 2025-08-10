import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Plus, TrendingUp, Calendar, Heart } from 'lucide-react';

export function HomePage({ user, checkIns, onNavigate }) {
  const today = new Date().toISOString().split('T')[0];
  const todayCheckIn = checkIns.find(checkIn => checkIn.date === today);
  
  // Calculate streak (consecutive days with check-ins)
  const calculateStreak = () => {
    if (checkIns.length === 0) return 0;
    
    let streak = 0;
    let currentDate = new Date();
    
    while (streak < checkIns.length) {
      const dateStr = currentDate.toISOString().split('T')[0];
      const hasCheckIn = checkIns.some(checkIn => checkIn.date === dateStr);
      
      if (hasCheckIn) {
        streak++;
        currentDate.setDate(currentDate.getDate() - 1);
      } else if (streak === 0) {
        // If first day doesn't have check-in, move to previous day
        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }
    
    return streak;
  };

  const streak = calculateStreak();
  
  // Get last 7 days of check-ins for trend
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const checkIn = checkIns.find(c => c.date === dateStr);
      days.push({
        date: dateStr,
        day: date.toLocaleDateString('en', { weekday: 'short' }),
        mood: checkIn?.mood || null
      });
    }
    return days;
  };

  const weekData = getLast7Days();
  
  const getMoodEmoji = (mood) => {
    const emojis = ['', '😢', '😔', '😐', '😊', '😄'];
    return emojis[mood] || '⭕';
  };

  const getMoodColor = (mood) => {
    const colors = ['', 'bg-red-100', 'bg-orange-100', 'bg-yellow-100', 'bg-green-100', 'bg-blue-100'];
    return colors[mood] || 'bg-gray-100';
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const getAverageMood = () => {
    if (checkIns.length === 0) return 0;
    const sum = checkIns.reduce((acc, checkIn) => acc + checkIn.mood, 0);
    return (sum / checkIns.length).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-gradient-calm p-4 pt-8">
      <div className="max-w-md mx-auto space-y-6">
        {/* Greeting Header */}
        <div className="text-center animate-fade-in">
          <h1 className="text-2xl font-semibold text-gray-800 mb-1">
            {getGreeting()}, {user.name}! 👋
          </h1>
          <p className="text-gray-600">
            {todayCheckIn ? "You've checked in today" : "Ready to check in?"}
          </p>
        </div>

        {/* Today's Status */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-3xl animate-fade-in-up">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-700 mb-1">Today's Mood</h3>
                {todayCheckIn ? (
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">{getMoodEmoji(todayCheckIn.mood)}</span>
                    <span className="text-gray-600">Checked in</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">💭</span>
                    <span className="text-gray-500">Not yet</span>
                  </div>
                )}
              </div>
              
              <div className="text-right">
                <h3 className="font-medium text-gray-700 mb-1">Streak</h3>
                <div className="flex items-center space-x-1">
                  <span className="text-xl">🔥</span>
                  <span className="text-2xl font-bold text-gray-800">{streak}</span>
                  <span className="text-gray-600 text-sm">days</span>
                </div>
              </div>
            </div>
            
            {!todayCheckIn && (
              <Button
                onClick={() => onNavigate('check-in')}
                className="w-full mt-4 bg-gradient-pastel-blue hover:shadow-md transition-all duration-300 text-gray-700 font-medium rounded-2xl border-0"
              >
                <Plus className="h-4 w-4 mr-2" />
                Check In Now
              </Button>
            )}
          </CardContent>
        </Card>

        {/* 7-Day Mood Trend */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-3xl animate-fade-in-up">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-medium text-gray-700 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-primary" />
              7-Day Mood Trend
            </CardTitle>
          </CardHeader>
          <CardContent className="px-6 pb-6">
            <div className="grid grid-cols-7 gap-2">
              {weekData.map((day, index) => (
                <div key={day.date} className="text-center">
                  <div className="text-xs text-gray-500 mb-2 font-medium">
                    {day.day}
                  </div>
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all duration-300 ${
                      day.mood ? getMoodColor(day.mood) : 'bg-gray-50'
                    }`}
                  >
                    {day.mood ? getMoodEmoji(day.mood) : '○'}
                  </div>
                </div>
              ))}
            </div>
            
            {checkIns.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between text-sm text-gray-600">
                <span>Average: {getMoodEmoji(Math.round(getAverageMood()))} {getAverageMood()}</span>
                <span>{checkIns.length} total check-ins</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Notes */}
        {checkIns.filter(c => c.note && c.note.trim()).length > 0 && (
          <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-3xl animate-fade-in-up">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-medium text-gray-700 flex items-center">
                <Heart className="h-5 w-5 mr-2 text-accent" />
                Recent Reflections
              </CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              <div className="space-y-3">
                {checkIns
                  .filter(checkIn => checkIn.note && checkIn.note.trim())
                  .slice(0, 3)
                  .map((checkIn) => (
                    <div key={checkIn.id} className="p-3 bg-gray-50 rounded-2xl">
                      <div className="flex items-start space-x-3">
                        <span className="text-lg mt-0.5">{getMoodEmoji(checkIn.mood)}</span>
                        <div className="flex-1">
                          <p className="text-gray-700 text-sm leading-relaxed line-clamp-2">
                            {checkIn.note}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(checkIn.date).toLocaleDateString('en', { 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
              
              <Button
                onClick={() => onNavigate('history')}
                variant="ghost"
                className="w-full mt-3 text-gray-600 hover:bg-gray-50 rounded-2xl"
              >
                <Calendar className="h-4 w-4 mr-2" />
                View All History
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Quick Action */}
        {checkIns.length === 0 && (
          <Card className="bg-gradient-pastel-purple border-0 card-shadow-soft rounded-3xl animate-fade-in-up">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-white/50 rounded-full flex items-center justify-center">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="font-medium text-gray-700 mb-2">
                Start Your Journey
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Begin tracking your daily moods and build a healthy habit of self-reflection.
              </p>
              <Button
                onClick={() => onNavigate('check-in')}
                className="bg-white/80 hover:bg-white text-gray-700 font-medium rounded-2xl border-0"
              >
                My First Check-In
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}