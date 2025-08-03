import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Accueil: React.FC = () => {
  const navigate = useNavigate();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [ready, setReady] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showShadow, setShowShadow] = useState(false);

  const handleAudioEnd = () => setReady(true);
  const handleSkip = () => setReady(true);
  const goNext = () => navigate('/joueurs');

  // Mouse tracking for mysterious effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Mystery shadow animation
  useEffect(() => {
    const timer = setInterval(() => {
      setShowShadow(prev => !prev);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-cyan-400 rounded-full animate-ping"></div>
        <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-1/3 w-1 h-1 bg-yellow-300 rounded-full animate-ping"></div>
      </div>

      {/* Mouse follower light */}
      <div 
        className="fixed w-96 h-96 pointer-events-none z-0 opacity-10 transition-all duration-300"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)',
          left: mousePos.x - 192,
          top: mousePos.y - 192,
        }}
      />

      {/* Main Content */}
      <div className="min-h-screen flex items-center justify-center px-4 relative z-10">
        {/* Mystery shadow silhouette */}
        <div 
          className={`absolute -left-20 top-1/2 -translate-y-1/2 w-32 h-64 opacity-5 transition-all duration-1000 ${
            showShadow ? 'translate-x-4 opacity-10' : 'translate-x-0 opacity-5'
          }`}
          style={{
            background: 'linear-gradient(45deg, transparent 30%, rgba(0,0,0,0.8) 35%, rgba(0,0,0,0.9) 65%, transparent 70%)',
            clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)'
          }}
        />

        {/* Main Card */}
        <div className="relative w-full max-w-md">
          {/* Glowing border effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-yellow-500 rounded-3xl opacity-75 blur-sm animate-pulse"></div>
          
          {/* Main container */}
          <div className="relative bg-gradient-to-br from-slate-800/95 via-slate-900/95 to-purple-900/95 backdrop-blur-xl rounded-3xl p-8 text-white shadow-2xl border border-purple-500/20">
            
            {/* Title with mystery effect */}
            <div className="text-center mb-6 relative">
              <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-500 bg-clip-text text-transparent drop-shadow-2xl font-tajawal relative z-10">
                شكون عملها؟
              </h1>
              <div className="absolute inset-0 text-4xl md:text-5xl font-extrabold text-yellow-300/20 blur-sm animate-pulse">
                شكون عملها؟
              </div>
            </div>

            {/* Subtitle */}
            <p className="text-center text-purple-300 italic mb-6 text-sm bg-purple-900/30 rounded-lg px-4 py-2 border border-purple-500/30">
              تجربة تحقيق تفاعلية مبتكرة
            </p>

            {/* Magnifying glass with animation */}
            <div className="flex justify-center mb-6 relative">
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-400/30 rounded-full blur-xl animate-pulse"></div>
                <img
                  src="logo1.png"
                  alt="Loupe"
                  className="w-30 h-30 relative z-10 drop-shadow-2xl transform hover:scale-110 transition-all duration-300 hover:rotate-12"
                />
                {/* Lens glare effect */}
                <div className="absolute top-2 left-2 w-4 h-4 bg-white/60 rounded-full blur-sm animate-ping"></div>
              </div>
            </div>

            {/* Audio Section */}
            <div className="mb-8 relative">
              <div className="text-center mb-4">
                <label className="inline-block text-cyan-300 text-lg font-semibold bg-slate-800/50 px-4 py-2 rounded-full border border-cyan-500/30">
                  🎧 مقدمة اللعبة
                </label>
              </div>
              
              <div className="relative bg-slate-800/50 rounded-2xl p-4 border border-slate-600/50">
                <audio
                  ref={audioRef}
                  controls
                  onEnded={handleAudioEnd}
                  className="w-full max-w-sm mx-auto block rounded-lg"
                  style={{
                    filter: 'sepia(20%) saturate(150%) hue-rotate(200deg)',
                  }}
                >
                  <source src="/intro.mp3" type="audio/mp3" />
                  متصفحك لا يدعم تشغيل الصوت.
                </audio>
                
                {/* Audio visualization bars */}
                <div className="flex justify-center gap-1 mt-3 opacity-60">
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-cyan-400 rounded-full animate-pulse"
                      style={{
                        height: `${Math.random() * 20 + 8}px`,
                        animationDelay: `${i * 100}ms`
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <button
                onClick={handleSkip}
                className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 border border-cyan-500/30"
              >
                ⏩ تخطي المقدمة
              </button>
              
              <button
                onClick={goNext}
                disabled={!ready}
                className={`w-full px-6 py-4 rounded-xl font-bold text-lg transition-all duration-300 transform relative overflow-hidden ${
                  ready
                    ? 'bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800 hover:from-purple-500 hover:via-purple-600 hover:to-purple-700 text-white hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 border border-purple-500/30'
                    : 'bg-gray-700 text-gray-400 cursor-not-allowed border border-gray-600'
                }`}
              >
                {ready ? (
                  <>
                    <span className="relative z-10">🔍 ابدأ التحقيق</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000"></div>
                  </>
                ) : (
                  '🔒 ابدأ التحقيق'
                )}
              </button>
            </div>

            {/* Status indicator */}
            <div className="text-center mt-6">
              <p className="text-sm text-blue-300 bg-slate-800/50 rounded-full px-4 py-2 inline-block border border-blue-500/30">
                <span className="inline-block w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"></span>
                معالجة البيانات...
              </p>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-2 -left-2 w-4 h-4 border-l-2 border-t-2 border-cyan-400 rounded-tl-lg"></div>
            <div className="absolute -top-2 -right-2 w-4 h-4 border-r-2 border-t-2 border-purple-400 rounded-tr-lg"></div>
            <div className="absolute -bottom-2 -left-2 w-4 h-4 border-l-2 border-b-2 border-purple-400 rounded-bl-lg"></div>
            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-r-2 border-b-2 border-cyan-400 rounded-br-lg"></div>
          </div>
        </div>

        {/* Mystery fog effect */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900/80 to-transparent pointer-events-none"></div>
      </div>

      {/* Floating mystery elements */}
      <div className="absolute top-10 right-10 text-6xl text-purple-300/10 animate-pulse">🕵️</div>
      <div className="absolute bottom-20 left-10 text-4xl text-cyan-300/10 animate-bounce">🔍</div>
      <div className="absolute top-1/3 left-5 text-3xl text-yellow-300/10 animate-spin" style={{ animationDuration: '8s' }}>🗝️</div>
    </div>
  );
};

export default Accueil;