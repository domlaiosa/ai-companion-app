import React, { useState } from 'react';
import {
  Mic,
  Bot,
  ClipboardCheck,
  HeartPulse,
  User,
  Settings,
  Bell,
  Eye,
  Volume2,
  Type,
  History,
  ChevronRight,
  ShieldCheck,
  X,
  UserPlus,
  UserMinus } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export function Account({
  onNavigate


}: {onNavigate?: (page: string) => void;}) {
  const [showCaregiverModal, setShowCaregiverModal] = useState(false);
  const [voiceAssistance, setVoiceAssistance] = useState(true);
  return (
    <div className="h-full w-full bg-app-bg font-sans text-near-black flex flex-col relative overflow-hidden">
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto flex flex-col pb-8">
        {/* Header Section */}
        <div className="bg-navy text-white px-10 pt-14 pb-8 rounded-b-[24px] shadow-md mb-8">
          <h1 className="text-[44px] font-bold leading-[1.3]">Account</h1>
          <p className="text-[22px] text-ice-blue mt-1">
            Your settings and preferences
          </p>
        </div>

        {/* Quick AI Access Section */}
        <div className="px-10 mb-8">
          <motion.button
            whileHover={{
              scale: 1.02
            }}
            whileTap={{
              scale: 0.98
            }}
            className="w-full min-h-[80px] bg-coral text-white rounded-btn shadow-md flex items-center justify-between px-8 transition-colors hover:bg-[#d45a3d]">
            
            <span className="font-bold text-[24px]">
              Ask AI for help with settings
            </span>
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <Mic size={32} />
            </div>
          </motion.button>
        </div>

        {/* Profile Section */}
        <div className="px-10 mb-10">
          <div className="bg-white rounded-card shadow-card p-8 flex flex-col items-center gap-6 border border-light-border/30">
            <div className="w-32 h-32 rounded-full bg-ice-blue/30 flex items-center justify-center border-4 border-white shadow-sm">
              <User size={64} className="text-primary-blue" />
            </div>
            <div className="text-center">
              <h2 className="text-[36px] font-bold text-navy">Karen Smith</h2>
              <p className="text-[22px] text-warm-gray mt-1">
                karen.smith@example.com
              </p>
            </div>
            <button className="mt-3 px-10 py-4 border-2 border-sky-blue text-sky-blue rounded-btn font-semibold hover:bg-sky-blue/10 transition-colors text-[24px]">
              Edit profile
            </button>
          </div>
        </div>

        {/* Caregiver Access Section */}
        <div className="px-10 mb-10">
          <h2 className="text-[28px] font-bold mb-6 flex items-center gap-3 text-navy">
            <ShieldCheck size={32} className="text-forest" /> Caregiver
          </h2>
          <div className="bg-white rounded-card shadow-card p-7 border border-light-border/30 flex flex-col gap-6">
            <div className="bg-ice-blue/20 rounded-lg p-5">
              <p className="text-[18px] text-primary-blue uppercase tracking-wider font-bold mb-2">
                Connected to
              </p>
              <p className="font-bold text-[30px] text-navy">
                David Smith (Son)
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <button
                onClick={() => setShowCaregiverModal(true)}
                className="w-full py-5 bg-navy text-white rounded-btn font-bold text-[24px] hover:bg-[#153a52] transition-colors shadow-sm">
                
                Manage caregiver access
              </button>
              <button className="w-full py-5 border-2 border-sky-blue text-sky-blue rounded-btn font-bold text-[24px] hover:bg-sky-blue/10 transition-colors">
                Add or remove caregiver
              </button>
            </div>
          </div>
        </div>

        {/* Accessibility / Simplicity Controls */}
        <div className="px-10 mb-10">
          <h2 className="text-[28px] font-bold mb-6 flex items-center gap-3 text-navy">
            <Eye size={32} className="text-primary-blue" /> Accessibility
          </h2>
          <div className="bg-white rounded-card shadow-card border border-light-border/30 overflow-hidden flex flex-col">
            <button className="w-full min-h-[88px] flex items-center justify-between px-7 hover:bg-app-bg transition-colors border-b border-light-border/50">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-ice-blue/30 flex items-center justify-center text-primary-blue">
                  <Type size={28} />
                </div>
                <span className="font-bold text-[28px] text-near-black">
                  Text size
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[24px] text-warm-gray font-medium">
                  Large
                </span>
                <ChevronRight size={28} className="text-warm-gray" />
              </div>
            </button>

            <button
              onClick={() => setVoiceAssistance(!voiceAssistance)}
              className="w-full min-h-[88px] flex items-center justify-between px-7 hover:bg-app-bg transition-colors">
              
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-ice-blue/30 flex items-center justify-center text-primary-blue">
                  <Volume2 size={28} />
                </div>
                <span className="font-bold text-[28px] text-near-black">
                  Voice assistance
                </span>
              </div>
              <div
                className={`w-18 h-10 rounded-full flex items-center px-1 transition-colors duration-300 ${voiceAssistance ? 'bg-primary-blue' : 'bg-light-border'}`}>
                
                <motion.div
                  layout
                  className="w-8 h-8 rounded-full bg-white shadow-sm"
                  animate={{
                    x: voiceAssistance ? 32 : 0
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 30
                  }} />
                
              </div>
            </button>
          </div>
        </div>

        {/* Settings Section */}
        <div className="px-10 mb-10">
          <h2 className="text-[28px] font-bold mb-6 flex items-center gap-3 text-navy">
            <Settings size={32} className="text-primary-blue" /> Settings
          </h2>
          <div className="bg-white rounded-card shadow-card border border-light-border/30 overflow-hidden flex flex-col">
            <button className="w-full min-h-[88px] flex items-center justify-between px-7 hover:bg-app-bg transition-colors border-b border-light-border/50">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-app-bg flex items-center justify-center text-warm-gray">
                  <Bell size={28} />
                </div>
                <span className="font-bold text-[28px] text-near-black">
                  Notifications
                </span>
              </div>
              <ChevronRight size={32} className="text-warm-gray" />
            </button>
            <button className="w-full min-h-[88px] flex items-center justify-between px-7 hover:bg-app-bg transition-colors">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-app-bg flex items-center justify-center text-warm-gray">
                  <Mic size={28} />
                </div>
                <span className="font-bold text-[28px] text-near-black">
                  Voice settings
                </span>
              </div>
              <ChevronRight size={32} className="text-warm-gray" />
            </button>
          </div>
        </div>

        {/* History / Activity */}
        <div className="px-10 pb-8">
          <h2 className="text-[24px] font-bold mb-4 text-warm-gray pl-2">
            Recent activity
          </h2>
          <div className="bg-ice-blue/30 rounded-card p-7 border border-ice-blue/50">
            <div className="flex items-start gap-4">
              <div className="w-3 h-3 rounded-full bg-primary-blue mt-3 shrink-0"></div>
              <div>
                <p className="text-[24px] font-medium text-near-black">
                  Viewed medication info
                </p>
                <p className="text-[18px] text-warm-gray mt-2">
                  Today, 9:30 AM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Caregiver Management Modal */}
      <AnimatePresence>
        {showCaregiverModal &&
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
            onClick={() => setShowCaregiverModal(false)} />
          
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
            className="absolute bottom-0 w-full bg-white rounded-t-[24px] shadow-overlay p-8 z-50 flex flex-col max-h-[90vh]">
            
              <div className="flex justify-between items-start mb-8 shrink-0">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-forest/10 flex items-center justify-center text-forest">
                    <ShieldCheck size={36} />
                  </div>
                  <h3 className="font-bold text-[32px] text-navy">
                    Manage Caregiver
                  </h3>
                </div>
                <button
                onClick={() => setShowCaregiverModal(false)}
                className="w-12 h-12 rounded-full bg-app-bg flex items-center justify-center text-warm-gray hover:bg-light-border hover:text-near-black transition-colors">
                
                  <X size={28} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto pb-6">
                <div className="bg-app-bg rounded-xl p-7 mb-8 border border-light-border/50">
                  <p className="text-[30px] font-bold text-navy mb-2">
                    David Smith (Son)
                  </p>
                  <p className="text-[22px] text-warm-gray mb-8">
                    Connected since Oct 2023
                  </p>

                  <div className="space-y-8">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[24px] text-near-black">
                        Can view health info
                      </span>
                      <div className="w-18 h-10 rounded-full bg-primary-blue flex items-center px-1">
                        <div className="w-8 h-8 rounded-full bg-white shadow-sm translate-x-8"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[24px] text-near-black">
                        Can manage settings
                      </span>
                      <div className="w-18 h-10 rounded-full bg-light-border flex items-center px-1">
                        <div className="w-8 h-8 rounded-full bg-white shadow-sm"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4 mt-auto">
                  <button className="w-full py-5 bg-navy text-white rounded-btn font-bold text-[24px] hover:bg-[#153a52] flex items-center justify-center gap-3 transition-colors shadow-md">
                    <UserPlus size={32} /> Add another caregiver
                  </button>
                  <button className="w-full py-5 border-2 border-sky-blue text-sky-blue rounded-btn font-bold text-[24px] hover:bg-sky-blue/10 flex items-center justify-center gap-3 transition-colors">
                    <UserMinus size={32} /> Remove David Smith
                  </button>
                </div>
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
            className="flex-1 flex flex-col items-center justify-center gap-2 text-warm-gray hover:text-primary-blue transition-colors relative">
            
            <HeartPulse size={32} />
            <span className="text-[18px] font-medium">Health</span>
          </button>

          <button
            onClick={() => onNavigate?.('account')}
            className="flex-1 flex flex-col items-center justify-center gap-2 text-primary-blue relative">
            
            <div className="absolute top-0 w-10 h-[4px] bg-primary-blue rounded-full"></div>
            <User size={32} />
            <span className="text-[18px] font-bold">Account</span>
          </button>
        </div>
      </div>
    </div>);

}