import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Medal, 
  Crown, 
  TrendingUp, 
  Users, 
  Star,
  Award,
  Target,
  Zap,
  Filter,
  Search,
  Calendar,
  Clock,
  MessageSquare,
  ThumbsUp
} from 'lucide-react';

interface LeaderboardPageProps {
  user: any;
  onNavigate: (page: string, data?: any) => void;
}

export const LeaderboardPage: React.FC<LeaderboardPageProps> = ({
  user,
  onNavigate
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState('all-time');
  const [selectedCategory, setSelectedCategory] = useState('overall');
  const [searchQuery, setSearchQuery] = useState('');
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [userStats, setUserStats] = useState(null);

  // Mock data for demonstration
  useEffect(() => {
    const mockLeaderboard = [
      {
        id: 1,
        rank: 1,
        name: "Alex Chen",
        avatar: "👨‍💼",
        points: 2847,
        wins: 45,
        losses: 12,
        winRate: 78.9,
        totalDebates: 57,
        averageScore: 92.3,
        streak: 8,
        achievements: ["Master Debater", "Perfect Score", "Streak Master"],
        category: "Technology",
        lastActive: new Date(Date.now() - 3600000)
      },
      {
        id: 2,
        rank: 2,
        name: "Sarah Williams",
        avatar: "👩‍💼",
        points: 2654,
        wins: 42,
        losses: 15,
        winRate: 73.7,
        totalDebates: 57,
        averageScore: 89.7,
        streak: 5,
        achievements: ["Master Debater", "Perfect Score"],
        category: "Politics",
        lastActive: new Date(Date.now() - 7200000)
      },
      {
        id: 3,
        rank: 3,
        name: "Mike Johnson",
        avatar: "🧑‍🔬",
        points: 2489,
        wins: 38,
        losses: 18,
        winRate: 67.9,
        totalDebates: 56,
        averageScore: 87.2,
        streak: 3,
        achievements: ["Master Debater"],
        category: "Science",
        lastActive: new Date(Date.now() - 10800000)
      },
      {
        id: 4,
        rank: 4,
        name: "Emma Davis",
        avatar: "👩‍🎓",
        points: 2312,
        wins: 35,
        losses: 20,
        winRate: 63.6,
        totalDebates: 55,
        averageScore: 85.1,
        streak: 2,
        achievements: ["Perfect Score"],
        category: "Education",
        lastActive: new Date(Date.now() - 14400000)
      },
      {
        id: 5,
        rank: 5,
        name: "David Kim",
        avatar: "👨‍🎓",
        points: 2187,
        wins: 32,
        losses: 22,
        winRate: 59.3,
        totalDebates: 54,
        averageScore: 83.4,
        streak: 1,
        achievements: [],
        category: "Business",
        lastActive: new Date(Date.now() - 18000000)
      }
    ];

    const mockUserStats = {
      rank: 12,
      points: 1856,
      wins: 28,
      losses: 25,
      winRate: 52.8,
      totalDebates: 53,
      averageScore: 79.2,
      streak: 0,
      achievements: ["First Win", "10 Debates"],
      category: "Technology",
      lastActive: new Date()
    };

    setLeaderboardData(mockLeaderboard);
    setUserStats(mockUserStats);
  }, []);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="text-yellow-400" size={20} />;
      case 2:
        return <Medal className="text-gray-300" size={20} />;
      case 3:
        return <Medal className="text-amber-600" size={20} />;
      default:
        return <span className="text-gray-400 font-bold">{rank}</span>;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500/30';
      case 2:
        return 'bg-gradient-to-r from-gray-400/20 to-gray-500/20 border-gray-400/30';
      case 3:
        return 'bg-gradient-to-r from-amber-600/20 to-amber-700/20 border-amber-600/30';
      default:
        return 'bg-white/5 border-white/10';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const filteredLeaderboard = leaderboardData.filter(entry => {
    const matchesSearch = entry.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'overall' || entry.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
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
              <h1 className="text-3xl font-bold mb-2">Leaderboard</h1>
              <p className="text-gray-300">Top debaters and their achievements</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-white/10 px-4 py-2 rounded-lg">
                <span className="text-sm text-gray-300">Your Rank:</span>
                <span className="ml-2 font-bold text-lg">#{userStats?.rank}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters and Search */}
        <div className="bg-white/5 rounded-xl p-6 border border-white/10 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search debaters..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
              />
            </div>
            
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400"
            >
              <option value="all-time">All Time</option>
              <option value="this-month">This Month</option>
              <option value="this-week">This Week</option>
              <option value="today">Today</option>
            </select>
            
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-400"
            >
              <option value="overall">All Categories</option>
              <option value="Technology">Technology</option>
              <option value="Politics">Politics</option>
              <option value="Science">Science</option>
              <option value="Education">Education</option>
              <option value="Business">Business</option>
            </select>
            
            <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2">
              <Filter size={16} />
              <span>Filter</span>
            </button>
          </div>
        </div>

        {/* User Stats Card */}
        {userStats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-xl p-6 mb-8"
          >
            <h2 className="text-xl font-semibold mb-4">Your Statistics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">{userStats.points}</div>
                <div className="text-sm text-gray-300">Total Points</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{userStats.winRate}%</div>
                <div className="text-sm text-gray-300">Win Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">{userStats.averageScore}</div>
                <div className="text-sm text-gray-300">Avg Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">{userStats.totalDebates}</div>
                <div className="text-sm text-gray-300">Total Debates</div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {userStats.achievements.map((achievement, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-sm"
                >
                  {achievement}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Leaderboard */}
        <div className="space-y-4">
          {filteredLeaderboard.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-6 rounded-xl border transition-all hover:scale-[1.02] ${getRankColor(entry.rank)}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-12 h-12">
                    {getRankIcon(entry.rank)}
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-2xl">
                      {entry.avatar}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{entry.name}</h3>
                      <p className="text-sm text-gray-300">{entry.category}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">{entry.points}</div>
                    <div className="text-sm text-gray-300">Points</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-lg font-semibold text-green-400">{entry.winRate}%</div>
                    <div className="text-sm text-gray-300">Win Rate</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-lg font-semibold text-yellow-400">{entry.averageScore}</div>
                    <div className="text-sm text-gray-300">Avg Score</div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Zap className="text-orange-400" size={16} />
                    <span className="font-semibold">{entry.streak}</span>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-sm text-gray-400">
                      {formatTimeAgo(entry.lastActive)}
                    </div>
                    <div className="text-xs text-gray-500">Last active</div>
                  </div>
                </div>
              </div>
              
              {entry.achievements.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {entry.achievements.map((achievement, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-sm flex items-center space-x-1"
                    >
                      <Award size={12} />
                      <span>{achievement}</span>
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Achievement Categories */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Achievement Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                  <Trophy size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Master Debater</h3>
                  <p className="text-sm text-gray-400">Win 50 debates</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>28/50</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '56%' }}></div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                  <Target size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Perfect Score</h3>
                  <p className="text-sm text-gray-400">Get 100% AI score</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>1/1</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                  <Zap size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Streak Master</h3>
                  <p className="text-sm text-gray-400">Win 10 in a row</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>0/10</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '0%' }}></div>
                </div>
              </div>
            </div>
          </div>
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
            onClick={() => onNavigate('profile')}
            className="bg-purple-500 hover:bg-purple-600 px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            View My Profile
          </button>
        </div>
      </div>
    </div>
  );
};
