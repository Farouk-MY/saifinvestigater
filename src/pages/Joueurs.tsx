import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Player } from '../types/player';

interface PlayerError {
  pseudo?: string;
  email?: string;
}

const Joueurs: React.FC = () => {
  const [playerCount, setPlayerCount] = useState<number>(4);
  const [players, setPlayers] = useState<Player[]>([]);
  const [errors, setErrors] = useState<PlayerError[]>([]);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const count = Math.min(10, Math.max(4, parseInt(e.target.value) || 4));
    setPlayerCount(count);

    const updatedPlayers = [...players];

    while (updatedPlayers.length < count) {
      updatedPlayers.push({
        pseudo: '',
        email: '',
        gender: 'M',
      });
    }

    if (updatedPlayers.length > count) {
      updatedPlayers.length = count;
    }

    setPlayers(updatedPlayers);

    const updatedErrors = [...errors];
    while (updatedErrors.length < count) {
      updatedErrors.push({});
    }
    if (updatedErrors.length > count) {
      updatedErrors.length = count;
    }
    setErrors(updatedErrors);
  };

  const handleChange = (index: number, field: keyof Player, value: string) => {
    const updated = [...players];
    updated[index][field] = value;
    setPlayers(updated);

    const updatedErrors = [...errors];
    if (field === 'pseudo' && value.trim()) updatedErrors[index].pseudo = '';
    if (field === 'email' && validateEmail(value)) updatedErrors[index].email = '';
    setErrors(updatedErrors);
  };

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    const newErrors: PlayerError[] = [];
    const pseudoCount: Record<string, number> = {};
    
    players.forEach(p => {
      const pseudo = p.pseudo.trim().toLowerCase();
      if (pseudo) {
        pseudoCount[pseudo] = (pseudoCount[pseudo] || 0) + 1;
      }
    });

    players.forEach((player, i) => {
      const err: PlayerError = {};
      const pseudo = player.pseudo.trim();
      const email = player.email.trim();

      if (!pseudo) {
        err.pseudo = '⚠️ أدخل اسم اللاعب';
      } else if (pseudoCount[pseudo.toLowerCase()] > 1) {
        err.pseudo = '⚠️ اسم اللاعب مكرر';
      }

      if (!email) {
        err.email = '⚠️ أدخل البريد الإلكتروني';
      } else if (!validateEmail(email)) {
        err.email = '⚠️ البريد غير صحيح';
      }

      newErrors.push(err);
    });

    setErrors(newErrors);

    const hasErrors = newErrors.some(err => err.pseudo || err.email);
    if (hasErrors) {
      setIsSubmitting(false);
      return;
    }

    // Simulate processing delay for mystery effect
    setTimeout(() => {
      navigate('/confirmation', { state: { players } });
    }, 1000);
  };

  // Initialize players array
  useEffect(() => {
    const initialPlayers = Array(playerCount).fill(null).map(() => ({
      pseudo: '',
      email: '',
      gender: 'M',
    }));
    setPlayers(initialPlayers);
    setErrors(Array(playerCount).fill({}));
  }, []);

  const genderIcons = {
    M: '👨',
    F: '👩',
    Autre: '🧑'
  };

  const genderLabels = {
    M: 'ذكر',
    F: 'أنثى',
    Autre: 'أخرى'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
        <div className="absolute top-60 right-32 w-1 h-1 bg-yellow-400 rounded-full animate-ping"></div>
        <div className="absolute bottom-40 left-1/3 w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse"></div>
      </div>

      <div className="relative z-10 p-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="relative inline-block">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 bg-clip-text text-transparent mb-4">
              🕵️ المحققون
            </h1>
            <div className="absolute inset-0 text-5xl font-bold text-cyan-300/10 blur-sm animate-pulse">
              🕵️ المحققون
            </div>
          </div>
          <p className="text-purple-300 text-lg">اجمع فريقك للكشف عن الحقيقة</p>
        </div>

        {/* Player Count Selector */}
        <div className="mb-8 text-center">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl opacity-75 blur-sm"></div>
            <div className="relative bg-slate-800/90 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30">
              <label className="block text-cyan-300 text-xl font-semibold mb-4">
                👥 عدد اللاعبين
              </label>
              <input
                type="number"
                min={4}
                max={10}
                value={playerCount}
                onChange={handleCountChange}
                className="w-32 h-14 text-2xl font-bold text-center bg-slate-900/80 border-2 border-cyan-500/50 rounded-xl text-cyan-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none transition-all duration-300"
              />
              <p className="text-purple-300 text-sm mt-2">
                (من 4 إلى 10 محققين)
              </p>
            </div>
          </div>
        </div>

        {/* Players Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {players.map((player, index) => (
            <div key={index} className="relative group">
              {/* Glowing border */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-yellow-500/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-sm transition-all duration-500"></div>
              
              <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-600/50 group-hover:border-purple-500/50 transition-all duration-300">
                {/* Player Header */}
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-cyan-300 flex items-center gap-2">
                    <span className="text-2xl">{genderIcons[player.gender as keyof typeof genderIcons]}</span>
                    المحقق {index + 1}
                  </h2>
                  <div className="text-purple-300 text-sm bg-purple-900/30 px-3 py-1 rounded-full">
                    #{String(index + 1).padStart(2, '0')}
                  </div>
                </div>

                {/* Pseudo Input */}
                <div className="mb-4">
                  <label className="block text-purple-300 text-sm mb-2 font-medium">
                    🏷️ الاسم المستعار
                  </label>
                  {errors[index]?.pseudo && (
                    <p className="text-red-400 text-sm mb-2 bg-red-900/20 px-3 py-1 rounded-lg border border-red-500/30">
                      {errors[index].pseudo}
                    </p>
                  )}
                  <input
                    type="text"
                    placeholder="أدخل اسم المحقق..."
                    value={player.pseudo}
                    onChange={(e) => handleChange(index, 'pseudo', e.target.value)}
                    onFocus={() => setFocusedInput(`pseudo-${index}`)}
                    onBlur={() => setFocusedInput(null)}
                    className={`w-full p-3 bg-slate-900/50 border-2 rounded-xl text-white placeholder-gray-400 transition-all duration-300 focus:outline-none ${
                      focusedInput === `pseudo-${index}` 
                        ? 'border-cyan-400 ring-2 ring-cyan-400/20 bg-slate-900/80' 
                        : errors[index]?.pseudo 
                          ? 'border-red-500/50' 
                          : 'border-slate-600/50 hover:border-slate-500/50'
                    }`}
                  />
                </div>

                {/* Email Input */}
                <div className="mb-4">
                  <label className="block text-purple-300 text-sm mb-2 font-medium">
                    📧 البريد الإلكتروني
                  </label>
                  {errors[index]?.email && (
                    <p className="text-red-400 text-sm mb-2 bg-red-900/20 px-3 py-1 rounded-lg border border-red-500/30">
                      {errors[index].email}
                    </p>
                  )}
                  <input
                    type="email"
                    placeholder="detective@mystery.com"
                    value={player.email}
                    onChange={(e) => handleChange(index, 'email', e.target.value)}
                    onFocus={() => setFocusedInput(`email-${index}`)}
                    onBlur={() => setFocusedInput(null)}
                    className={`w-full p-3 bg-slate-900/50 border-2 rounded-xl text-white placeholder-gray-400 transition-all duration-300 focus:outline-none ${
                      focusedInput === `email-${index}` 
                        ? 'border-purple-400 ring-2 ring-purple-400/20 bg-slate-900/80' 
                        : errors[index]?.email 
                          ? 'border-red-500/50' 
                          : 'border-slate-600/50 hover:border-slate-500/50'
                    }`}
                  />
                </div>

                {/* Gender Selector */}
                <div>
                  <label className="block text-purple-300 text-sm mb-2 font-medium">
                    👤 الجنس
                  </label>
                  <select
                    value={player.gender}
                    onChange={(e) => handleChange(index, 'gender', e.target.value)}
                    className="w-full p-3 bg-slate-900/50 border-2 border-slate-600/50 rounded-xl text-white focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 focus:outline-none transition-all duration-300 hover:border-slate-500/50"
                  >
                    {Object.entries(genderLabels).map(([value, label]) => (
                      <option key={value} value={value} className="bg-slate-900">
                        {genderIcons[value as keyof typeof genderIcons]} {label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Card corner decorations */}
                <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-cyan-400/50 rounded-tl-lg"></div>
                <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-purple-400/50 rounded-tr-lg"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl opacity-75 blur-sm animate-pulse"></div>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`relative px-12 py-4 bg-gradient-to-r from-purple-600 via-purple-700 to-cyan-600 text-white font-bold text-xl rounded-2xl transition-all duration-300 border border-purple-500/30 ${
                isSubmitting 
                  ? 'opacity-70 cursor-not-allowed' 
                  : 'hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 transform'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  جاري المعالجة...
                </span>
              ) : (
                <span className="flex items-center gap-3">
                  🔍 بدء التحقيق
                  <div className="text-sm opacity-75">→</div>
                </span>
              )}
            </button>
          </div>
          <p className="text-purple-300 text-sm mt-4 opacity-70">
            تأكد من صحة البيانات قبل المتابعة
          </p>
        </div>
      </div>

      {/* Mystery elements */}
      <div className="fixed top-20 right-20 text-4xl text-cyan-300/5 animate-bounce">🗝️</div>
      <div className="fixed bottom-20 left-20 text-6xl text-purple-300/5 animate-pulse">🔍</div>
    </div>
  );
};

export default Joueurs;