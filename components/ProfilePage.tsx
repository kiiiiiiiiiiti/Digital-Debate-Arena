import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Trophy, 
  Award, 
  TrendingUp, 
  Calendar, 
  Clock,
  MessageSquare,
  ThumbsUp,
  Target,
  Zap,
  Edit,
  Settings,
  Share2,
  Download,
  BarChart3,
  Star,
  Crown,
  Medal
} from 'lucide-react';

interface ProfilePageProps {
  user: any;
  debates: any[];
  onNavigate: (page: string, data?: any) => void;
  onChallenge: (opponent: any) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  user,
  debates,
  onNavigate,
  onChallenge
}) => {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [userStats, setUserStats] = useState(null);
  const [recentDebates, setRecentDebates] = useState([]);
  const [achievements, setAchievements] = useState([]);

  // Mock data for demonstration
  useEffect(() => {
    const mockUserStats = {
      rank: 12,
      points: 1856,
      wins: 28,
      losses: 25,
      winRate: 52.8,
      totalDebates: 53,
      averageScore: 79.2,
      streak: 0,
      totalArguments: 127,
      averageArgumentScore: 82.1,
      favoriteCategory: "Technology",
      joinDate: new Date('2023-01-15'),
      lastActive: new Date(),
      achievements: ["First Win", "10 Debates", "Perfect Score"],
      level: 8,
      experience: 2847,
      nextLevel: 3000
    };

    const mockRecentDebates = [
      {
        id: 1,
        topic: "Artificial Intelligence will replace human jobs more than it creates them",
        category: "Technology",
        result: "win",
        score: 92.3,
        opponent: "Alex Chen",
        date: new Date(Date.now() - 86400000),
        duration: "18 minutes"
      },
      {
        id: 2,
        topic: "Climate change mitigation should prioritize renewable energy over nuclear power",
        category: "Environment",
        result: "loss",
        score: 76.8,
        opponent: "Sarah Williams",
        date: new Date(Date.now() - 172800000),
        duration: "22 minutes"
      },
      {
        id: 3,
        topic: "Social media does more harm than good to society",
        category: "Society",
        result: "win",
        score: 88.5,
        opponent: "Mike Johnson",
        date: new Date(Date.now() - 259200000),
        duration: "15 minutes"
      }
    ];

    const mockAchievements = [
      {
        id: 1,
        name: "First Win",
        description: "Win your first debate",
        icon: "🏆",
        unlocked: true,
        unlockedAt: new Date('2023-02-01'),
        rarity: "common"
      },
      {
        id: 2,
        name: "10 Debates",
        description: "Participate in 10 debates",
        icon: "🎯",
        unlocked: true,
        unlockedAt: new Date('2023-03-15'),
        rarity: "common"
      },
      {
        id: 3,
        name: "Perfect Score",
        description: "Get a 100% AI score on an argument",
        icon: "⭐",
        unlocked: true,
        unlockedAt: new Date('2023-04-20'),
        rarity: "rare"
      },
      {
        id: 4,
        name: "Master Debater",
        description: "Win 50 debates",
        icon: "👑",
        unlocked: false,
        progress: 28,
        target: 50,
        rarity: "epic"
      },
      {
        id: 5,
        name: "Streak Master",
        description: "Win 10 debates in a row",
        icon: "⚡",
        unlocked: false,
        progress: 0,
        target: 10,
        rarity: "legendary"
      }
    ];

    setUserStats(mockUserStats);
    setRecentDebates(mockRecentDebates);
    setAchievements(mockAchievements);
  }, []);

  const getAchievementRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
      case 'rare':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'epic':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'legendary':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / 86400000);
    const months = Math.floor(days / 30);
    const years = Math.floor(months / 12);

    if (years > 0) return `${years} year${years > 1 ? 's' : ''} ago`;
    if (months > 0) return `${months} month${months > 1 ? 's' : ''} ago`;
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    return 'Today';
  };

  const calculateLevelProgress = () => {
    if (!userStats) return 0;
    const progress = ((userStats.experience - (userStats.level - 1) * 400) / 400) * 100;
    return Math.min(100, Math.max(0, progress));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white">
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
              <h1 className="text-3xl font-bold mb-2">Profile</h1>
              <p className="text-gray-300">Your debate journey and achievements</p>
            </div>
            <div className="flex space-x-3">
              <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
                <Edit size={16} />
                <span>Edit</span>
              </button>
              <button className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
                <Share2 size={16} />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-2xl p-8 mb-8"
        >
          <div className="flex items-center space-x-6 mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-4xl">
              {user?.avatar || '👤'}
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-2">{user?.name || 'User'}</h2>
              <p className="text-gray-300 mb-2">Level {userStats?.level} • {userStats?.favoriteCategory} Expert</p>
              <p className="text-sm text-gray-400">Member since {formatDate(userStats?.joinDate)}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-400">#{userStats?.rank}</div>
              <div className="text-sm text-gray-300">Global Rank</div>
            </div>
          </div>

          {/* Level Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Level {userStats?.level}</span>
              <span>{userStats?.experience}/{userStats?.nextLevel} XP</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000"
                style={{ width: `${calculateLevelProgress()}%` }}
              ></div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{userStats?.wins}</div>
              <div className="text-sm text-gray-300">Wins</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">{userStats?.losses}</div>
              <div className="text-sm text-gray-300">Losses</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">{userStats?.winRate}%</div>
              <div className="text-sm text-gray-300">Win Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">{userStats?.points}</div>
              <div className="text-sm text-gray-300">Points</div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-white/10 rounded-lg p-1 mb-8">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'debates', label: 'Debates', icon: MessageSquare },
            { id: 'achievements', label: 'Achievements', icon: Trophy },
            { id: 'analytics', label: 'Analytics', icon: TrendingUp }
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Detailed Stats */}
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold mb-6">Statistics</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Total Debates</span>
                    <span className="font-semibold">{userStats?.totalDebates}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Average Score</span>
                    <span className="font-semibold text-yellow-400">{userStats?.averageScore}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Total Arguments</span>
                    <span className="font-semibold">{userStats?.totalArguments}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Avg Argument Score</span>
                    <span className="font-semibold text-green-400">{userStats?.averageArgumentScore}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Current Streak</span>
                    <span className="font-semibold text-orange-400">{userStats?.streak}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Favorite Category</span>
                    <span className="font-semibold text-blue-400">{userStats?.favoriteCategory}</span>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  {recentDebates.slice(0, 3).map((debate) => (
                    <div key={debate.id} className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
                      <div className={`w-3 h-3 rounded-full ${
                        debate.result === 'win' ? 'bg-green-500' : 'bg-red-500'
                      }`}></div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{debate.topic}</p>
                        <p className="text-xs text-gray-400">
                          vs {debate.opponent} • {formatTimeAgo(debate.date)}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold">{debate.score}</div>
                        <div className="text-xs text-gray-400">{debate.duration}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'debates' && (
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <h3 className="text-xl font-semibold mb-6">Debate History</h3>
              <div className="space-y-4">
                {recentDebates.map((debate) => (
                  <motion.div
                    key={debate.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`p-4 rounded-lg border ${
                      debate.result === 'win' ? 'border-green-400/30 bg-green-400/5' : 'border-red-400/30 bg-red-400/5'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{debate.topic}</h4>
                        <p className="text-sm text-gray-400 mb-2">
                          {debate.category} • vs {debate.opponent} • {formatDate(debate.date)}
                        </p>
                        <div className="flex items-center space-x-4 text-sm">
                          <span className="flex items-center space-x-1">
                            <Clock size={14} />
                            <span>{debate.duration}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Star size={14} />
                            <span>{debate.score}</span>
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${
                          debate.result === 'win' ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {debate.result.toUpperCase()}
                        </div>
                        <button
                          onClick={() => onChallenge({ name: debate.opponent })}
                          className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          Challenge Again
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {selectedTab === 'achievements' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {achievements.map((achievement) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-6 rounded-xl border transition-all ${
                      achievement.unlocked 
                        ? getAchievementRarityColor(achievement.rarity)
                        : 'bg-white/5 border-white/10 opacity-50'
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-4xl mb-3">{achievement.icon}</div>
                      <h3 className="text-lg font-semibold mb-2">{achievement.name}</h3>
                      <p className="text-sm text-gray-300 mb-4">{achievement.description}</p>
                      
                      {achievement.unlocked ? (
                        <div className="text-xs text-gray-400">
                          Unlocked {formatDate(achievement.unlockedAt)}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Progress</span>
                            <span>{achievement.progress}/{achievement.target}</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
                              style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {selectedTab === 'analytics' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold mb-6">Performance Over Time</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Best Score</span>
                    <span className="font-semibold text-yellow-400">98.5</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Longest Streak</span>
                    <span className="font-semibold text-orange-400">7 wins</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Most Active Month</span>
                    <span className="font-semibold text-blue-400">March 2024</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Favorite Opponent</span>
                    <span className="font-semibold text-purple-400">Alex Chen</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold mb-6">Category Performance</h3>
                <div className="space-y-4">
                  {[
                    { category: "Technology", wins: 12, losses: 8, winRate: 60 },
                    { category: "Politics", wins: 8, losses: 10, winRate: 44.4 },
                    { category: "Science", wins: 6, losses: 5, winRate: 54.5 },
                    { category: "Education", wins: 2, losses: 2, winRate: 50 }
                  ].map((cat) => (
                    <div key={cat.category} className="flex items-center justify-between">
                      <span>{cat.category}</span>
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-400">{cat.wins}W/{cat.losses}L</span>
                        <span className="font-semibold">{cat.winRate}%</span>
                      </div>
                    </div>
                  ))}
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
          <button
            onClick={() => onNavigate('leaderboard')}
            className="bg-purple-500 hover:bg-purple-600 px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            View Leaderboard
          </button>
        </div>
      </div>
    </div>
  );
};
