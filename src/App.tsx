import React, { useState } from 'react';
import { DailyCheckIn } from './components/DailyCheckIn';
import { AIAssistant } from './components/AIAssistant';
import { Healthcare } from './components/Healthcare';
import { Account } from './components/Account';
type Page = 'assistant' | 'checkin' | 'health' | 'account';
export function App() {
  const [currentPage, setCurrentPage] = useState<Page>('assistant');
  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white font-sans" style={{ padding: '24px', boxSizing: 'border-box' }}>
      {/* iPad Pro 11" Frame */}
      <div
        className="relative w-[834px] h-[1194px] rounded-[36px] bg-[#1a1a1a] p-[16px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4),0_30px_60px_-30px_rgba(0,0,0,0.5)] ring-1 ring-[#2a2a2a]"
        style={{
          transformOrigin: 'top center',
          transform: 'scale(var(--ipad-scale, 1))',
          flexShrink: 0,
        }}
        ref={(el) => {
          if (!el) return;
          const update = () => {
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const scaleX = (vw - 48) / 834;
            const scaleY = (vh - 48) / 1194;
            const scale = Math.min(scaleX, scaleY, 1);
            el.style.setProperty('--ipad-scale', String(scale));
            el.style.transform = `scale(${scale})`;
            el.style.marginBottom = `${(1194 * scale) - 1194}px`;
          };
          update();
          window.addEventListener('resize', update);
        }}
      >
        {/* Side button — right (power) */}
        <div className="absolute right-[-3px] top-[180px] w-[3px] h-[80px] bg-[#2a2a2a] rounded-r-sm"></div>

        {/* Side buttons — top right (volume) */}
        <div className="absolute top-[-3px] right-[200px] h-[3px] w-[64px] bg-[#2a2a2a] rounded-t-sm"></div>
        <div className="absolute top-[-3px] right-[280px] h-[3px] w-[64px] bg-[#2a2a2a] rounded-t-sm"></div>

        {/* Screen bezel */}
        <div className="w-full h-full rounded-[22px] overflow-hidden bg-black relative">
          {/* Front camera (centered top) */}
          <div className="absolute top-[10px] left-1/2 -translate-x-1/2 w-[8px] h-[8px] bg-[#1a1a2e] rounded-full z-[100] ring-1 ring-[#333]"></div>

          {/* App Content */}
          <div className="w-full h-full overflow-hidden flex flex-col">
            {currentPage === 'checkin' &&
            <DailyCheckIn onNavigate={handleNavigate} />
            }
            {currentPage === 'assistant' &&
            <AIAssistant onNavigate={handleNavigate} />
            }
            {currentPage === 'health' &&
            <Healthcare onNavigate={handleNavigate} />
            }
            {currentPage === 'account' &&
            <Account onNavigate={handleNavigate} />
            }
          </div>

          {/* Home indicator */}
          <div className="absolute bottom-[8px] left-1/2 -translate-x-1/2 w-[180px] h-[5px] bg-white/30 rounded-full z-[100]"></div>
        </div>
      </div>
    </div>);

}