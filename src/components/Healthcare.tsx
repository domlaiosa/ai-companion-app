import React, { useState } from 'react';
import {
  Mic,
  Bot,
  ClipboardCheck,
  HeartPulse,
  User,
  Calendar,
  Pill,
  FileText,
  History,
  ChevronRight,
  X } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export function Healthcare({
  onNavigate


}: {onNavigate?: (page: string) => void;}) {
  const [showAIOverlay, setShowAIOverlay] = useState(false);
  return (
    <div className="h-full w-full bg-app-bg font-sans text-near-black flex flex-col relative overflow-hidden">
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto flex flex-col pb-8">
        {/* Header Section */}
        <div className="bg-navy text-white px-10 pt-14 pb-8 rounded-b-[24px] shadow-md mb-8">
          <h1 className="text-[44px] font-bold leading-[1.3]">Healthcare</h1>
          <p className="text-[22px] text-ice-blue mt-1">
            Your health information in one place
          </p>
        </div>

        {/* Quick AI Access Section */}
        <div className="px-10 mb-10">
          <motion.button
            whileHover={{
              scale: 1.02
            }}
            whileTap={{
              scale: 0.98
            }}
            onClick={() => setShowAIOverlay(true)}
            className="w-full min-h-[80px] bg-coral text-white rounded-btn shadow-md flex items-center justify-between px-8 transition-colors hover:bg-[#d45a3d]">
            
            <span className="font-bold text-[28px]">
              Ask AI about my health
            </span>
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
              <Mic size={32} />
            </div>
          </motion.button>
        </div>

        {/* Upcoming Appointments Section */}
        <div className="px-10 mb-10">
          <h2 className="text-[28px] font-bold mb-6 flex items-center gap-3 text-navy">
            <Calendar size={32} className="text-primary-blue" /> Upcoming
            Appointments
          </h2>
          <div className="bg-white rounded-card shadow-card p-7 border border-light-border/30 flex flex-col gap-6">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-ice-blue/30 flex items-center justify-center text-primary-blue shrink-0">
                <Calendar size={32} />
              </div>
              <div>
                <p className="font-bold text-[28px] text-near-black">
                  Dr. Smith
                </p>
                <p className="text-[22px] text-warm-gray font-medium">
                  Cardiology
                </p>
                <p className="text-[24px] text-primary-blue font-semibold mt-2">
                  Tomorrow, 10:00 AM
                </p>
              </div>
            </div>
            <button className="w-full py-4 border-2 border-sky-blue text-sky-blue rounded-btn font-semibold hover:bg-sky-blue/10 transition-colors flex items-center justify-center gap-3 text-[24px]">
              View details <ChevronRight size={28} />
            </button>
          </div>
        </div>

        {/* Medications Section */}
        <div className="px-10 mb-10">
          <h2 className="text-[28px] font-bold mb-6 flex items-center gap-3 text-navy">
            <Pill size={32} className="text-primary-blue" /> Medications
          </h2>
          <div className="flex flex-col gap-6">
            <div className="bg-white rounded-card shadow-card p-7 border border-light-border/30">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-ice-blue/30 flex items-center justify-center text-primary-blue shrink-0">
                    <Pill size={28} />
                  </div>
                  <div>
                    <p className="font-bold text-[28px] text-near-black">
                      Lisinopril
                    </p>
                    <p className="text-[22px] text-warm-gray font-medium">
                      10mg — Take 1 daily
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-ice-blue/20 rounded-lg p-4 flex justify-between items-center">
                <p className="text-[18px] font-bold uppercase tracking-wider text-primary-blue">
                  Next Dose
                </p>
                <p className="font-bold text-[24px] text-navy">8:00 AM</p>
              </div>
            </div>

            <div className="bg-white rounded-card shadow-card p-7 border border-light-border/30">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-ice-blue/30 flex items-center justify-center text-primary-blue shrink-0">
                    <Pill size={28} />
                  </div>
                  <div>
                    <p className="font-bold text-[28px] text-near-black">
                      Aspirin
                    </p>
                    <p className="text-[22px] text-warm-gray font-medium">
                      81mg — Take 1 daily
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-ice-blue/20 rounded-lg p-4 flex justify-between items-center">
                <p className="text-[18px] font-bold uppercase tracking-wider text-primary-blue">
                  Next Dose
                </p>
                <p className="font-bold text-[24px] text-navy">2:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Doctor Information / Visit Summary */}
        <div className="px-10 mb-10">
          <h2 className="text-[28px] font-bold mb-6 flex items-center gap-3 text-navy">
            <FileText size={32} className="text-primary-blue" /> Recent Visit
          </h2>
          <div className="bg-white rounded-card shadow-card p-7 border border-light-border/30">
            <p className="font-bold text-[24px] text-navy mb-3">
              Oct 12 — Dr. Smith
            </p>
            <p className="text-[24px] text-near-black leading-relaxed mb-6 bg-app-bg p-5 rounded-lg border border-light-border/50">
              "Doctor recommends rest and hydration. Blood pressure is stable."
            </p>
            <button className="text-[22px] font-semibold text-sky-blue hover:text-primary-blue transition-colors flex items-center gap-2">
              View full summary <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Medical History */}
        <div className="px-10 pb-8">
          <motion.button
            whileHover={{
              scale: 1.01
            }}
            whileTap={{
              scale: 0.99
            }}
            className="w-full bg-ice-blue/30 rounded-card p-7 flex items-center justify-between hover:bg-ice-blue/40 transition-colors border border-ice-blue/50">
            
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-primary-blue shadow-sm">
                <History size={28} />
              </div>
              <p className="font-bold text-[24px] text-navy">
                Past records available
              </p>
            </div>
            <ChevronRight size={32} className="text-primary-blue" />
          </motion.button>
        </div>
      </div>

      {/* AI Overlay (Modal) */}
      <AnimatePresence>
        {showAIOverlay &&
        <>
            <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            className="absolute inset-0 bg-near-black/40 backdrop-blur-sm z-40"
            onClick={() => setShowAIOverlay(false)} />
          
            <motion.div
            initial={{
              y: '100%'
            }}
            animate={{
              y: 0
            }}
            exit={{
              y: '100%'
            }}
            transition={{
              type: 'spring',
              damping: 25,
              stiffness: 200
            }}
            className="absolute bottom-0 w-full bg-white rounded-t-[24px] shadow-overlay p-8 z-50 flex flex-col max-h-[85vh]">
            
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-ice-blue/30 flex items-center justify-center text-primary-blue">
                    <Bot size={36} />
                  </div>
                  <h3 className="font-bold text-[32px] text-navy">
                    AI Health Assistant
                  </h3>
                </div>
                <button
                onClick={() => setShowAIOverlay(false)}
                className="w-12 h-12 rounded-full bg-app-bg flex items-center justify-center text-warm-gray hover:bg-light-border hover:text-near-black transition-colors">
                
                  <X size={28} />
                </button>
              </div>

              <div className="bg-app-bg rounded-xl p-7 mb-8 border border-light-border/50">
                <p className="text-[28px] leading-relaxed text-near-black">
                  "You have two medications scheduled for today. Your next dose
                  is Aspirin at 2:00 PM. Would you like me to set a reminder?"
                </p>
              </div>

              <div className="flex flex-col gap-4 mt-auto">
                <button className="w-full py-5 bg-navy text-white rounded-btn font-bold text-[24px] hover:bg-[#153a52] transition-colors shadow-md">
                  Yes, set reminder
                </button>
                <button
                onClick={() => setShowAIOverlay(false)}
                className="w-full py-5 border-2 border-sky-blue text-sky-blue rounded-btn font-bold text-[24px] hover:bg-sky-blue/10 transition-colors">
                
                  No, thank you
                </button>
              </div>
            </motion.div>
          </>
        }
      </AnimatePresence>

      {/* Bottom Navigation Bar */}
      <div className="shrink-0 bg-white shadow-nav relative z-30 rounded-t-[20px]">
        <div className="flex h-[110px] pb-8 px-2">
          <button
            onClick={() => onNavigate?.('assistant')}
            className="flex-1 flex flex-col items-center justify-center gap-2 text-warm-gray hover:text-primary-blue transition-colors relative">
            
            <Bot size={32} />
            <span className="text-[18px] font-medium">Assistant</span>
          </button>

          <button
            onClick={() => onNavigate?.('checkin')}
            className="flex-1 flex flex-col items-center justify-center gap-2 text-warm-gray hover:text-primary-blue transition-colors relative">
            
            <ClipboardCheck size={32} />
            <span className="text-[18px] font-medium">Check-In</span>
          </button>

          <button
            onClick={() => onNavigate?.('health')}
            className="flex-1 flex flex-col items-center justify-center gap-2 text-primary-blue relative">
            
            <div className="absolute top-0 w-10 h-[4px] bg-primary-blue rounded-full"></div>
            <HeartPulse size={32} />
            <span className="text-[18px] font-bold">Health</span>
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