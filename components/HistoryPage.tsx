import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Calendar, 
  TrendingUp, 
  BarChart3, 
  Heart, 
  ChevronLeft, 
  ChevronRight,
  Award
} from 'lucide-react';

export function HistoryPage({ user, checkIns, onNavigate }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getMoodEmoji = (mood) => {
    const emojis = ['', '😢', '😔', '😐', '😊', '😄'];
    return emojis[mood] || '';
  };

  const getMoodColor = (mood) => {
    const colors = ['', 'bg-red-100', 'bg-orange-100', 'bg-yellow-100', 'bg-green-100', 'bg-blue-100'];
    return colors[mood] || 'bg-gray-100';
  };

  // Calendar generation
  const generateCalendar = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const calendar = [];
    const currentDate = new Date(startDate);
    
    for (let week = 0; week < 6; week++) {
      const weekDays = [];
      for (let day = 0; day < 7; day++) {
        const dateStr = currentDate.toISOString().split('T')[0];
        const checkIn = checkIns.find(c => c.date === dateStr);
        const isCurrentMonth = currentDate.getMonth() === month;
        const isToday = dateStr === new Date().toISOString().split('T')[0];
        
        weekDays.push({
          date: new Date(currentDate),
          dateStr,
          checkIn,
          isCurrentMonth,
          isToday
        });
        
        currentDate.setDate(currentDate.getDate() + 1);
      }
      calendar.push(weekDays);
    }
    
    return calendar;
  };

  const calendar = generateCalendar();

  // Statistics
  const getStats = () => {
    if (checkIns.length === 0) return null;
    
    const moods = checkIns.map(c => c.mood);
    const average = (moods.reduce((a, b) => a + b, 0) / moods.length).toFixed(1);
    
    const moodCounts = [0, 0, 0, 0, 0, 0];
    moods.forEach(mood => moodCounts[mood]++);
    
    const positive = moodCounts[4] + moodCounts[5];
    const negative = moodCounts[1] + moodCounts[2];
    const neutral = moodCounts[3];
    
    // Calculate longest streak
    const sortedDates = checkIns
      .map(c => c.date)
      .sort()
      .map(date => new Date(date));
    
    let longestStreak = 1;
    let currentStreak = 1;
    
    for (let i = 1; i < sortedDates.length; i++) {
      const prevDate = sortedDates[i - 1];
      const currDate = sortedDates[i];
      const diffDays = (currDate - prevDate) / (1000 * 60 * 60 * 24);
      
      if (diffDays === 1) {
        currentStreak++;
        longestStreak = Math.max(longestStreak, currentStreak);
      } else {
        currentStreak = 1;
      }
    }
    
    return {
      average,
      total: checkIns.length,
      positive,
      negative,
      neutral,
      longestStreak: checkIns.length > 1 ? longestStreak : checkIns.length
    };
  };

  const stats = getStats();

  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(newMonth.getMonth() + direction);
    setCurrentMonth(newMonth);
  };

  return (
    <div className="min-h-screen bg-gradient-calm p-4 pt-8">
      <div className="max-w-md mx-auto space-y-6">
        {/* Header */}
        <div className="text-center animate-fade-in">
          <h1 className="text-2xl font-semibold text-gray-800 mb-1">
            Your History
          </h1>
          <p className="text-gray-600">
            Track your mood patterns over time
          </p>
        </div>

        {/* Statistics Cards */}
        {stats && (
          <div className="grid grid-cols-2 gap-3 animate-fade-in-up">
            <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-2xl">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-gray-800">{stats.average}</div>
                <div className="text-xs text-gray-600 flex items-center justify-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Avg Mood
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-2xl">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-gray-800">{stats.longestStreak}</div>
                <div className="text-xs text-gray-600 flex items-center justify-center mt-1">
                  <Award className="h-3 w-3 mr-1" />
                  Best Streak
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Calendar */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-3xl animate-fade-in-up">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-medium text-gray-700 flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-primary" />
                {currentMonth.toLocaleDateString('en', { month: 'long', year: 'numeric' })}
              </CardTitle>
              <div className="flex space-x-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigateMonth(-1)}
                  className="h-8 w-8 p-0 rounded-full hover:bg-gray-100"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigateMonth(1)}
                  className="h-8 w-8 p-0 rounded-full hover:bg-gray-100"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="px-6 pb-6">
            {/* Day headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
                <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar grid */}
            <div className="space-y-1">
              {calendar.map((week, weekIndex) => (
                <div key={weekIndex} className="grid grid-cols-7 gap-1">
                  {week.map((day, dayIndex) => (
                    <div
                      key={dayIndex}
                      className={`aspect-square rounded-lg flex items-center justify-center text-sm relative transition-all duration-200 ${
                        day.isCurrentMonth ? 'text-gray-700' : 'text-gray-300'
                      } ${
                        day.isToday ? 'ring-2 ring-primary ring-offset-1' : ''
                      } ${
                        day.checkIn ? getMoodColor(day.checkIn.mood) : 'hover:bg-gray-50'
                      }`}
                    >
                      <span className="relative z-10">{day.date.getDate()}</span>
                      {day.checkIn && (
                        <div className="absolute inset-0 flex items-center justify-center text-lg">
                          {getMoodEmoji(day.checkIn.mood)}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Insights */}
        {stats && (
          <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-3xl animate-fade-in-up">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-medium text-gray-700 flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-secondary" />
                Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6 space-y-4">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 bg-green-50 rounded-2xl">
                  <div className="text-lg font-bold text-green-700">{stats.positive}</div>
                  <div className="text-xs text-green-600">Positive Days</div>
                </div>
                <div className="p-3 bg-yellow-50 rounded-2xl">
                  <div className="text-lg font-bold text-yellow-700">{stats.neutral}</div>
                  <div className="text-xs text-yellow-600">Neutral Days</div>
                </div>
                <div className="p-3 bg-red-50 rounded-2xl">
                  <div className="text-lg font-bold text-red-700">{stats.negative}</div>
                  <div className="text-xs text-red-600">Tough Days</div>
                </div>
              </div>
              
              <div className="text-center pt-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary-foreground">
                  {stats.total} total check-ins
                </Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recent Notes */}
        {checkIns.filter(c => c.note && c.note.trim()).length > 0 && (
          <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-3xl animate-fade-in-up">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-medium text-gray-700 flex items-center">
                <Heart className="h-5 w-5 mr-2 text-accent" />
                Recent Notes
              </CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              <div className="space-y-3 max-h-48 overflow-y-auto">
                {checkIns
                  .filter(checkIn => checkIn.note && checkIn.note.trim())
                  .slice(0, 5)
                  .map((checkIn) => (
                    <div key={checkIn.id} className="p-3 bg-gray-50 rounded-2xl">
                      <div className="flex items-start space-x-3">
                        <span className="text-lg mt-0.5">{getMoodEmoji(checkIn.mood)}</span>
                        <div className="flex-1">
                          <p className="text-gray-700 text-sm leading-relaxed">
                            {checkIn.note}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {new Date(checkIn.date).toLocaleDateString('en', { 
                              month: 'short', 
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        )}

        {checkIns.length === 0 && (
          <Card className="bg-gradient-pastel-blue border-0 card-shadow-soft rounded-3xl animate-fade-in-up">
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-white/50 rounded-full flex items-center justify-center">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="font-medium text-gray-700 mb-2">
                No History Yet
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Start checking in daily to see your mood patterns and insights here.
              </p>
              <Button
                onClick={() => onNavigate('check-in')}
                className="bg-white/80 hover:bg-white text-gray-700 font-medium rounded-2xl border-0"
              >
                Start Today
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}