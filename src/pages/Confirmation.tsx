import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Player } from '../types/player';
import { createGame } from '../services/gameService';
import { sendEmails } from '../services/emailService';
import { assignRoles } from '../services/roleService';

const Confirmation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const players = location.state?.players as Player[];

  const [message, setMessage] = useState('');
  const [remainingTime, setRemainingTime] = useState<number | null>(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [loadingDots, setLoadingDots] = useState('');

  const steps = [
    { text: 'تجهيز الأدوار السرية...', icon: '🎭', duration: 1000 },
    { text: 'خلط البطاقات...', icon: '🃏', duration: 800 },
    { text: 'إرسال التعليمات...', icon: '📧', duration: 1200 },
    { text: 'تشفير الرسائل...', icon: '🔐', duration: 900 },
    { text: 'بدء المهمة السرية...', icon: '🕵️', duration: 1000 }
  ];

  // Loading dots animation
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingDots(prev => {
        if (prev === '...') return '';
        return prev + '.';
      });
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Timer countdown
  useEffect(() => {
    if (remainingTime === null) return;

    const interval = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev !== null && prev > 0) return prev - 1;
        clearInterval(interval);
        return 0;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [remainingTime]);

  const handleCreateGame = async () => {
    setGameStarted(true);
    
    try {
      // Simulate step-by-step process
      for (let i = 0; i < steps.length; i++) {
        setCurrentStep(i);
        await new Promise(resolve => setTimeout(resolve, steps[i].duration));
      }

      // 1. Assign roles
      const playersWithRoles = await assignRoles(players);

      // 2. Create the game
      const result = await createGame(playersWithRoles);
      console.log("Game created with ID:", result.id);

      // 3. Confirmation message
      setMessage('📩 تم! تفقد بريدك الإلكتروني لترى دورك.');

      // 4. Send emails
      await sendEmails(playersWithRoles, result.gameCode);

      // 5. Wait 3 seconds then redirect to Timer
      setTimeout(() => {
        navigate('/timer', {
          state: {
            gameCode: result.gameCode,
            players: playersWithRoles,
          },
        });
      }, 3000);

    } catch (error) {
      console.error("Error:", error);
      setMessage('❌ حدث خطأ أثناء إرسال الأدوار.');
      setGameStarted(false);
    }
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

      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          {/* Main Card */}
          <div className="relative">
            {/* Glowing border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-yellow-500 rounded-3xl opacity-75 blur-sm animate-pulse"></div>
            
            <div className="relative bg-gradient-to-br from-slate-800/95 via-slate-900/95 to-purple-900/95 backdrop-blur-xl rounded-3xl p-8 text-white shadow-2xl border border-purple-500/20">
              
              {/* Header */}
              <div className="text-center mb-8">
                <div className="relative inline-block">
                  <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 bg-clip-text text-transparent mb-4">
                    🎯 تأكيد المهمة
                  </h1>
                  <div className="absolute inset-0 text-4xl md:text-5xl font-bold text-cyan-300/10 blur-sm animate-pulse">
                    🎯 تأكيد المهمة
                  </div>
                </div>
                <p className="text-purple-300 text-lg">
                  كل شيء جاهز لبدء التحقيق السري
                </p>
              </div>

              {/* Players Summary */}
              {!gameStarted && (
                <div className="mb-8">
                  <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-600/50">
                    <h3 className="text-xl font-semibold text-cyan-300 mb-4 text-center">
                      👥 فريق المحققين
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {players?.map((player, index) => (
                        <div key={index} className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-lg font-bold">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <p className="text-white font-semibold">{player.pseudo}</p>
                              <p className="text-purple-300 text-sm">{player.email}</p>
                            </div>
                            <div className="text-2xl">
                              {player.gender === 'M' ? '👨' : player.gender === 'F' ? '👩' : '🧑'}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Game Creation Process */}
              {gameStarted && (
                <div className="mb-8">
                  <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-600/50">
                    <div className="text-center mb-6">
                      <div className="text-6xl mb-4 animate-spin" style={{ animationDuration: '3s' }}>
                        🎭
                      </div>
                      <h3 className="text-2xl font-semibold text-cyan-300 mb-2">
                        تجهيز اللعبة{loadingDots}
                      </h3>
                    </div>

                    {/* Step Progress */}
                    <div className="space-y-3">
                      {steps.map((step, index) => (
                        <div
                          key={index}
                          className={`flex items-center gap-4 p-3 rounded-lg transition-all duration-500 ${
                            index <= currentStep
                              ? 'bg-purple-900/50 border border-purple-500/30'
                              : 'bg-slate-900/30 border border-slate-700/30'
                          }`}
                        >
                          <div
                            className={`text-2xl transition-all duration-500 ${
                              index <= currentStep ? 'scale-110' : 'scale-100 opacity-50'
                            }`}
                          >
                            {step.icon}
                          </div>
                          <div className="flex-1">
                            <p
                              className={`font-medium transition-all duration-500 ${
                                index <= currentStep ? 'text-white' : 'text-gray-400'
                              }`}
                            >
                              {step.text}
                            </p>
                          </div>
                          <div className="w-6 h-6">
                            {index < currentStep && (
                              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center animate-bounce">
                                <span className="text-white text-sm">✓</span>
                              </div>
                            )}
                            {index === currentStep && (
                              <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Action Button */}
              {!gameStarted && (
                <div className="text-center mb-6">
                  <button
                    onClick={handleCreateGame}
                    className="relative px-12 py-4 bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 hover:from-green-500 hover:via-emerald-500 hover:to-green-600 text-white font-bold text-xl rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-green-500/25 border border-green-500/30 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      🚀 ابدأ اللعبة
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000"></div>
                  </button>
                </div>
              )}

              {/* Status Message */}
              {message && (
                <div className="text-center mb-6">
                  <div className="bg-green-900/30 border border-green-500/30 rounded-xl p-4">
                    <p className="text-green-300 text-lg font-semibold">
                      {message}
                    </p>
                    {message.includes('تم!') && (
                      <div className="mt-3 flex justify-center">
                        <div className="flex gap-1">
                          {[...Array(3)].map((_, i) => (
                            <div
                              key={i}
                              className="w-2 h-2 bg-green-400 rounded-full animate-bounce"
                              style={{ animationDelay: `${i * 200}ms` }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Timer Display */}
              {remainingTime !== null && (
                <div className="text-center">
                  <div className="bg-red-900/30 border border-red-500/30 rounded-xl p-6">
                    <p className="text-red-300 text-lg mb-3">⏳ الانتقال التلقائي خلال:</p>
                    <div className="text-4xl font-mono text-red-400 font-bold animate-pulse">
                      {Math.floor(remainingTime / 60)}:{(remainingTime % 60).toString().padStart(2, '0')}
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
      <div className="fixed top-10 right-10 text-6xl text-purple-300/5 animate-pulse">🔍</div>
      <div className="fixed bottom-10 left-10 text-4xl text-cyan-300/5 animate-bounce">🗝️</div>
      <div className="fixed top-1/2 left-5 text-3xl text-yellow-300/5 animate-spin" style={{ animationDuration: '8s' }}>⚡</div>
    </div>
  );
};

export default Confirmation;