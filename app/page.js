'use client';

import { useState, useEffect, useCallback } from 'react';
import Taskbar from '@/components/Taskbar';
import DesktopIcon from '@/components/DesktopIcon';
import Window from '@/components/Window';
import StartMenu from '@/components/StartMenu';

export default function RetroDesktop() {
  const [windows, setWindows] = useState([]);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [isBooting, setIsBooting] = useState(true);
  const [wallpaper, setWallpaper] = useState('default');
  const [theme, setTheme] = useState('teal');

  // Initial windows data
  const initialWindows = [
    {
      id: 'about',
      title: 'About Me.txt',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      x: 100,
      y: 100,
      width: 450,
      height: 400,
      zIndex: 1,
      icon: '📄',
      type: 'text',
      content: {
        type: 'about',
        title: 'Senior Frontend Developer',
        description: 'Creating nostalgic digital experiences with modern web technologies. Specializing in React, Next.js, and creative UI implementations.',
        bio: 'Passionate about retro computing and modern web development. Bringing the charm of Windows 95 to the modern web.',
        techStack: ['Next.js 14', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Node.js'],
        experience: '10+ years in web development'
      }
    },
    {
      id: 'projects',
      title: 'Projects.exe',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      x: 200,
      y: 150,
      width: 600,
      height: 500,
      zIndex: 2,
      icon: '💼',
      type: 'app',
      content: {
        type: 'projects',
        items: [
          {
            name: 'Windows 95 Portfolio',
            description: 'This retro-inspired portfolio with draggable windows',
            tech: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'JavaScript'],
            status: 'Complete',
            year: '2024'
          },
          {
            name: 'E-Commerce Platform',
            description: 'Modern e-commerce with real-time features',
            tech: ['React', 'Node.js', 'MongoDB', 'WebSocket'],
            status: 'In Progress',
            year: '2023'
          },
          {
            name: 'Design System Library',
            description: 'Custom component library with Storybook',
            tech: ['React', 'TypeScript', 'Storybook', 'Styled Components'],
            status: 'Complete',
            year: '2023'
          },
          {
            name: 'AI Chat Application',
            description: 'Real-time chat with AI integration',
            tech: ['Next.js', 'OpenAI API', 'Socket.io', 'PostgreSQL'],
            status: 'Planning',
            year: '2024'
          }
        ]
      }
    },
    {
      id: 'contact',
      title: 'Contact.txt',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      x: 150,
      y: 200,
      width: 400,
      height: 350,
      zIndex: 3,
      icon: '📞',
      type: 'text',
      content: {
        type: 'contact',
        email: 'hello@win95portfolio.com',
        phone: '+880 1234 567890',
        github: 'github.com/retrodev',
        linkedin: 'linkedin.com/in/retrodev',
        twitter: '@retrodev95',
        location: 'Dhaka, Bangladesh'
      }
    },
    {
      id: 'skills',
      title: 'Skills.dat',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      x: 300,
      y: 120,
      width: 500,
      height: 400,
      zIndex: 4,
      icon: '⚡',
      type: 'app',
      content: {
        type: 'skills',
        categories: [
          {
            name: 'Frontend',
            skills: ['React', 'Next.js', 'Vue.js', 'JavaScript', 'TypeScript', 'HTML/CSS']
          },
          {
            name: 'Backend',
            skills: ['Node.js', 'Express', 'Python', 'PostgreSQL', 'MongoDB']
          },
          {
            name: 'Tools',
            skills: ['Git', 'Docker', 'AWS', 'Figma', 'Webpack', 'Vite']
          },
          {
            name: 'Soft Skills',
            skills: ['Team Leadership', 'Project Management', 'Mentoring', 'Agile/Scrum']
          }
        ]
      }
    },
    {
      id: 'mycomputer',
      title: 'My Computer',
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      x: 250,
      y: 180,
      width: 550,
      height: 450,
      zIndex: 5,
      icon: '💻',
      type: 'system',
      content: {
        type: 'computer',
        drives: [
          { name: 'Local Disk (C:)', type: 'System', free: '45.2 GB', total: '120 GB' },
          { name: 'Projects (D:)', type: 'Documents', free: '78.5 GB', total: '200 GB' },
          { name: 'Media (E:)', type: 'Multimedia', free: '150 GB', total: '500 GB' }
        ],
        systemInfo: {
          os: 'Windows 95 Portfolio v1.0',
          processor: 'Virtual Pentium II',
          memory: '256 MB RAM',
          graphics: 'SVGA 16-bit'
        }
      }
    }
  ];

  // Boot animation
  useEffect(() => {
    const bootTimer = setTimeout(() => {
      setIsBooting(false);
      setWindows(initialWindows);
    }, 2000);

    return () => clearTimeout(bootTimer);
  }, []);

  const openWindow = useCallback((id) => {
    setWindows(prev => {
      const maxZIndex = Math.max(...prev.map(w => w.zIndex), 0);
      return prev.map(window => 
        window.id === id 
          ? { 
              ...window, 
              isOpen: true, 
              isMinimized: false,
              zIndex: maxZIndex + 1
            }
          : window
      );
    });
    setStartMenuOpen(false);
  }, []);

  const closeWindow = useCallback((id) => {
    setWindows(prev => prev.map(window => 
      window.id === id ? { ...window, isOpen: false } : window
    ));
  }, []);

  const minimizeWindow = useCallback((id) => {
    setWindows(prev => prev.map(window => 
      window.id === id ? { ...window, isMinimized: true } : window
    ));
  }, []);

  const maximizeWindow = useCallback((id) => {
    setWindows(prev => prev.map(window => 
      window.id === id 
        ? { 
            ...window, 
            isMaximized: !window.isMaximized,
            x: window.isMaximized ? 100 : 0,
            y: window.isMaximized ? 100 : 0,
            width: window.isMaximized ? 450 : window.innerWidth - 4,
            height: window.isMaximized ? 400 : window.innerHeight - 100
          }
        : window
    ));
  }, []);

  const updateWindowPosition = useCallback((id, x, y) => {
    setWindows(prev => prev.map(window => 
      window.id === id ? { ...window, x, y } : window
    ));
  }, []);

  const bringToFront = useCallback((id) => {
    setWindows(prev => {
      const maxZIndex = Math.max(...prev.map(w => w.zIndex));
      return prev.map(window => 
        window.id === id 
          ? { ...window, zIndex: maxZIndex + 1 }
          : window
      );
    });
  }, []);

  const handleIconClick = useCallback((id) => {
    openWindow(id);
  }, [openWindow]);

  const handleStartMenuToggle = useCallback(() => {
    setStartMenuOpen(prev => !prev);
  }, []);

  const handleShutdown = useCallback(() => {
    setIsBooting(true);
    setWindows([]);
    setStartMenuOpen(false);
    
    setTimeout(() => {
      alert('System is shutting down...');
      setIsBooting(false);
      setWindows(initialWindows);
    }, 1500);
  }, []);

  const handleRestart = useCallback(() => {
    setIsBooting(true);
    setWindows([]);
    setStartMenuOpen(false);
    
    setTimeout(() => {
      setIsBooting(false);
      setWindows(initialWindows);
    }, 1500);
  }, []);

  const changeWallpaper = useCallback((wp) => {
    setWallpaper(wp);
  }, []);

  const changeTheme = useCallback((newTheme) => {
    setTheme(newTheme);
  }, []);

  // Handle escape key to close start menu
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setStartMenuOpen(false);
        // Close all dropdown menus
        document.querySelectorAll('.dropdown-menu').forEach(menu => {
          menu.style.display = 'none';
        });
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Handle click outside to close start menu
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (startMenuOpen && !e.target.closest('.start-menu') && !e.target.closest('.start-button')) {
        setStartMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [startMenuOpen]);

  const getBackgroundColor = () => {
    switch(theme) {
      case 'teal': return 'bg-[#008080]';
      case 'blue': return 'bg-[#000080]';
      case 'green': return 'bg-[#008000]';
      case 'purple': return 'bg-[#800080]';
      default: return 'bg-[#008080]';
    }
  };

  if (isBooting) {
    return (
      <div className="w-screen h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-green-400 text-4xl font-bold mb-8">
            Windows 95
          </div>
          <div className="text-white text-xl mb-4">
            Loading portfolio...
          </div>
          <div className="w-64 h-4 bg-gray-800 mx-auto rounded overflow-hidden">
            <div className="h-full bg-green-500 boot-animation" style={{ width: '70%' }}></div>
          </div>
          <div className="text-gray-400 text-sm mt-4">
            Starting MS-DOS...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`relative w-screen h-screen overflow-hidden crt ${getBackgroundColor()}`}
      style={{
        backgroundImage: wallpaper === 'clouds' ? 'url("https://www.transparenttextures.com/patterns/clouds.png")' : 
                        wallpaper === 'matrix' ? 'url("https://www.transparenttextures.com/patterns/crossword.png")' : 'none'
      }}
    >
      {/* Desktop Icons */}
      <div className="p-8">
        <DesktopIcon
          label="My Computer"
          icon="💻"
          onClick={() => handleIconClick('mycomputer')}
          x={50}
          y={50}
        />
        <DesktopIcon
          label="About Me"
          icon="📄"
          onClick={() => handleIconClick('about')}
          x={50}
          y={150}
        />
        <DesktopIcon
          label="Projects"
          icon="💼"
          onClick={() => handleIconClick('projects')}
          x={50}
          y={250}
        />
        <DesktopIcon
          label="Skills"
          icon="⚡"
          onClick={() => handleIconClick('skills')}
          x={50}
          y={350}
        />
        <DesktopIcon
          label="Contact"
          icon="📞"
          onClick={() => handleIconClick('contact')}
          x={50}
          y={450}
        />
        <DesktopIcon
          label="Recycle Bin"
          icon="🗑️"
          onClick={() => alert('Recycle Bin is empty!')}
          x={50}
          y={550}
        />
        <DesktopIcon
          label="Network"
          icon="🌐"
          onClick={() => window.open('https://github.com', '_blank')}
          x={200}
          y={50}
        />
      </div>

      {/* Windows */}
      {windows.map(window => (
        window.isOpen && !window.isMinimized && (
          <Window
            key={window.id}
            window={window}
            onClose={() => closeWindow(window.id)}
            onMinimize={() => minimizeWindow(window.id)}
            onMaximize={() => maximizeWindow(window.id)}
            onDrag={(x, y) => updateWindowPosition(window.id, x, y)}
            onFocus={() => bringToFront(window.id)}
          />
        )
      ))}

      {/* Start Menu */}
      <StartMenu 
        isOpen={startMenuOpen}
        onClose={() => setStartMenuOpen(false)}
        onProgramClick={openWindow}
        onShutdown={handleShutdown}
        onRestart={handleRestart}
        onChangeWallpaper={changeWallpaper}
        onChangeTheme={changeTheme}
        currentWallpaper={wallpaper}
        currentTheme={theme}
        programs={windows}
      />

      {/* Taskbar */}
      <Taskbar 
        windows={windows.filter(w => w.isOpen)}
        onWindowClick={(id) => {
          const window = windows.find(w => w.id === id);
          if (window?.isMinimized) {
            setWindows(prev => prev.map(w => 
              w.id === id ? { ...w, isMinimized: false } : w
            ));
          }
          bringToFront(id);
        }}
        onStartClick={handleStartMenuToggle}
        isStartMenuOpen={startMenuOpen}
      />
    </div>
  );
}