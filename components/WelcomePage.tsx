import React from 'react';
import { Button } from './ui/button';

export function WelcomePage({ onNavigate }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-calm p-6">
      <div className="text-center animate-fade-in-up max-w-sm w-full">
        {/* Logo */}
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto mb-6 bg-white rounded-full shadow-lg flex items-center justify-center animate-bounce-in">
            <div className="text-4xl">😊</div>
          </div>
          <h1 className="text-3xl font-semibold text-gray-800 mb-2">
            Welcome to
          </h1>
          <h2 className="text-2xl font-bold text-gray-700 mb-4">
            Serenity Check-In
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Your daily companion for mindful mood tracking and reflection
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Button
            onClick={() => onNavigate('auth', { mode: 'signup' })}
            className="w-full bg-gradient-pastel-blue hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-gray-700 font-medium py-3 text-lg rounded-2xl border-0"
            size="lg"
          >
            Get Started
          </Button>
          
          <Button
            onClick={() => onNavigate('auth', { mode: 'login' })}
            variant="outline"
            className="w-full bg-white/80 hover:bg-white hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 text-gray-700 font-medium py-3 text-lg rounded-2xl border-2 border-white/50"
            size="lg"
          >
            Log In
          </Button>
        </div>

        {/* Decorative Elements */}
        <div className="mt-12 flex justify-center space-x-4 opacity-60">
          <div className="w-3 h-3 bg-primary rounded-full animate-pulse-gentle"></div>
          <div className="w-3 h-3 bg-secondary rounded-full animate-pulse-gentle" style={{ animationDelay: '0.5s' }}></div>
          <div className="w-3 h-3 bg-accent rounded-full animate-pulse-gentle" style={{ animationDelay: '1s' }}></div>
        </div>
      </div>
    </div>
  );
}