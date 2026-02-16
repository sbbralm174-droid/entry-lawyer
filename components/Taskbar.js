'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';

const Taskbar = ({ windows, onWindowClick, onStartClick, isStartMenuOpen }) => {
  const [time, setTime] = useState(new Date());
  const [showClock, setShowClock] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const openWindows = windows.filter(w => w.isOpen);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-gray-400 to-gray-300 border-t-white border-t-2 flex items-center px-1 z-50 shadow-lg">
      {/* Start Button */}
      <button
        onClick={onStartClick}
        className={`start-button h-10 px-5 flex items-center gap-3 border-t-white border-l-white border-b-gray-800 border-r-gray-800 border-2 bg-gradient-to-b from-gray-300 to-gray-400 hover:from-gray-400 hover:to-gray-500 active:button-pressed transition-all ${isStartMenuOpen ? 'button-pressed' : ''}`}
      >
        <div className="w-6 h-6 bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center">
          <span className="text-white font-bold text-sm">95</span>
        </div>
        <span className="font-bold text-sm">Start</span>
      </button>

      {/* Divider */}
      <div className="h-6 w-px bg-gray-800 mx-2"></div>

      {/* Quick Launch Icons */}
      <div className="flex items-center gap-1">
        <button className="w-8 h-8 flex items-center justify-center border-t-white border-l-white border-b-gray-800 border-r-gray-800 border hover:bg-gray-400 active:button-pressed">
          <span className="text-lg">🌐</span>
        </button>
        <button className="w-8 h-8 flex items-center justify-center border-t-white border-l-white border-b-gray-800 border-r-gray-800 border hover:bg-gray-400 active:button-pressed">
          <span className="text-lg">📧</span>
        </button>
        <button className="w-8 h-8 flex items-center justify-center border-t-white border-l-white border-b-gray-800 border-r-gray-800 border hover:bg-gray-400 active:button-pressed">
          <span className="text-lg">🎵</span>
        </button>
      </div>

      {/* Divider */}
      <div className="h-6 w-px bg-gray-800 mx-2"></div>

      {/* Open Windows */}
      <div className="flex-1 flex items-center gap-1 mx-2 overflow-x-auto">
        {openWindows.map(window => (
          <button
            key={window.id}
            onClick={() => onWindowClick(window.id)}
            className="px-4 py-2 h-8 flex items-center gap-2 border-t-white border-l-white border-b-gray-800 border-r-gray-800 border bg-gradient-to-b from-gray-300 to-gray-400 hover:from-gray-400 hover:to-gray-500 active:button-pressed whitespace-nowrap min-w-fit"
          >
            <span className="text-sm">{window.icon}</span>
            <span className="text-sm font-medium">{window.title}</span>
            {window.isMinimized && <span className="text-xs text-gray-500">(Minimized)</span>}
          </button>
        ))}
      </div>

      {/* System Tray */}
      <div className="flex items-center h-full border-t-gray-800 border-l-gray-800 border-b-white border-r-white border-2 bg-gray-300">
        <div className="px-3 h-full flex items-center border-r border-gray-400">
          <span className="text-sm">
            EN
          </span>
        </div>
        <div className="px-3 h-full flex items-center border-r border-gray-400">
          <span className="text-lg">🔊</span>
        </div>
        <div className="px-3 h-full flex items-center border-r border-gray-400">
          <span className="text-lg">📶</span>
        </div>
        <button 
          className="px-4 h-full flex items-center border-t-gray-800 border-l-gray-800 border-b-white border-r-white border hover:bg-gray-400 active:button-pressed"
          onClick={() => setShowClock(!showClock)}
        >
          {showClock && (
            <span className="text-sm font-medium">
              {format(time, 'h:mm aa')}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default Taskbar;