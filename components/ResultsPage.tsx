import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Award, 
  TrendingUp, 
  Clock, 
  Users, 
  MessageSquare,
  Share2,
  Download,
  Star,
  ThumbsUp,
  ThumbsDown,
  BarChart3,
  Target,
  Zap
} from 'lucide-react';

interface ResultsPageProps {
  user: any;
  debate: any;
  onNavigate: (page: string, data?: any) => void;
  onChallengeWinner: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({
  user,
  debate,
  onNavigate,
  onChallengeWinner
}) => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [selectedTab, setSelectedTab] = useState('overview');

  useEffect(() => {
    if (debate?.winner) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [debate]);

  const getWinner = () => {
    if (!debate?.winner) return null;
    return debate.winner === 'pro' ? debate.participants.pro : debate.participants.con;
  };

  const getLoser = () => {
    if (!debate?.winner) return null;
    return debate.winner === 'pro' ? debate.participants.con : debate.participants.pro;
  };

  const getWinnerScore = () => {
    if (!debate?.winner) return 0;
    return debate.winner === 'pro' ? debate.finalScores?.pro || 0 : debate.finalScores?.con || 0;
  };

  const getLoserScore = () => {
    if (!debate?.winner) return 0;
    return debate.winner === 'pro' ? debate.finalScores?.con || 0 : debate.finalScores?.pro || 0;
  };

  const calculateDebateDuration = () => {
    if (!debate?.startTime || !debate?.endTime) return 'Unknown';
    const start = new Date(debate.startTime);
    const end = new Date(debate.endTime);
    const duration = Math.floor((end.getTime() - start.getTime()) / 1000 / 60);
    return `${duration} minutes`;
  };

  const getAverageArgumentScore = () => {
    if (!debate?.arguments || debate.arguments.length === 0) return 0;
    const totalScore = debate.arguments.reduce((sum: number, arg: any) => sum + (arg.aiScore || 0), 0);
    return Math.round(totalScore / debate.arguments.length);
  };

  const getBestArgument = () => {
    if (!debate?.arguments || debate.arguments.length === 0) return null;
    return debate.arguments.reduce((best: any, current: any) => 
      (current.aiScore || 0) > (best.aiScore || 0) ? current : best
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-yellow-400 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: -10,
                rotate: 0
              }}
              animate={{
                y: window.innerHeight + 10,
                rotate: 360,
                opacity: [1, 1, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                ease: "easeOut"
              }}
            />
          ))}
        </div>
      )}

      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <button
                onClick={() => onNavigate('lobby')}
                className="text-gray-300 hover:text-white mb-4 transition-colors"
              >
                ← Back to Lobby
              </button>
              <h1 className="text-3xl font-bold mb-2">Debate Results</h1>
              <p className="text-gray-300">{debate?.topic}</p>
            </div>
            <div className="flex space-x-3">
              <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
                <Share2 size={16} />
                <span>Share</span>
              </button>
              <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
                <Download size={16} />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Winner Announcement */}
        {debate?.winner && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-2xl p-8 mb-8 text-center"
          >
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-yellow-500 rounded-full flex items-center justify-center">
                <Trophy size={40} className="text-white" />
              </div>
            </div>
            <h2 className="text-4xl font-bold mb-4">🏆 Winner!</h2>
            <div className="flex items-center justify-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-2xl">
                {getWinner()?.avatar || '👑'}
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-bold">{getWinner()?.name || 'Winner'}</h3>
                <p className="text-gray-300">
                  {debate.winner === 'pro' ? 'Pro Position' : 'Con Position'}
                </p>
              </div>
            </div>
            <div className="text-3xl font-bold text-yellow-400 mb-4">
              {getWinnerScore().toFixed(1)} - {getLoserScore().toFixed(1)}
            </div>
            <button
              onClick={onChallengeWinner}
              className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Challenge Winner
            </button>
          </motion.div>
        )}

        {/* Tabs */}
        <div className="flex space-x-1 bg-white/10 rounded-lg p-1 mb-8">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'arguments', label: 'Arguments', icon: MessageSquare },
            { id: 'analytics', label: 'Analytics', icon: TrendingUp },
            { id: 'participants', label: 'Participants', icon: Users }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                selectedTab === tab.id
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <tab.icon size={16} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {selectedTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 rounded-xl p-6 border border-white/10"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Duration</p>
                    <p className="text-xl font-bold">{calculateDebateDuration()}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white/5 rounded-xl p-6 border border-white/10"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Arguments</p>
                    <p className="text-xl font-bold">{debate?.arguments?.length || 0}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white/5 rounded-xl p-6 border border-white/10"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
                    <Star size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Avg Score</p>
                    <p className="text-xl font-bold">{getAverageArgumentScore()}</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white/5 rounded-xl p-6 border border-white/10"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                    <Users size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Spectators</p>
                    <p className="text-xl font-bold">{debate?.spectators || 0}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {selectedTab === 'arguments' && (
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-6">All Arguments</h3>
              <div className="space-y-4">
                {debate?.arguments?.map((arg: any, index: number) => (
                  <motion.div
                    key={arg.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-lg border ${
                      arg.side === 'pro' ? 'border-green-400/30 bg-green-400/5' : 'border-red-400/30 bg-red-400/5'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                          arg.side === 'pro' ? 'bg-green-500' : 'bg-red-500'
                        }`}>
                          {arg.speaker?.name?.charAt(0) || 'U'}
                        </div>
                        <div>
                          <p className="font-medium">{arg.speaker?.name || 'Unknown'}</p>
                          <p className="text-sm text-gray-400">
                            Round {arg.round} • {arg.timestamp?.toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`text-sm px-2 py-1 rounded ${
                          arg.side === 'pro' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'
                        }`}>
                          {arg.side.toUpperCase()}
                        </span>
                        <div className="flex items-center space-x-1">
                          <Star size={14} className="text-yellow-400" />
                          <span className="font-semibold">{arg.aiScore}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-200">{arg.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {selectedTab === 'analytics' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold mb-6">Score Progression</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-green-400">Pro Position</span>
                    <span className="font-bold">{getWinnerScore().toFixed(1)}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${(getWinnerScore() / (getWinnerScore() + getLoserScore())) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-red-400">Con Position</span>
                    <span className="font-bold">{getLoserScore().toFixed(1)}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-red-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${(getLoserScore() / (getWinnerScore() + getLoserScore())) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold mb-6">Best Performance</h3>
                {getBestArgument() && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                        <Award size={24} />
                      </div>
                      <div>
                        <p className="font-semibold">Best Argument</p>
                        <p className="text-sm text-gray-400">
                          by {getBestArgument()?.speaker?.name || 'Unknown'}
                        </p>
                      </div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <p className="text-gray-200 mb-3">{getBestArgument()?.text}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">
                          Score: <span className="font-semibold text-yellow-400">{getBestArgument()?.aiScore}</span>
                        </span>
                        <span className="text-sm text-gray-400">
                          Round {getBestArgument()?.round}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {selectedTab === 'participants' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold mb-6">Pro Position</h3>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-2xl">
                    {debate?.participants.pro?.avatar || '👨‍💼'}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold">{debate?.participants.pro?.name || 'Pro Speaker'}</h4>
                    <p className="text-gray-400">Pro Position</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Final Score:</span>
                    <span className="font-bold text-green-400">{getWinnerScore().toFixed(1)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Arguments:</span>
                    <span>{debate?.arguments?.filter((a: any) => a.side === 'pro').length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Score:</span>
                    <span>{Math.round(debate?.arguments?.filter((a: any) => a.side === 'pro').reduce((sum: number, a: any) => sum + (a.aiScore || 0), 0) / (debate?.arguments?.filter((a: any) => a.side === 'pro').length || 1))}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold mb-6">Con Position</h3>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-2xl">
                    {debate?.participants.con?.avatar || '👩‍💼'}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold">{debate?.participants.con?.name || 'Con Speaker'}</h4>
                    <p className="text-gray-400">Con Position</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Final Score:</span>
                    <span className="font-bold text-red-400">{getLoserScore().toFixed(1)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Arguments:</span>
                    <span>{debate?.arguments?.filter((a: any) => a.side === 'con').length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Score:</span>
                    <span>{Math.round(debate?.arguments?.filter((a: any) => a.side === 'con').reduce((sum: number, a: any) => sum + (a.aiScore || 0), 0) / (debate?.arguments?.filter((a: any) => a.side === 'con').length || 1))}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-12">
          <button
            onClick={() => onNavigate('lobby')}
            className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Back to Lobby
          </button>
          <button
            onClick={() => onNavigate('create-debate')}
            className="bg-green-500 hover:bg-green-600 px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Start New Debate
          </button>
        </div>
      </div>
    </div>
  );
};
