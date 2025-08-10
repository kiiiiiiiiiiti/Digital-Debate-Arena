import React, { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent } from './ui/card';

export function CheckInPage({ user, onSaveCheckIn, onNavigate }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [showEncouragement, setShowEncouragement] = useState(false);

  const moods = [
    { value: 1, emoji: '😢', label: 'Very Sad', color: 'hover:bg-red-100' },
    { value: 2, emoji: '😔', label: 'Sad', color: 'hover:bg-orange-100' },
    { value: 3, emoji: '😐', label: 'Neutral', color: 'hover:bg-yellow-100' },
    { value: 4, emoji: '😊', label: 'Happy', color: 'hover:bg-green-100' },
    { value: 5, emoji: '😄', label: 'Very Happy', color: 'hover:bg-blue-100' }
  ];

  const encouragements = [
    "Every feeling is valid and important. Thank you for checking in with yourself today! 💙",
    "You're taking such good care of your mental health. That's something to be proud of! 🌟",
    "Progress isn't always linear, but you're moving forward. Keep going! 🌱",
    "Your feelings matter, and so do you. Thank you for this moment of self-reflection. ✨",
    "Taking time to understand your emotions is a beautiful act of self-care. Well done! 🦋"
  ];

  const handleMoodSelect = (moodValue) => {
    setSelectedMood(moodValue);
  };

  const handleSaveCheckIn = () => {
    if (selectedMood) {
      onSaveCheckIn({
        mood: selectedMood,
        note: note.trim()
      });
      
      setShowEncouragement(true);
      setTimeout(() => {
        setShowEncouragement(false);
        onNavigate('home');
      }, 3000);
    }
  };

  if (showEncouragement) {
    return (
      <div className="min-h-screen bg-gradient-calm flex items-center justify-center p-6">
        <Card className="bg-white/90 backdrop-blur-sm border-0 card-shadow-medium rounded-3xl max-w-sm w-full animate-bounce-in">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-pastel-blue rounded-full flex items-center justify-center">
              <div className="text-3xl">🌟</div>
            </div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Check-in Saved!
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {encouragements[Math.floor(Math.random() * encouragements.length)]}
            </p>
            <div className="mt-6 flex justify-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse-gentle"></div>
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse-gentle" style={{ animationDelay: '0.3s' }}></div>
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse-gentle" style={{ animationDelay: '0.6s' }}></div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-calm p-4 pt-8">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-2xl font-semibold text-gray-800 mb-2">
            How are you feeling today?
          </h1>
          <p className="text-gray-600">
            Take a moment to check in with yourself
          </p>
        </div>

        {/* Mood Selection */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-3xl mb-6 animate-fade-in-up">
          <CardContent className="p-6">
            <h3 className="font-medium text-gray-700 mb-4 text-center">
              Select your mood
            </h3>
            <div className="grid grid-cols-5 gap-2">
              {moods.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => handleMoodSelect(mood.value)}
                  className={`mood-icon aspect-square rounded-2xl flex flex-col items-center justify-center p-3 transition-all duration-300 ${
                    selectedMood === mood.value
                      ? 'selected bg-gradient-pastel-blue scale-105'
                      : 'bg-gray-50 hover:bg-gray-100'
                  } ${mood.color}`}
                >
                  <div className="text-2xl mb-1">{mood.emoji}</div>
                  <span className="text-xs text-gray-600 font-medium text-center leading-tight">
                    {mood.label}
                  </span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Reflection Note */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 card-shadow-soft rounded-3xl mb-6 animate-fade-in-up">
          <CardContent className="p-6">
            <h3 className="font-medium text-gray-700 mb-4">
              Write about your day... (optional)
            </h3>
            <Textarea
              placeholder="What made you feel this way? Any thoughts you'd like to remember?"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="min-h-[120px] bg-gray-50 border-0 rounded-2xl resize-none focus:ring-2 focus:ring-primary/30 text-gray-700 placeholder-gray-400"
            />
          </CardContent>
        </Card>

        {/* Save Button */}
        <Button
          onClick={handleSaveCheckIn}
          disabled={!selectedMood}
          className="w-full bg-gradient-pastel-pink hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-gray-700 font-medium py-4 text-lg rounded-2xl border-0 disabled:opacity-50 disabled:transform-none disabled:hover:shadow-none animate-fade-in-up"
          size="lg"
        >
          Save My Check-In
        </Button>

        {!selectedMood && (
          <p className="text-center text-gray-500 text-sm mt-3 animate-fade-in">
            Please select a mood to continue
          </p>
        )}
      </div>
    </div>
  );
}