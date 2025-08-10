import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Clock, 
  Users, 
  Settings, 
  Globe, 
  Lock,
  MessageSquare,
  Target,
  Zap,
  Calendar,
  Tag,
  ArrowLeft,
  Save,
  Eye,
  EyeOff
} from 'lucide-react';

interface CreateDebatePageProps {
  user: any;
  onNavigate: (page: string, data?: any) => void;
  onCreateDebate: (debateData: any) => void;
}

export const CreateDebatePage: React.FC<CreateDebatePageProps> = ({
  user,
  onNavigate,
  onCreateDebate
}) => {
  const [formData, setFormData] = useState({
    topic: '',
    description: '',
    category: 'Technology',
    difficulty: 'Intermediate',
    format: 'Timed',
    maxDuration: 20,
    roundTime: 3,
    totalRounds: 4,
    isPublic: true,
    maxSpectators: 100,
    allowAudienceReactions: true,
    allowChat: true,
    aiScoring: true,
    scheduledTime: '',
    tags: []
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [newTag, setNewTag] = useState('');

  const categories = [
    'Technology', 'Politics', 'Science', 'Education', 'Business', 
    'Environment', 'Society', 'Health', 'Entertainment', 'Sports'
  ];

  const difficulties = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

  const formats = ['Timed', 'Untimed', 'Structured', 'Free-form'];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSubmit = () => {
    if (!formData.topic.trim()) {
      alert('Please enter a debate topic');
      return;
    }

    const debateData = {
      ...formData,
      creator: user,
      status: 'upcoming',
      createdAt: new Date(),
      scheduledAt: formData.scheduledTime ? new Date(formData.scheduledTime) : new Date(Date.now() + 300000)
    };

    onCreateDebate(debateData);
  };

  const nextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const getStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <label className="block text-sm font-medium mb-2">Debate Topic *</label>
              <input
                type="text"
                value={formData.topic}
                onChange={(e) => handleInputChange('topic', e.target.value)}
                placeholder="e.g., Artificial Intelligence will replace human jobs more than it creates them"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Provide additional context or background information for the debate..."
                rows={4}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Difficulty</label>
                <select
                  value={formData.difficulty}
                  onChange={(e) => handleInputChange('difficulty', e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400"
                >
                  {difficulties.map(difficulty => (
                    <option key={difficulty} value={difficulty}>{difficulty}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Tags</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm flex items-center space-x-2"
                  >
                    <span>{tag}</span>
                    <button
                      onClick={() => removeTag(tag)}
                      className="hover:text-red-400 transition-colors"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTag()}
                  placeholder="Add a tag..."
                  className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
                />
                <button
                  onClick={addTag}
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors"
                >
                  Add
                </button>
              </div>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Format</label>
                <select
                  value={formData.format}
                  onChange={(e) => handleInputChange('format', e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400"
                >
                  {formats.map(format => (
                    <option key={format} value={format}>{format}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Total Duration (minutes)</label>
                <input
                  type="number"
                  value={formData.maxDuration}
                  onChange={(e) => handleInputChange('maxDuration', parseInt(e.target.value))}
                  min="5"
                  max="120"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Round Time (minutes)</label>
                <input
                  type="number"
                  value={formData.roundTime}
                  onChange={(e) => handleInputChange('roundTime', parseInt(e.target.value))}
                  min="1"
                  max="10"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Total Rounds</label>
                <input
                  type="number"
                  value={formData.totalRounds}
                  onChange={(e) => handleInputChange('totalRounds', parseInt(e.target.value))}
                  min="2"
                  max="10"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Scheduled Time (optional)</label>
              <input
                type="datetime-local"
                value={formData.scheduledTime}
                onChange={(e) => handleInputChange('scheduledTime', e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400"
              />
              <p className="text-sm text-gray-400 mt-1">Leave empty to start immediately</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Max Spectators</label>
              <input
                type="number"
                value={formData.maxSpectators}
                onChange={(e) => handleInputChange('maxSpectators', parseInt(e.target.value))}
                min="0"
                max="1000"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400"
              />
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold mb-4">Privacy Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {formData.isPublic ? <Globe size={20} /> : <Lock size={20} />}
                    <div>
                      <p className="font-medium">Public Debate</p>
                      <p className="text-sm text-gray-400">
                        {formData.isPublic ? 'Anyone can join as spectator' : 'Only invited users can join'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleInputChange('isPublic', !formData.isPublic)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      formData.isPublic 
                        ? 'bg-green-500 hover:bg-green-600' 
                        : 'bg-gray-500 hover:bg-gray-600'
                    }`}
                  >
                    {formData.isPublic ? 'Public' : 'Private'}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold mb-4">Features</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <MessageSquare size={20} />
                    <div>
                      <p className="font-medium">Live Chat</p>
                      <p className="text-sm text-gray-400">Allow spectators to chat during debate</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleInputChange('allowChat', !formData.allowChat)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      formData.allowChat 
                        ? 'bg-green-500 hover:bg-green-600' 
                        : 'bg-gray-500 hover:bg-gray-600'
                    }`}
                  >
                    {formData.allowChat ? 'Enabled' : 'Disabled'}
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Target size={20} />
                    <div>
                      <p className="font-medium">Audience Reactions</p>
                      <p className="text-sm text-gray-400">Allow spectators to react to arguments</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleInputChange('allowAudienceReactions', !formData.allowAudienceReactions)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      formData.allowAudienceReactions 
                        ? 'bg-green-500 hover:bg-green-600' 
                        : 'bg-gray-500 hover:bg-gray-600'
                    }`}
                  >
                    {formData.allowAudienceReactions ? 'Enabled' : 'Disabled'}
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Zap size={20} />
                    <div>
                      <p className="font-medium">AI Scoring</p>
                      <p className="text-sm text-gray-400">Use AI to score arguments automatically</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleInputChange('aiScoring', !formData.aiScoring)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      formData.aiScoring 
                        ? 'bg-green-500 hover:bg-green-600' 
                        : 'bg-gray-500 hover:bg-gray-600'
                    }`}
                  >
                    {formData.aiScoring ? 'Enabled' : 'Disabled'}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold mb-4">Debate Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Topic:</span>
                  <span className="font-medium">{formData.topic}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Category:</span>
                  <span className="font-medium">{formData.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Difficulty:</span>
                  <span className="font-medium">{formData.difficulty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Format:</span>
                  <span className="font-medium">{formData.format}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Duration:</span>
                  <span className="font-medium">{formData.maxDuration} minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Rounds:</span>
                  <span className="font-medium">{formData.totalRounds} × {formData.roundTime}min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Privacy:</span>
                  <span className="font-medium">{formData.isPublic ? 'Public' : 'Private'}</span>
                </div>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-blue-900 to-purple-900 text-white">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <button
                onClick={() => onNavigate('lobby')}
                className="text-gray-300 hover:text-white mb-4 transition-colors flex items-center space-x-2"
              >
                <ArrowLeft size={16} />
                <span>Back to Lobby</span>
              </button>
              <h1 className="text-3xl font-bold mb-2">Create New Debate</h1>
              <p className="text-gray-300">Set up your debate with custom settings</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              >
                <Settings size={16} />
                <span>Advanced</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step <= currentStep 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white/10 text-gray-400'
              }`}>
                {step}
              </div>
              {step < 3 && (
                <div className={`w-16 h-1 mx-2 ${
                  step < currentStep ? 'bg-blue-500' : 'bg-white/10'
                }`}></div>
              )}
            </div>
          ))}
        </div>

        {/* Step Labels */}
        <div className="flex justify-center mb-8">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div className={`${currentStep >= 1 ? 'text-blue-400' : 'text-gray-400'}`}>
              <h3 className="font-semibold">Basic Info</h3>
              <p className="text-sm">Topic & Category</p>
            </div>
            <div className={`${currentStep >= 2 ? 'text-blue-400' : 'text-gray-400'}`}>
              <h3 className="font-semibold">Format & Timing</h3>
              <p className="text-sm">Rules & Duration</p>
            </div>
            <div className={`${currentStep >= 3 ? 'text-blue-400' : 'text-gray-400'}`}>
              <h3 className="font-semibold">Settings</h3>
              <p className="text-sm">Privacy & Features</p>
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white/5 rounded-xl p-8 border border-white/10 mb-8">
          {getStepContent()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              currentStep === 1
                ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            Previous
          </button>

          <div className="flex space-x-4">
            <button
              onClick={() => onNavigate('lobby')}
              className="px-6 py-3 bg-gray-500 hover:bg-gray-600 rounded-lg font-semibold transition-colors"
            >
              Cancel
            </button>

            {currentStep < 3 ? (
              <button
                onClick={nextStep}
                className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition-colors"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-6 py-3 bg-green-500 hover:bg-green-600 rounded-lg font-semibold transition-colors flex items-center space-x-2"
              >
                <Plus size={16} />
                <span>Create Debate</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
