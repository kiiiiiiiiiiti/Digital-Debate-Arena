import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mic, 
  MicOff, 
  Clock, 
  Users, 
  ThumbsUp, 
  ThumbsDown, 
  MessageSquare,
  Volume2,
  VolumeX,
  Settings,
  X,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';

interface DebateRoomProps {
  user: any;
  debate: any;
  onNavigate: (page: string, data?: any) => void;
  onCompleteDebate: (results: any) => void;
}

export const DebateRoom: React.FC<DebateRoomProps> = ({
  user,
  debate,
  onNavigate,
  onCompleteDebate
}) => {
  const [currentRound, setCurrentRound] = useState(1);
  const [timeRemaining, setTimeRemaining] = useState(debate?.roundTime * 60 || 180);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentSpeaker, setCurrentSpeaker] = useState(null);
  const [debateArguments, setDebateArguments] = useState([]);
  const [audienceReactions, setAudienceReactions] = useState({ pro: 0, con: 0 });
  const [isMuted, setIsMuted] = useState(false);
  const [isSpectator, setIsSpectator] = useState(true);
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [debateStatus, setDebateStatus] = useState('waiting'); // waiting, live, paused, ended
  const [scores, setScores] = useState({ pro: 0, con: 0 });
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (debate) {
      setTimeRemaining(debate.roundTime * 60);
      setIsSpectator(!debate.participants.pro || !debate.participants.con);
    }
  }, [debate]);

  useEffect(() => {
    if (debateStatus === 'live' && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            // Round ended
            handleRoundEnd();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [debateStatus, timeRemaining]);

  const handleRoundEnd = () => {
    if (currentRound < debate.totalRounds) {
      setCurrentRound(prev => prev + 1);
      setTimeRemaining(debate.roundTime * 60);
      // Switch speaker
      setCurrentSpeaker(prev => prev === debate.participants.pro ? debate.participants.con : debate.participants.pro);
    } else {
      // Debate ended
      handleDebateEnd();
    }
  };

  const handleDebateEnd = () => {
    setDebateStatus('ended');
    const winner = scores.pro > scores.con ? 'pro' : scores.con > scores.pro ? 'con' : 'draw';
    onCompleteDebate({
      winner,
      finalScores: scores,
      totalRounds: currentRound,
      arguments: debateArguments
    });
  };

  const startDebate = () => {
    setDebateStatus('live');
    setCurrentSpeaker(debate.participants.pro);
    setCurrentRound(1);
  };

  const pauseDebate = () => {
    setDebateStatus('paused');
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const resumeDebate = () => {
    setDebateStatus('live');
  };

  const submitArgument = (argumentText: string) => {
    const newArgument = {
      id: Date.now(),
      speaker: currentSpeaker,
      side: currentSpeaker === debate.participants.pro ? 'pro' : 'con',
      text: argumentText,
      timestamp: new Date(),
      round: currentRound,
      aiScore: Math.floor(Math.random() * 30) + 70 // Mock AI score
    };
    
    setDebateArguments(prev => [...prev, newArgument]);
    
    // Update scores based on AI score
    const scoreIncrease = newArgument.aiScore / 10;
    setScores(prev => ({
      ...prev,
      [newArgument.side]: prev[newArgument.side] + scoreIncrease
    }));
    
    // Switch speaker
    setCurrentSpeaker(prev => prev === debate.participants.pro ? debate.participants.con : debate.participants.pro);
    setTimeRemaining(debate.roundTime * 60);
  };

  const giveReaction = (side: 'pro' | 'con') => {
    setAudienceReactions(prev => ({
      ...prev,
      [side]: prev[side] + 1
    }));
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        user: user,
        text: newMessage,
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, message]);
      setNewMessage('');
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentSpeakerName = () => {
    if (!currentSpeaker) return 'Waiting...';
    return currentSpeaker.name || 'Unknown Speaker';
  };

  const getCurrentSpeakerSide = () => {
    if (!currentSpeaker) return '';
    return currentSpeaker === debate.participants.pro ? 'Pro' : 'Con';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => onNavigate('lobby')}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
              <div>
                <h1 className="text-xl font-bold">{debate?.topic}</h1>
                <p className="text-sm text-gray-300">
                  Round {currentRound} of {debate?.totalRounds} • {debate?.category}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-white/10 px-3 py-2 rounded-lg">
                <Clock size={16} />
                <span className="font-mono text-lg">{formatTime(timeRemaining)}</span>
              </div>
              
              <div className="flex items-center space-x-2 bg-white/10 px-3 py-2 rounded-lg">
                <Users size={16} />
                <span>{debate?.spectators || 0} watching</span>
              </div>
              
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Debate Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Participants */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                className={`p-6 rounded-xl border-2 transition-all ${
                  currentSpeaker === debate?.participants.pro
                    ? 'border-green-400 bg-green-400/10'
                    : 'border-white/20 bg-white/5'
                }`}
                animate={{
                  scale: currentSpeaker === debate?.participants.pro ? 1.02 : 1
                }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-2xl">
                    {debate?.participants.pro?.avatar || '👨‍💼'}
                  </div>
                  <div>
                    <h3 className="font-semibold">{debate?.participants.pro?.name || 'Pro Speaker'}</h3>
                    <p className="text-sm text-gray-300">Pro Position</p>
                  </div>
                </div>
                <div className="text-2xl font-bold text-green-400">{scores.pro.toFixed(1)}</div>
              </motion.div>

              <motion.div
                className={`p-6 rounded-xl border-2 transition-all ${
                  currentSpeaker === debate?.participants.con
                    ? 'border-red-400 bg-red-400/10'
                    : 'border-white/20 bg-white/5'
                }`}
                animate={{
                  scale: currentSpeaker === debate?.participants.con ? 1.02 : 1
                }}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-2xl">
                    {debate?.participants.con?.avatar || '👩‍💼'}
                  </div>
                  <div>
                    <h3 className="font-semibold">{debate?.participants.con?.name || 'Con Speaker'}</h3>
                    <p className="text-sm text-gray-300">Con Position</p>
                  </div>
                </div>
                <div className="text-2xl font-bold text-red-400">{scores.con.toFixed(1)}</div>
              </motion.div>
            </div>

            {/* Current Speaker */}
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Current Speaker</h2>
                <div className="flex items-center space-x-2">
                  {debateStatus === 'live' && (
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  )}
                  <span className="text-sm text-gray-300">
                    {debateStatus === 'live' ? 'Live' : debateStatus === 'paused' ? 'Paused' : 'Waiting'}
                  </span>
                </div>
              </div>
              
              <div className="text-center py-8">
                <div className="text-4xl mb-4">
                  {currentSpeaker?.avatar || '🎤'}
                </div>
                <h3 className="text-2xl font-bold mb-2">{getCurrentSpeakerName()}</h3>
                <p className="text-lg text-gray-300 mb-4">{getCurrentSpeakerSide()} Position</p>
                
                {debateStatus === 'waiting' && (
                  <button
                    onClick={startDebate}
                    className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Start Debate
                  </button>
                )}
                
                {debateStatus === 'live' && (
                  <div className="flex justify-center space-x-4">
                    <button
                      onClick={pauseDebate}
                      className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg transition-colors"
                    >
                      <Pause size={20} />
                    </button>
                  </div>
                )}
                
                {debateStatus === 'paused' && (
                  <button
                    onClick={resumeDebate}
                    className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Resume Debate
                  </button>
                )}
              </div>
            </div>

            {/* Arguments History */}
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <h2 className="text-xl font-semibold mb-4">Arguments</h2>
              <div className="space-y-4 max-h-64 overflow-y-auto">
                {debateArguments.length === 0 ? (
                  <p className="text-gray-400 text-center py-8">No arguments submitted yet</p>
                ) : (
                  debateArguments.map((arg) => (
                    <motion.div
                      key={arg.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-lg border ${
                        arg.side === 'pro' ? 'border-green-400/30 bg-green-400/5' : 'border-red-400/30 bg-red-400/5'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium">
                            {arg.speaker?.name || 'Unknown'}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            arg.side === 'pro' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'
                          }`}>
                            {arg.side.toUpperCase()}
                          </span>
                        </div>
                        <div className="text-sm text-gray-400">
                          Round {arg.round} • {arg.timestamp.toLocaleTimeString()}
                        </div>
                      </div>
                      <p className="text-gray-200 mb-2">{arg.text}</p>
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-400">
                          AI Score: <span className="font-semibold text-yellow-400">{arg.aiScore}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Audience Reactions */}
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <h3 className="text-lg font-semibold mb-4">Audience Reactions</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-green-400">Pro</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold">{audienceReactions.pro}</span>
                    <button
                      onClick={() => giveReaction('pro')}
                      className="p-2 hover:bg-green-500/20 rounded-lg transition-colors"
                    >
                      <ThumbsUp size={20} className="text-green-400" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-red-400">Con</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold">{audienceReactions.con}</span>
                    <button
                      onClick={() => giveReaction('con')}
                      className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                    >
                      <ThumbsUp size={20} className="text-red-400" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Chat */}
            <div className="bg-white/5 rounded-xl border border-white/10 flex flex-col h-96">
              <div className="p-4 border-b border-white/10">
                <h3 className="text-lg font-semibold">Live Chat</h3>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {chatMessages.map((message) => (
                  <div key={message.id} className="flex items-start space-x-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-sm font-semibold">
                      {message.user?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium">{message.user?.name || 'User'}</span>
                        <span className="text-xs text-gray-400">
                          {message.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-200">{message.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-4 border-t border-white/10">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
                  />
                  <button
                    onClick={sendMessage}
                    className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition-colors"
                  >
                    <MessageSquare size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
