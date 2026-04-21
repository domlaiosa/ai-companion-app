import React, { useEffect, useState, useRef } from 'react';
import {
  Mic,
  Bot,
  ClipboardCheck,
  HeartPulse,
  User,
  RotateCcw,
  MoreHorizontal,
  Keyboard,
  Send,
  Check,
  X } from
'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
type ScreenState = 'idle' | 'listening' | 'conversation';
type Message = {
  id: string;
  role: 'ai' | 'user';
  text: string;
};
export function AIAssistant({
  onNavigate


}: {onNavigate?: (page: string) => void;}) {
  const [screenState, setScreenState] = useState<ScreenState>('idle');
  const [isTypingMode, setIsTypingMode] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const initialMessages: Message[] = [
  {
    id: '1',
    role: 'ai',
    text: 'Hello Karen'
  }];

  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages, showConfirmation]);
  useEffect(() => {
    if (screenState === 'listening') {
      const timer = setTimeout(() => {
        setScreenState('conversation');
        setMessages([
        ...initialMessages,
        {
          id: '2',
          role: 'user',
          text: 'Hello, I have been feeling a bit dizzy....'
        }]
        );
        setTimeout(() => setShowConfirmation(true), 800);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [screenState]);
  const handleMicClick = () => {
    if (screenState === 'idle' || screenState === 'conversation') {
      setScreenState('listening');
      setShowConfirmation(false);
    } else {
      setScreenState('idle');
    }
  };
  const handleSendText = () => {
    if (!inputText.trim()) return;
    setScreenState('conversation');
    setMessages([
    ...messages,
    {
      id: Date.now().toString(),
      role: 'user',
      text: inputText
    }]
    );
    setInputText('');
    setTimeout(() => {
      setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        role: 'ai',
        text: 'I understand. I have noted that in your log.'
      }]
      );
    }, 1000);
  };
  const handleConfirm = (isCorrect: boolean) => {
    setShowConfirmation(false);
    if (isCorrect) {
      setMessages((prev) => [
      ...prev,
      {
        id: '3',
        role: 'ai',
        text: 'I understand, Karen. Dizziness can have many causes. Would you like me to note this in your health log, or would you like to speak with your caregiver?'
      }]
      );
    } else {
      setMessages((prev) => [
      ...prev,
      {
        id: '3',
        role: 'ai',
        text: "I apologize. Let's try that again. What would you like to say?"
      }]
      );
    }
  };
  const resetState = () => {
    setScreenState('idle');
    setMessages(initialMessages);
    setShowConfirmation(false);
    setIsTypingMode(false);
    setInputText('');
  };
  return (
    <div className="h-full w-full bg-app-bg font-sans text-near-black flex flex-col relative overflow-hidden">
      {/* Header */}
      <div
        className={`bg-navy text-white px-10 pt-14 pb-8 rounded-b-[24px] shadow-md z-10 transition-all duration-300 ${screenState === 'conversation' ? 'pb-6 mb-3' : 'mb-8'}`}>
        
        <div className="flex justify-between items-center">
          <h1 className="text-[44px] font-bold leading-[1.3]">AI Companion</h1>
          {screenState !== 'idle' &&
          <button
            onClick={resetState}
            className="text-ice-blue hover:text-white p-3 flex items-center gap-3 text-[22px] font-medium transition-colors rounded-full hover:bg-white/10">
            
              <RotateCcw size={24} /> Start over
            </button>
          }
        </div>
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto flex flex-col relative">
        {/* IDLE / LISTENING STATE */}
        <AnimatePresence mode="wait">
          {(screenState === 'idle' || screenState === 'listening') &&
          <motion.div
            key="idle-state"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0,
              y: -20
            }}
            className="flex-1 flex flex-col items-center justify-center p-10">
            
              <div className="w-full mb-16">
                <div className="bg-white rounded-card shadow-card p-12 text-center border border-light-border/30">
                  <h2 className="text-[44px] font-bold text-navy mb-3">
                    Hello Karen
                  </h2>
                  <p className="text-[32px] text-warm-gray">How can I help?</p>
                </div>
              </div>

              <div className="w-full flex flex-col items-center">
                {!isTypingMode ?
              <>
                    <p className="mb-8 text-[24px] text-warm-gray font-semibold">
                      Tap to speak
                    </p>
                    <motion.button
                  whileHover={{
                    scale: 1.05
                  }}
                  whileTap={{
                    scale: 0.95
                  }}
                  onClick={handleMicClick}
                  className={`w-36 h-36 rounded-full flex items-center justify-center mb-10 transition-all shadow-xl
                        ${screenState === 'listening' ? 'bg-coral text-white scale-110 shadow-coral/40' : 'bg-coral text-white hover:bg-[#d45a3d]'}`}>
                  
                      {screenState === 'listening' ?
                  <div className="flex flex-col items-center">
                          <MoreHorizontal
                      size={60}
                      className="animate-pulse mb-2" />
                    
                          <span className="text-[18px] font-bold">
                            Listening...
                          </span>
                        </div> :

                  <Mic size={60} />
                  }
                    </motion.button>

                    <button
                  onClick={() => setIsTypingMode(true)}
                  className="flex items-center gap-3 px-8 py-4 border-2 border-sky-blue text-sky-blue rounded-btn font-semibold hover:bg-sky-blue/10 transition-colors">
                  
                      <Keyboard size={28} />
                      <span className="text-[24px]">Switch to keyboard</span>
                    </button>
                  </> :

              <div className="w-full flex flex-col gap-6">
                    <div className="flex gap-3">
                      <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 border-2 border-light-border rounded-btn p-5 bg-white focus:outline-none focus:border-primary-blue text-[24px]"
                    onKeyDown={(e) => e.key === 'Enter' && handleSendText()} />
                  
                      <button
                    onClick={handleSendText}
                    className="px-8 bg-navy text-white rounded-btn hover:bg-[#153a52] flex items-center justify-center transition-colors">
                    
                        <Send size={32} />
                      </button>
                    </div>
                    <button
                  onClick={() => setIsTypingMode(false)}
                  className="text-[24px] text-sky-blue font-semibold hover:text-primary-blue self-center mt-3 transition-colors">
                  
                      Switch to voice
                    </button>
                  </div>
              }
              </div>
            </motion.div>
          }

          {/* CONVERSATION STATE */}
          {screenState === 'conversation' &&
          <motion.div
            key="conversation-state"
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            className="flex-1 flex flex-col p-10">
            
              <div className="flex-1 flex flex-col gap-8 mb-8">
                {messages.map((msg) =>
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.95
                }}
                animate={{
                  opacity: 1,
                  scale: 1
                }}
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                
                    {msg.role === 'ai' &&
                <div className="w-14 h-14 rounded-full bg-ice-blue/50 flex items-center justify-center text-primary-blue shrink-0 mr-4 mt-1 shadow-sm">
                        <Bot size={28} />
                      </div>
                }
                    <div
                  className={`max-w-[85%] p-6 text-[28px] leading-relaxed shadow-sm
                        ${msg.role === 'user' ? 'bg-primary-blue text-white rounded-[24px] rounded-br-sm' : 'bg-white text-near-black rounded-[24px] rounded-tl-sm border border-light-border/30'}`}>
                  
                      {msg.text}
                    </div>
                  </motion.div>
              )}

                {/* Read-Back Confirmation Step */}
                <AnimatePresence>
                  {showConfirmation &&
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.95
                  }}
                  className="mt-3 bg-white rounded-card shadow-card p-7 border border-light-border/50">
                  
                      <p className="text-[24px] font-semibold mb-6 flex items-start gap-4 text-navy">
                        <Bot
                      size={32}
                      className="shrink-0 mt-1 text-primary-blue" />
                    
                        <span>
                          I heard you say:{' '}
                          <span className="text-near-black italic">
                            "I have been feeling a bit dizzy."
                          </span>{' '}
                          Is that correct?
                        </span>
                      </p>
                      <div className="flex flex-col gap-4">
                        <button
                      onClick={() => handleConfirm(true)}
                      className="w-full py-5 bg-forest text-white rounded-btn font-bold text-[24px] hover:bg-[#23533e] flex items-center justify-center gap-3 transition-colors shadow-sm">
                      
                          <Check size={28} /> Yes, that is correct
                        </button>
                        <button
                      onClick={() => handleConfirm(false)}
                      className="w-full py-5 border-2 border-sky-blue text-sky-blue rounded-btn font-bold text-[24px] hover:bg-sky-blue/10 flex items-center justify-center gap-3 transition-colors">
                      
                          <X size={28} /> No, let me try again
                        </button>
                      </div>
                    </motion.div>
                }
                </AnimatePresence>
                <div ref={messagesEndRef} />
              </div>

              {/* Input area for conversation mode */}
              <div className="mt-auto pt-6 bg-app-bg sticky bottom-0">
                {!isTypingMode ?
              <div className="flex items-center gap-6 bg-white p-4 rounded-full shadow-card border border-light-border/30">
                    <button
                  onClick={handleMicClick}
                  className="w-16 h-16 rounded-full bg-coral text-white hover:bg-[#d45a3d] flex items-center justify-center shrink-0 shadow-sm transition-colors">
                  
                      <Mic size={32} />
                    </button>
                    <div className="flex-1 text-[24px] text-warm-gray font-medium px-3">
                      Tap to speak...
                    </div>
                    <button
                  onClick={() => setIsTypingMode(true)}
                  className="p-4 text-sky-blue hover:bg-sky-blue/10 rounded-full transition-colors mr-2">
                  
                      <Keyboard size={32} />
                    </button>
                  </div> :

              <div className="flex gap-3">
                    <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type message..."
                  className="flex-1 border-2 border-light-border rounded-btn p-5 bg-white focus:outline-none focus:border-primary-blue text-[24px] shadow-sm"
                  onKeyDown={(e) => e.key === 'Enter' && handleSendText()} />
                
                    <button
                  onClick={handleSendText}
                  className="px-6 bg-navy text-white rounded-btn hover:bg-[#153a52] flex items-center justify-center transition-colors shadow-sm">
                  
                      <Send size={32} />
                    </button>
                    <button
                  onClick={() => setIsTypingMode(false)}
                  className="p-5 text-sky-blue hover:bg-sky-blue/10 rounded-btn transition-colors">
                  
                      <Mic size={32} />
                    </button>
                  </div>
              }
              </div>
            </motion.div>
          }
        </AnimatePresence>
      </div>

      {/* Bottom Navigation Bar */}
      <div className="shrink-0 bg-white shadow-nav relative z-50 rounded-t-[20px]">
        <div className="flex h-[110px] pb-8 px-2">
          <button
            onClick={() => onNavigate?.('assistant')}
            className="flex-1 flex flex-col items-center justify-center gap-2 text-primary-blue relative">
            
            <div className="absolute top-0 w-10 h-[4px] bg-primary-blue rounded-full"></div>
            <Bot size={32} />
            <span className="text-[18px] font-bold">Assistant</span>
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
            className="flex-1 flex flex-col items-center justify-center gap-2 text-warm-gray hover:text-primary-blue transition-colors relative">
            
            <User size={32} />
            <span className="text-[18px] font-medium">Account</span>
          </button>
        </div>
      </div>
    </div>);

}