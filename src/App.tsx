import React, { useState, useEffect } from 'react';
import { LandingPage } from '../components/LandingPage';
import { AuthPage } from '../components/AuthPage';
import { LobbyPage } from '../components/LobbyPage';
import { DebateRoom } from '../components/DebateRoom';
import { ResultsPage } from '../components/ResultsPage';
import { LeaderboardPage } from '../components/LeaderboardPage';
import { ProfilePage } from '../components/ProfilePage';
import { CreateDebatePage } from '../components/CreateDebatePage';
import { SettingsPage } from '../components/SettingsPage';
import { NotificationSystem } from '../components/NotificationSystem';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [user, setUser] = useState(null);
  const [debates, setDebates] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedDebate, setSelectedDebate] = useState(null);

  // Mock data for demonstration
  useEffect(() => {
    const mockDebates = [
      {
        id: 1,
        topic: "Artificial Intelligence will replace human jobs more than it creates them",
        category: "Technology",
        difficulty: "Advanced",
        duration: "20 minutes",
        roundTime: 3,
        totalRounds: 4,
        status: "live",
        participants: {
          pro: { id: 1, name: "Alex Chen", avatar: "👨‍💼", points: 85 },
          con: { id: 2, name: "Sarah Williams", avatar: "👩‍💼", points: 78 }
        },
        spectators: 127,
        startTime: new Date(),
        isPublic: true
      },
      {
        id: 2,
        topic: "Climate change mitigation should prioritize renewable energy over nuclear power",
        category: "Environment",
        difficulty: "Intermediate",
        duration: "15 minutes",
        roundTime: 2,
        totalRounds: 6,
        status: "upcoming",
        participants: {
          pro: { id: 3, name: "Mike Johnson", avatar: "🧑‍🔬", points: 92 },
          con: null
        },
        spectators: 45,
        startTime: new Date(Date.now() + 1800000), // 30 minutes from now
        isPublic: true
      },
      {
        id: 3,
        topic: "Social media does more harm than good to society",
        category: "Society",
        difficulty: "Beginner",
        duration: "10 minutes",
        roundTime: 2,
        totalRounds: 3,
        status: "completed",
        participants: {
          pro: { id: 4, name: "Emma Davis", avatar: "👩‍🎓", points: 88 },
          con: { id: 5, name: "David Kim", avatar: "👨‍🎓", points: 91 }
        },
        winner: "con",
        spectators: 89,
        completedAt: new Date(Date.now() - 3600000), // 1 hour ago
        isPublic: true
      }
    ];

    const mockNotifications = [
      {
        id: 1,
        type: "challenge",
        title: "New Challenge!",
        message: "Alex Chen has challenged you to a debate",
        timestamp: new Date(Date.now() - 300000),
        read: false
      },
      {
        id: 2,
        type: "reminder",
        title: "Debate Starting Soon",
        message: "Your debate 'AI in Healthcare' starts in 10 minutes",
        timestamp: new Date(Date.now() - 600000),
        read: false
      }
    ];

    setDebates(mockDebates);
    setNotifications(mockNotifications);
  }, []);

  const navigateTo = (page, data = {}) => {
    setCurrentPage(page);
    if (data.user) {
      setUser(data.user);
    }
    if (data.debate) {
      setSelectedDebate(data.debate);
    }
  };

  const joinDebate = (debate, role = 'spectator') => {
    setSelectedDebate({ ...debate, userRole: role });
    setCurrentPage('debate-room');
  };

  const createDebate = (debateData) => {
    const newDebate = {
      id: debates.length + 1,
      ...debateData,
      status: debateData.isPublic ? 'upcoming' : 'private',
      participants: {
        pro: user,
        con: null
      },
      spectators: 0,
      startTime: new Date(Date.now() + 300000) // 5 minutes from now
    };
    setDebates(prev => [newDebate, ...prev]);
    setSelectedDebate(newDebate);
    setCurrentPage('lobby');
  };

  const completeDebate = (results) => {
    setSelectedDebate({ ...selectedDebate, ...results, status: 'completed' });
    setCurrentPage('results');
  };

  const logout = () => {
    setUser(null);
    setSelectedDebate(null);
    setCurrentPage('landing');
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const addNotification = (notification) => {
    setNotifications(prev => [{ ...notification, id: Date.now(), timestamp: new Date(), read: false }, ...prev]);
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={navigateTo} />;
      case 'auth':
        return <AuthPage onNavigate={navigateTo} />;
      case 'lobby':
        return (
          <LobbyPage
            user={user}
            debates={debates}
            onNavigate={navigateTo}
            onJoinDebate={joinDebate}
            notifications={notifications}
            onMarkNotificationRead={markNotificationRead}
          />
        );
      case 'debate-room':
        return (
          <DebateRoom
            user={user}
            debate={selectedDebate}
            onNavigate={navigateTo}
            onCompleteDebate={completeDebate}
          />
        );
      case 'results':
        return (
          <ResultsPage
            user={user}
            debate={selectedDebate}
            onNavigate={navigateTo}
            onChallengeWinner={() => addNotification({
              type: 'challenge',
              title: 'Challenge Sent!',
              message: `Challenge sent to ${selectedDebate.winner === 'pro' ? selectedDebate.participants.pro.name : selectedDebate.participants.con.name}`
            })}
          />
        );
      case 'leaderboard':
        return (
          <LeaderboardPage
            user={user}
            onNavigate={navigateTo}
          />
        );
      case 'profile':
        return (
          <ProfilePage
            user={user}
            debates={debates}
            onNavigate={navigateTo}
            onChallenge={(opponent) => addNotification({
              type: 'challenge',
              title: 'Challenge Sent!',
              message: `Challenge sent to ${opponent.name}`
            })}
          />
        );
      case 'create-debate':
        return (
          <CreateDebatePage
            user={user}
            onNavigate={navigateTo}
            onCreateDebate={createDebate}
          />
        );
      case 'settings':
        return (
          <SettingsPage
            user={user}
            isDarkMode={isDarkMode}
            onToggleDarkMode={toggleDarkMode}
            onNavigate={navigateTo}
            onLogout={logout}
          />
        );
      default:
        return <LandingPage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="h-screen w-screen bg-background overflow-hidden">
      {renderCurrentPage()}
      
      {user && (
        <NotificationSystem
          notifications={notifications.filter(n => !n.read)}
          onMarkRead={markNotificationRead}
          onNavigate={navigateTo}
        />
      )}
    </div>
  );
}