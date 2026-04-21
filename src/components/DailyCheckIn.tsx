import React, { useEffect, useState } from 'react';
import {
  Mic,
  Bot,
  ClipboardCheck,
  HeartPulse,
  User,
  Check,
  RotateCcw,
  MoreHorizontal,
  Pill,
  Keyboard } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
type AppState = 'idle' | 'listening' | 'responded';
type Feeling = 'good' | 'okay' | 'bad' | null;
export function DailyCheckIn({
  onNavigate


}: {onNavigate?: (page: string) => void;}) {
  const [appState, setAppState] = useState<AppState>('idle');
  const [feeling, setFeeling] = useState<Feeling>(null);
  useEffect(() => {
    if (appState === 'listening') {
      const timer = setTimeout(() => {
        setAppState('idle');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [appState]);
  const handleFeelingClick = (selected: Feeling) => {
    setFeeling(selected);
    setAppState('responded');
  };
  const handleVoiceClick = () => {
    if (appState === 'listening') {
      setAppState('idle');
    } else {
      setAppState('listening');
    }
  };
  const resetState = () => {
    setAppState('idle');
    setFeeling(null);
  };
  return (
    <div className="h-full w-full bg-app-bg font-sans text-near-black flex flex-col relative overflow-hidden">
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto flex flex-col pb-8">
        {/* Header Section */}
        <div className="bg-navy text-white px-10 pt-14 pb-8 rounded-b-[24px] shadow-md mb-8 relative">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-[44px] font-bold leading-[1.3]">
                Daily Check-In
              </h1>
              <p className="text-[22px] text-ice-blue mt-1">
                Good morning, Karen
              </p>
            </div>
            {appState === 'responded' &&
            <button
              onClick={resetState}
              className="text-ice-blue hover:text-white p-2 transition-colors rounded-full hover:bg-white/10">
              
                <RotateCcw size={28} />
              </button>
            }
          </div>
        </div>

        {/* Main Prompt Section */}
        <div className="px-10 mb-8">
          <h2 className="text-[38px] leading-[1.3] font-bold text-near-black text-center">
            How are you feeling today?
          </h2>
        </div>

        {/* Response Options Section */}
        <div className="px-10 flex flex-col gap-6 mb-10">
          <motion.button
            whileHover={{
              scale: 1.02
            }}
            whileTap={{
              scale: 0.98
            }}
            onClick={() => handleFeelingClick('good')}
            className={`w-full min-h-[88px] rounded-card shadow-card flex items-center px-8 text-[32px] transition-all duration-200
              ${feeling === 'good' ? 'border-2 border-primary-blue bg-ice-blue/20 font-bold' : 'bg-white border-2 border-transparent hover:border-light-border'}`}>
            
            <span className="mr-6 text-[44px]">😊</span> Good
          </motion.button>

          <motion.button
            whileHover={{
              scale: 1.02
            }}
            whileTap={{
              scale: 0.98
            }}
            onClick={() => handleFeelingClick('okay')}
            className={`w-full min-h-[88px] rounded-card shadow-card flex items-center px-8 text-[32px] transition-all duration-200
              ${feeling === 'okay' ? 'border-2 border-primary-blue bg-ice-blue/20 font-bold' : 'bg-white border-2 border-transparent hover:border-light-border'}`}>
            
            <span className="mr-6 text-[44px]">😐</span> Okay
          </motion.button>

          <motion.button
            whileHover={{
              scale: 1.02
            }}
            whileTap={{
              scale: 0.98
            }}
            onClick={() => handleFeelingClick('bad')}
            className={`w-full min-h-[88px] rounded-card shadow-card flex items-center px-8 text-[32px] transition-all duration-200
              ${feeling === 'bad' ? 'border-2 border-primary-blue bg-ice-blue/20 font-bold' : 'bg-white border-2 border-transparent hover:border-light-border'}`}>
            
            <span className="mr-6 text-[44px]">😟</span> Not feeling well
          </motion.button>
        </div>

        {/* AI Feedback Section (Conditional) */}
        <AnimatePresence>
          {appState === 'responded' &&
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -20
            }}
            className="px-10 mb-10">
            
              <div className="bg-white rounded-card shadow-card p-7 border border-light-border/50">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-full bg-ice-blue/30 flex items-center justify-center shrink-0 text-primary-blue">
                    <Bot size={36} />
                  </div>
                  <div>
                    <p className="text-near-black text-[28px] leading-relaxed">
                      {feeling === 'good' &&
                    "That's wonderful to hear, Karen! Keep up the great work. A short walk and some fresh air would be a lovely way to enjoy your day."}
                      {feeling === 'okay' &&
                    "Thanks for sharing, Karen. Some days are just okay, and that's perfectly fine. Make sure to drink water today and take it easy."}
                      {feeling === 'bad' &&
                    "I'm sorry to hear that, Karen. Please take it easy today and rest when you need to. Would you like me to notify your caregiver?"}
                    </p>
                    <div className="mt-6 flex flex-col gap-3">
                      <div className="flex items-center gap-3 text-[22px] text-forest font-bold bg-forest/10 w-fit px-4 py-2 rounded-full">
                        <Check size={24} /> Response recorded
                      </div>
                      <div className="text-[18px] text-warm-gray font-medium">
                        Shared with your caregiver
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          }
        </AnimatePresence>

        {/* Voice Input Section */}
        <div className="px-10 flex flex-col items-center justify-center mb-10 mt-auto">
          <p className="mb-8 text-[24px] text-warm-gray font-semibold">
            {appState === 'listening' ? 'Listening...' : 'Tap to speak'}
          </p>
          <motion.button
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            onClick={handleVoiceClick}
            className={`w-36 h-36 rounded-full flex items-center justify-center mb-10 transition-all shadow-xl
              ${appState === 'listening' ? 'bg-coral text-white scale-110 shadow-coral/40' : 'bg-coral text-white hover:bg-[#d45a3d]'}`}>
            
            {appState === 'listening' ?
            <div className="flex flex-col items-center">
              <MoreHorizontal size={60} className="animate-pulse mb-2" />
              <span className="text-[18px] font-bold">Listening...</span>
            </div> :
            <Mic size={60} />
            }
          </motion.button>

          <button className="flex items-center gap-3 px-8 py-4 border-2 border-sky-blue text-sky-blue rounded-btn font-semibold hover:bg-sky-blue/10 transition-colors">
            <Keyboard size={28} />
            <span className="text-[24px]">Switch to keyboard</span>
          </button>
        </div>

        {/* Additional Info Section */}
        <div className="px-10 mt-auto">
          <div className="bg-ice-blue/30 rounded-card p-6 flex items-center gap-6">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-primary-blue shrink-0 shadow-sm">
              <Pill size={28} />
            </div>
            <div>
              <p className="text-[22px] font-bold text-navy">Next medication</p>
              <p className="text-[22px] text-near-black">2:00 PM — Aspirin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <div className="shrink-0 bg-white shadow-nav relative z-50 rounded-t-[20px]">
        <div className="flex h-[110px] pb-8 px-2">
          <button
            onClick={() => onNavigate?.('assistant')}
            className="flex-1 flex flex-col items-center justify-center gap-2 text-warm-gray hover:text-primary-blue transition-colors relative">
            
            <Bot size={32} />
            <span className="text-[18px] font-medium">Assistant</span>
          </button>

          <button
            onClick={() => onNavigate?.('checkin')}
            className="flex-1 flex flex-col items-center justify-center gap-2 text-primary-blue relative">
            
            <div className="absolute top-0 w-10 h-[4px] bg-primary-blue rounded-full"></div>
            <ClipboardCheck size={32} />
            <span className="text-[18px] font-bold">Check-In</span>
          </button>

          <button
            onClick={() => onNavigate?.('health')}
            className="flex-1 flex flex-col items-center justify-center gap-2 text-warm-gray hover:text-primary-blue transition-colors relative">
            
            <HeartPulse size={32} />
            <span className="text-[18px] font-medium">Health</span>
          </button>

          <button
            onClick={() => onNavigate?.('account')}
            className="flex-1 flex flex-col items-center justify-center gap-2 text-warm-gray hover:text-primary-blue transition-colors relative">
            
            <User size={32} />
            <span className="text-[18px] font-medium">Account</span>
          </button>
        </div>
      </div>
    </div>);

}