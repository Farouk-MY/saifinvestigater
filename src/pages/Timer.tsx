import React, { useState, useEffect } from 'react';
import { db } from '../firebaseConfig';
import { Timestamp, collection, query, where, getDocs } from 'firebase/firestore';
import { useLocation } from 'react-router-dom';

const Timer: React.FC = () => {
  const location = useLocation();
  const passedGameCode = location.state?.gameCode as string | undefined;

  const [code, setCode] = useState(passedGameCode || '');
  const [startedAt, setStartedAt] = useState<Timestamp | null>(null);
  const [remainingTime, setRemainingTime] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [dotCount, setDotCount] = useState(1);
  const [isSearching, setIsSearching] = useState(false);
  const [pulseIntensity, setPulseIntensity] = useState(1);
  const [showWarning, setShowWarning] = useState(false);

  const fetchGame = async () => {
    setIsSearching(true);
    setError('');
    
    try {
      // Simulate search delay for mystery effect
      await new Promise(resolve => setTimeout(resolve, 1000));

      const q = query(collection(db, 'parties'), where('gameCode', '==', code));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        setError('❌ لم يتم العثور على اللعبة بهذا الرمز.');
        setIsSearching(false);
        return;
      }

      const docData = snapshot.docs[0].data();

      if (!docData.startedAt) {
        setError('⛔️ هذا اللعب لا يحتوي على وقت بدء.');
        setIsSearching(false);
        return;
      }

      const started = docData.startedAt.toDate();
      const now = new Date();
      const diffSeconds = Math.floor((now.getTime() - started.getTime()) / 1000);
      const remaining = Math.max(0, 45 * 60 - diffSeconds); // 45 minutes

      setStartedAt(docData.startedAt);
      setRemainingTime(remaining);
      setError('');
      setIsSearching(false);
    } catch (e) {
      console.error('❌ Error fetching game:', e);
      setError('حدث خطأ في جلب بيانات اللعبة.');
      setIsSearching(false);
    }
  };

  useEffect(() => {
    if (passedGameCode) {
      fetchGame();
    }
  }, [passedGameCode]);

  // Timer countdown with warning detection
  useEffect(() => {
    if (remainingTime === null) return;

    const interval = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev !== null && prev > 0) {
          const newTime = prev - 1;
          // Show warning when 5 minutes or less
          setShowWarning(newTime <= 300);
          return newTime;
        }
        clearInterval(interval);
        return 0;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [remainingTime]);

  // Animated dots
  useEffect(() => {
    const dots = setInterval(() => {
      setDotCount((prev) => (prev % 3) + 1);
    }, 500);
    return () => clearInterval(dots);
  }, []);

  // Pulse intensity based on remaining time
  useEffect(() => {
    if (remainingTime === null) return;
    
    if (remainingTime <= 300) { // Last 5 minutes
      setPulseIntensity(3);
    } else if (remainingTime <= 600) { // Last 10 minutes
      setPulseIntensity(2);
    } else {
      setPulseIntensity(1);
    }
  }, [remainingTime]);

  const renderDots = () => '.'.repeat(dotCount);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = (seconds % 60).toString().padStart(2, '0');
    return `${min}:${sec}`;
  };

  const getTimerColor = () => {
    if (remainingTime === null) return 'text-cyan-400';
    if (remainingTime <= 300) return 'text-red-400'; // Last 5 minutes
    if (remainingTime <= 600) return 'text-yellow-400'; // Last 10 minutes
    return 'text-green-400';
  };

  const getTimerGlow = () => {
    if (remainingTime === null) return 'shadow-cyan-500/25';
    if (remainingTime <= 300) return 'shadow-red-500/50'; // Last 5 minutes
    if (remainingTime <= 600) return 'shadow-yellow-500/25'; // Last 10 minutes
    return 'shadow-green-500/25';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
        <div className="absolute top-60 right-32 w-1 h-1 bg-yellow-400 rounded-full animate-ping"></div>
        <div className="absolute bottom-40 left-1/3 w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-1/4 w-1 h-1 bg-cyan-400 rounded-full animate-bounce"></div>
      </div>

      {/* Warning overlay for critical time */}
      {showWarning && (
        <div className="fixed inset-0 bg-red-900/20 animate-pulse pointer-events-none z-0"></div>
      )}

      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          {/* Main Timer Card */}
          <div className="relative">
            {/* Dynamic glowing border */}
            <div className={`absolute inset-0 rounded-3xl opacity-75 blur-sm transition-all duration-1000 ${
              remainingTime === null 
                ? 'bg-gradient-to-r from-cyan-500 via-purple-500 to-yellow-500 animate-pulse'
                : remainingTime <= 300
                  ? 'bg-gradient-to-r from-red-500 via-orange-500 to-red-600 animate-pulse'
                  : remainingTime <= 600
                    ? 'bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-600 animate-pulse'
                    : 'bg-gradient-to-r from-green-500 via-emerald-500 to-green-600 animate-pulse'
            }`}></div>
            
            <div className="relative bg-gradient-to-br from-slate-800/95 via-slate-900/95 to-purple-900/95 backdrop-blur-xl rounded-3xl p-8 text-white shadow-2xl border border-purple-500/20">
              
              {/* Header */}
              <div className="text-center mb-8">
                <div className="relative inline-block">
                  <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 bg-clip-text text-transparent mb-4">
                    ⏰ العد التنازلي للمهمة
                  </h1>
                  <div className="absolute inset-0 text-4xl md:text-5xl font-bold text-cyan-300/10 blur-sm animate-pulse">
                    ⏰ العد التنازلي للمهمة
                  </div>
                </div>
                <p className="text-purple-300 text-lg">
                  الوقت ينفد... احرص على إكمال التحقيق
                </p>
              </div>

              {/* Code Input Section */}
              {!passedGameCode && (
                <div className="mb-8">
                  <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-600/50">
                    <div className="text-center mb-6">
                      <div className="text-6xl mb-4 animate-bounce">🔍</div>
                      <p className="text-xl text-cyan-300 font-semibold mb-4">
                        أدخل رمز اللعبة لمتابعة التحقيق
                      </p>
                    </div>
                    
                    <div className="flex flex-col items-center gap-4">
                      <input
                        type="text"
                        value={code}
                        onChange={(e) => setCode(e.target.value.toUpperCase())}
                        placeholder="رمز اللعبة"
                        className="w-full max-w-xs p-4 text-2xl font-mono text-center bg-slate-900/50 border-2 border-cyan-500/50 rounded-xl text-cyan-300 placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none transition-all duration-300"
                        maxLength={6}
                      />
                      
                      <button
                        onClick={fetchGame}
                        disabled={isSearching || !code.trim()}
                        className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
                          isSearching || !code.trim()
                            ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25'
                        }`}
                      >
                        {isSearching ? (
                          <span className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            جاري البحث{renderDots()}
                          </span>
                        ) : (
                          '🔓 عرض الوقت المتبقي'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Error Display */}
              {error && (
                <div className="mb-8 text-center">
                  <div className="bg-red-900/30 border border-red-500/30 rounded-xl p-6">
                    <div className="text-6xl mb-4">❌</div>
                    <p className="text-red-300 text-lg font-semibold">
                      {error}
                    </p>
                    <p className="text-red-400/70 text-sm mt-2">
                      تحقق من الرمز واعد المحاولة
                    </p>
                  </div>
                </div>
              )}

              {/* Timer Display */}
              {remainingTime !== null && (
                <div className="text-center">
                  <div className={`bg-slate-800/50 rounded-2xl p-8 border border-slate-600/50 ${getTimerGlow()} shadow-2xl`}>
                    
                    {/* Critical time warning */}
                    {showWarning && (
                      <div className="mb-4 animate-bounce">
                        <div className="text-4xl mb-2">⚠️</div>
                        <p className="text-red-300 font-bold text-lg">
                          وقت حرج! أسرع في الحل
                        </p>
                      </div>
                    )}

                    {/* Main Timer */}
                    <div className={`text-8xl md:text-9xl font-mono font-bold mb-4 ${getTimerColor()} transition-all duration-500`}
                         style={{
                           textShadow: showWarning ? '0 0 20px currentColor' : '0 0 10px currentColor',
                           animation: showWarning ? 'pulse 1s infinite' : 'none'
                         }}>
                      {formatTime(remainingTime)}
                    </div>

                    {/* Time Status */}
                    <div className="mb-6">
                      {remainingTime > 0 ? (
                        <div>
                          <p className="text-xl text-gray-300 mb-2">
                            الوقت يمر{renderDots()}
                          </p>
                          <div className="flex justify-center gap-1 mb-4">
                            {[...Array(Math.min(5, Math.ceil(pulseIntensity)))].map((_, i) => (
                              <div
                                key={i}
                                className={`w-2 h-6 rounded-full animate-pulse ${
                                  remainingTime <= 300 ? 'bg-red-400' : 
                                  remainingTime <= 600 ? 'bg-yellow-400' : 'bg-green-400'
                                }`}
                                style={{ animationDelay: `${i * 200}ms` }}
                              />
                            ))}
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                            <div 
                              className={`h-full transition-all duration-1000 ${
                                remainingTime <= 300 ? 'bg-gradient-to-r from-red-500 to-red-600' :
                                remainingTime <= 600 ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                                'bg-gradient-to-r from-green-500 to-green-600'
                              }`}
                              style={{ width: `${(remainingTime / (45 * 60)) * 100}%` }}
                            />
                          </div>
                          <p className="text-sm text-gray-400 mt-2">
                            {Math.round((remainingTime / (45 * 60)) * 100)}% من الوقت متبقي
                          </p>
                        </div>
                      ) : (
                        <div className="animate-bounce">
                          <div className="text-6xl mb-4">⏰</div>
                          <p className="text-2xl text-red-400 font-bold">
                            انتهى الوقت!
                          </p>
                          <p className="text-red-300 mt-2">
                            هل نجحت في حل اللغز؟
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Game Status Info */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                        <div className="text-cyan-300 font-semibold">بدء اللعبة</div>
                        <div className="text-gray-300">
                          {startedAt?.toDate().toLocaleTimeString('ar-TN')}
                        </div>
                      </div>
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                        <div className="text-purple-300 font-semibold">المدة الإجمالية</div>
                        <div className="text-gray-300">45 دقيقة</div>
                      </div>
                      <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
                        <div className="text-yellow-300 font-semibold">الحالة</div>
                        <div className={`font-semibold ${
                          remainingTime > 0 ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {remainingTime > 0 ? '🔄 جاري' : '⏹️ منتهي'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Decorative corner elements */}
              <div className="absolute -top-2 -left-2 w-4 h-4 border-l-2 border-t-2 border-cyan-400 rounded-tl-lg"></div>
              <div className="absolute -top-2 -right-2 w-4 h-4 border-r-2 border-t-2 border-purple-400 rounded-tr-lg"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-l-2 border-b-2 border-purple-400 rounded-bl-lg"></div>
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-r-2 border-b-2 border-cyan-400 rounded-br-lg"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Mystery atmosphere elements */}
      <div className="fixed top-10 right-10 text-6xl text-purple-300/5 animate-pulse">⏰</div>
      <div className="fixed bottom-10 left-10 text-4xl text-cyan-300/5 animate-bounce">🔍</div>
      <div className="fixed top-1/2 right-5 text-3xl text-yellow-300/5 animate-spin" style={{ animationDuration: '8s' }}>⚡</div>
    </div>
  );
};

export default Timer;