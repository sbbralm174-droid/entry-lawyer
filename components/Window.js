'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

const Window = ({ window, onClose, onMinimize, onMaximize, onDrag, onFocus }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [showFileMenu, setShowFileMenu] = useState(false);
  const [showEditMenu, setShowEditMenu] = useState(false);
  const [showViewMenu, setShowViewMenu] = useState(false);
  const [showHelpMenu, setShowHelpMenu] = useState(false);
  const [content, setContent] = useState('');
  
  const dragStart = useRef({ x: 0, y: 0 });
  const resizeStart = useRef({ x: 0, y: 0, width: 0, height: 0 });
  const windowRef = useRef(null);
  const titleBarRef = useRef(null);
  const resizeHandleRef = useRef(null);

  // Initialize content for text windows
  useEffect(() => {
    if (window.type === 'text' && !content) {
      if (window.id === 'about') {
        setContent(`Name: Retro Developer\nTitle: Senior Frontend Engineer\nLocation: Digital World\n\nSpecializing in creating nostalgic user experiences with modern web technologies.`);
      } else if (window.id === 'contact') {
        setContent(`Email: dev@retroportfolio.com\nGitHub: github.com/retrodev\nLinkedIn: linkedin.com/in/retrodev\n\nAvailable for freelance projects!`);
      }
    }
  }, [window, content]);

  const handleDragStart = useCallback((event) => {
    if (event.target === titleBarRef.current || event.target.closest('.window-title')) {
      setIsDragging(true);
      dragStart.current = { 
        x: event.clientX - window.x, 
        y: event.clientY - window.y 
      };
      onFocus();
      document.body.style.cursor = 'grabbing';
      event.preventDefault();
      event.stopPropagation();
    }
  }, [window.x, window.y, onFocus]);

  const handleDrag = useCallback((event) => {
  if (isDragging && !window.isMaximized) {
    const newX = event.clientX - dragStart.current.x;
    const newY = event.clientY - dragStart.current.y;

    const viewportWidth = globalThis.window.innerWidth;
    const viewportHeight = globalThis.window.innerHeight;

    const maxX = viewportWidth - window.width;
    const maxY = viewportHeight - 120;

    const boundedX = Math.max(0, Math.min(newX, maxX));
    const boundedY = Math.max(0, Math.min(newY, maxY));

    onDrag(boundedX, boundedY);
  }
}, [isDragging, window.width, window.isMaximized, onDrag]);


  const handleDragEnd = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
      document.body.style.cursor = 'default';
    }
  }, [isDragging]);

  const handleResizeStart = useCallback((event) => {
    if (event.target === resizeHandleRef.current) {
      setIsResizing(true);
      resizeStart.current = {
        x: event.clientX,
        y: event.clientY,
        width: window.width,
        height: window.height
      };
      event.preventDefault();
      event.stopPropagation();
    }
  }, [window.width, window.height]);

  // Global mouse event listeners
  useEffect(() => {
    const handleGlobalMouseMove = (event) => {
      if (isDragging) handleDrag(event);
    };

    const handleGlobalMouseUp = () => {
      handleDragEnd();
      if (isResizing) setIsResizing(false);
    };

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, isResizing, handleDrag, handleDragEnd]);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.menu-button')) {
        setShowFileMenu(false);
        setShowEditMenu(false);
        setShowViewMenu(false);
        setShowHelpMenu(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const renderContent = () => {
    switch (window.content.type) {
      case 'about':
        return (
          <div className="p-6 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-24 h-24 bg-gray-300 border-2 border-gray-400 flex items-center justify-center">
                <span className="text-5xl">👨‍💻</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#000080]">{window.content.title}</h3>
                <p className="text-gray-700 mt-2">{window.content.bio}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold text-[#000080] mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {window.content.techStack.map((tech, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1.5 bg-gray-100 border border-gray-400 rounded text-sm font-medium hover:bg-blue-100 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-bold text-[#000080] mb-3">Experience</h4>
                <div className="bg-gray-100 border border-gray-400 p-4 rounded">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">⏱️</span>
                    <span className="font-semibold">{window.content.experience}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>• 50+ Projects Completed</p>
                    <p>• 20+ Happy Clients</p>
                    <p>• 5+ Years React Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="p-6">
            <h3 className="text-2xl font-bold text-[#000080] mb-6">My Projects</h3>
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
              {window.content.items.map((project, index) => (
                <div 
                  key={index}
                  className="p-4 bg-gray-100 border-2 border-gray-300 rounded-lg hover:bg-gray-200 transition-colors group"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-[#000080] text-lg group-hover:text-blue-700">
                        {project.name}
                        <span className="ml-3 text-sm px-2 py-1 bg-blue-100 text-blue-800 rounded">
                          {project.status}
                        </span>
                      </h4>
                      <p className="text-gray-700 text-sm mt-1">{project.description}</p>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {project.tech.map((tech, techIndex) => (
                          <span 
                            key={techIndex}
                            className="px-2.5 py-1 bg-white border border-gray-400 rounded text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-gray-500">{project.year}</span>
                      <button 
                        className="mt-2 px-3 py-1 bg-[#000080] text-white text-sm rounded hover:bg-blue-700 transition-colors"
                        onClick={() => alert(`Viewing details for ${project.name}`)}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="p-6">
            <h3 className="text-2xl font-bold text-[#000080] mb-6">Contact Information</h3>
            <div className="grid grid-cols-2 gap-6">
              {Object.entries(window.content).map(([key, value]) => (
                <div key={key} className="bg-gray-100 border border-gray-400 p-4 rounded">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">
                      {key === 'email' ? '✉️' : 
                       key === 'phone' ? '📱' : 
                       key === 'github' ? '🐱' : 
                       key === 'linkedin' ? '💼' : 
                       key === 'twitter' ? '🐦' : '📍'}
                    </span>
                    <span className="font-semibold text-gray-700 capitalize">{key}</span>
                  </div>
                  <p className="text-gray-800 font-medium">{value}</p>
                  {key === 'email' && (
                    <button 
                      className="mt-3 px-4 py-1.5 bg-[#000080] text-white text-sm rounded hover:bg-blue-700 transition-colors"
                      onClick={() => window.location.href = `mailto:${value}`}
                    >
                      Send Email
                    </button>
                  )}
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded">
              <h4 className="font-bold text-[#000080] mb-2">Quick Contact Form</h4>
              <div className="space-y-3">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full p-2 border border-gray-400 rounded bg-white"
                />
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full p-2 border border-gray-400 rounded bg-white"
                />
                <textarea 
                  placeholder="Your Message" 
                  rows="3"
                  className="w-full p-2 border border-gray-400 rounded bg-white"
                />
                <button 
                  className="px-6 py-2 bg-[#000080] text-white rounded hover:bg-blue-700 transition-colors"
                  onClick={() => alert('Message sent! (This is a demo)')}
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        );

      case 'skills':
        return (
          <div className="p-6">
            <h3 className="text-2xl font-bold text-[#000080] mb-6">Skills & Expertise</h3>
            <div className="grid grid-cols-2 gap-6">
              {window.content.categories.map((category, index) => (
                <div key={index} className="bg-gray-100 border border-gray-400 p-4 rounded">
                  <h4 className="font-bold text-[#000080] text-lg mb-3 flex items-center gap-2">
                    <span>📊</span>
                    {category.name}
                  </h4>
                  <div className="space-y-2">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skillIndex} className="flex items-center justify-between">
                        <span className="text-gray-800">{skill}</span>
                        <div className="w-24 h-2 bg-gray-300 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-[#000080]"
                            style={{ width: `${80 + Math.random() * 15}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded">
              <h4 className="font-bold text-[#000080] mb-2">Currently Learning</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 bg-white border border-blue-400 text-blue-700 rounded">Web3</span>
                <span className="px-3 py-1.5 bg-white border border-green-400 text-green-700 rounded">AI/ML</span>
                <span className="px-3 py-1.5 bg-white border border-purple-400 text-purple-700 rounded">Three.js</span>
                <span className="px-3 py-1.5 bg-white border border-red-400 text-red-700 rounded">Rust</span>
              </div>
            </div>
          </div>
        );

      case 'computer':
        return (
          <div className="p-6">
            <h3 className="text-2xl font-bold text-[#000080] mb-6">My Computer</h3>
            
            <div className="mb-8">
              <h4 className="font-bold text-[#000080] mb-3">📁 Drives</h4>
              <div className="space-y-3">
                {window.content.drives.map((drive, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-100 border border-gray-400 rounded">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">💾</span>
                      <div>
                        <div className="font-semibold">{drive.name}</div>
                        <div className="text-sm text-gray-600">{drive.type}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{drive.free} free</div>
                      <div className="text-sm text-gray-600">of {drive.total}</div>
                      <div className="w-32 h-2 bg-gray-300 rounded-full overflow-hidden mt-1">
                        <div 
                          className="h-full bg-green-600"
                          style={{ width: `${(parseFloat(drive.free) / parseFloat(drive.total)) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-[#000080] mb-3">⚙️ System Information</h4>
              <div className="bg-gray-100 border border-gray-400 p-4 rounded">
                {Object.entries(window.content.systemInfo).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-300 last:border-0">
                    <span className="font-medium capitalize">{key}:</span>
                    <span className="text-gray-800">{value}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-6 flex gap-3">
              <button 
                className="px-4 py-2 bg-[#000080] text-white rounded hover:bg-blue-700 transition-colors"
                onClick={() => alert('Scanning for viruses... (Demo)')}
              >
                Scan System
              </button>
              <button 
                className="px-4 py-2 bg-gray-300 border border-gray-400 rounded hover:bg-gray-400 transition-colors"
                onClick={() => alert('Opening Control Panel...')}
              >
                Control Panel
              </button>
            </div>
          </div>
        );

      default:
        return (
          <div className="p-6">
            <h3 className="text-2xl font-bold text-[#000080] mb-4">Welcome!</h3>
            <p className="text-gray-700 mb-4">This is a Windows 95 style portfolio application.</p>
            <div className="bg-gray-100 border border-gray-400 p-4 rounded">
              <h4 className="font-bold text-[#000080] mb-2">How to use:</h4>
              <ul className="list-disc pl-5 space-y-1 text-gray-700">
                <li>Double-click desktop icons to open windows</li>
                <li>Drag windows by their title bar</li>
                <li>Use the buttons in the top-right to minimize/maximize/close</li>
                <li>Click the Start button to access programs</li>
              </ul>
            </div>
          </div>
        );
    }
  };

  const handleFileAction = (action) => {
    setShowFileMenu(false);
    switch(action) {
      case 'new':
        alert('Creating new file...');
        break;
      case 'open':
        alert('Opening file dialog...');
        break;
      case 'save':
        alert('Saving file...');
        break;
      case 'print':
        window.print();
        break;
      default:
        break;
    }
  };

  const handleEditAction = (action) => {
    setShowEditMenu(false);
    alert(`${action} action triggered!`);
  };

  const handleViewAction = (action) => {
    setShowViewMenu(false);
    switch(action) {
      case 'zoomin':
        alert('Zooming in...');
        break;
      case 'zoomout':
        alert('Zooming out...');
        break;
      case 'fullscreen':
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen();
        } else {
          document.exitFullscreen();
        }
        break;
      default:
        break;
    }
  };

  const handleHelpAction = (action) => {
    setShowHelpMenu(false);
    switch(action) {
      case 'help':
        window.open('https://en.wikipedia.org/wiki/Windows_95', '_blank');
        break;
      case 'about':
        alert('Windows 95 Portfolio v1.0\nCreated with Next.js & ❤️');
        break;
      default:
        break;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`absolute bg-gray-200 shadow-2xl ${isDragging ? 'cursor-grabbing' : 'cursor-default'} window-open`}
      style={{
        left: window.isMaximized ? 0 : window.x,
        top: window.isMaximized ? 0 : window.y,
        width: window.isMaximized ? 'calc(100vw - 4px)' : window.width,
        height: window.isMaximized ? 'calc(100vh - 100px)' : window.height,
        zIndex: window.zIndex,
      }}
      ref={windowRef}
      onClick={(e) => {
        if (!e.target.closest('.menu-button')) {
          onFocus();
        }
      }}
    >
      {/* Window Border */}
      <div className="border-t-white border-l-white border-b-gray-800 border-r-gray-800 border-2 h-full flex flex-col">
        {/* Title Bar */}
        <div
          ref={titleBarRef}
          className="window-title bg-gradient-to-r from-[#000080] to-blue-900 text-white px-3 py-2 flex items-center justify-between cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleDragStart}
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">{window.icon}</span>
            <span className="font-bold text-sm">{window.title}</span>
          </div>
          <div className="flex items-center gap-1">
            {/* Minimize Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMinimize(window.id);
              }}
              className="w-7 h-6 flex items-center justify-center border-t-white border-l-white border-b-gray-800 border-r-gray-800 border-2 hover:bg-gray-400 active:button-pressed transition-colors"
              title="Minimize"
            >
              <span className="mb-1 text-lg">_</span>
            </button>
            
            {/* Maximize/Restore Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMaximize(window.id);
              }}
              className="w-7 h-6 flex items-center justify-center border-t-white border-l-white border-b-gray-800 border-r-gray-800 border-2 hover:bg-gray-400 active:button-pressed transition-colors"
              title={window.isMaximized ? "Restore" : "Maximize"}
            >
              <span className="text-sm">□</span>
            </button>
            
            {/* Close Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose(window.id);
              }}
              className="w-7 h-6 flex items-center justify-center border-t-white border-l-white border-b-gray-800 border-r-gray-800 border-2 hover:bg-red-600 active:button-pressed transition-colors"
              title="Close"
            >
              <span className="text-lg font-bold">×</span>
            </button>
          </div>
        </div>

        {/* Menu Bar */}
        <div className="bg-gray-200 border-t-gray-800 border-b-gray-400 px-2 py-1 flex gap-4 relative">
          {/* File Menu */}
          <div className="relative">
            <button 
              className="menu-button px-3 py-1 hover:bg-gray-300 active:bg-gray-400 border-t-white border-l-white border-b-gray-800 border-r-gray-800 border text-sm font-medium"
              onClick={(e) => {
                e.stopPropagation();
                setShowFileMenu(!showFileMenu);
                setShowEditMenu(false);
                setShowViewMenu(false);
                setShowHelpMenu(false);
              }}
            >
              File
            </button>
            {showFileMenu && (
              <div className="absolute top-full left-0 w-48 bg-gray-300 border-t-white border-l-white border-b-gray-800 border-r-gray-800 border-2 z-50 shadow-lg">
                <button 
                  onClick={() => handleFileAction('new')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>📄</span>
                  <span>New</span>
                  <span className="ml-auto text-xs">Ctrl+N</span>
                </button>
                <button 
                  onClick={() => handleFileAction('open')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>📂</span>
                  <span>Open...</span>
                  <span className="ml-auto text-xs">Ctrl+O</span>
                </button>
                <button 
                  onClick={() => handleFileAction('save')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>💾</span>
                  <span>Save</span>
                  <span className="ml-auto text-xs">Ctrl+S</span>
                </button>
                <div className="border-t border-gray-400 my-1"></div>
                <button 
                  onClick={() => handleFileAction('print')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>🖨️</span>
                  <span>Print...</span>
                  <span className="ml-auto text-xs">Ctrl+P</span>
                </button>
                <div className="border-t border-gray-400 my-1"></div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onClose(window.id);
                    setShowFileMenu(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-red-600 hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>❌</span>
                  <span>Exit</span>
                  <span className="ml-auto text-xs">Alt+F4</span>
                </button>
              </div>
            )}
          </div>

          {/* Edit Menu */}
          <div className="relative">
            <button 
              className="menu-button px-3 py-1 hover:bg-gray-300 active:bg-gray-400 border-t-white border-l-white border-b-gray-800 border-r-gray-800 border text-sm font-medium"
              onClick={(e) => {
                e.stopPropagation();
                setShowEditMenu(!showEditMenu);
                setShowFileMenu(false);
                setShowViewMenu(false);
                setShowHelpMenu(false);
              }}
            >
              Edit
            </button>
            {showEditMenu && (
              <div className="absolute top-full left-0 w-48 bg-gray-300 border-t-white border-l-white border-b-gray-800 border-r-gray-800 border-2 z-50 shadow-lg">
                <button 
                  onClick={() => handleEditAction('Undo')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>↶</span>
                  <span>Undo</span>
                  <span className="ml-auto text-xs">Ctrl+Z</span>
                </button>
                <button 
                  onClick={() => handleEditAction('Redo')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>↷</span>
                  <span>Redo</span>
                  <span className="ml-auto text-xs">Ctrl+Y</span>
                </button>
                <div className="border-t border-gray-400 my-1"></div>
                <button 
                  onClick={() => handleEditAction('Cut')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>✂️</span>
                  <span>Cut</span>
                  <span className="ml-auto text-xs">Ctrl+X</span>
                </button>
                <button 
                  onClick={() => handleEditAction('Copy')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>📋</span>
                  <span>Copy</span>
                  <span className="ml-auto text-xs">Ctrl+C</span>
                </button>
                <button 
                  onClick={() => handleEditAction('Paste')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>📝</span>
                  <span>Paste</span>
                  <span className="ml-auto text-xs">Ctrl+V</span>
                </button>
                <div className="border-t border-gray-400 my-1"></div>
                <button 
                  onClick={() => handleEditAction('Select All')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>✓</span>
                  <span>Select All</span>
                  <span className="ml-auto text-xs">Ctrl+A</span>
                </button>
              </div>
            )}
          </div>

          {/* View Menu */}
          <div className="relative">
            <button 
              className="menu-button px-3 py-1 hover:bg-gray-300 active:bg-gray-400 border-t-white border-l-white border-b-gray-800 border-r-gray-800 border text-sm font-medium"
              onClick={(e) => {
                e.stopPropagation();
                setShowViewMenu(!showViewMenu);
                setShowFileMenu(false);
                setShowEditMenu(false);
                setShowHelpMenu(false);
              }}
            >
              View
            </button>
            {showViewMenu && (
              <div className="absolute top-full left-0 w-48 bg-gray-300 border-t-white border-l-white border-b-gray-800 border-r-gray-800 border-2 z-50 shadow-lg">
                <button 
                  onClick={() => handleViewAction('zoomin')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>🔍+</span>
                  <span>Zoom In</span>
                  <span className="ml-auto text-xs">Ctrl++</span>
                </button>
                <button 
                  onClick={() => handleViewAction('zoomout')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>🔍-</span>
                  <span>Zoom Out</span>
                  <span className="ml-auto text-xs">Ctrl+-</span>
                </button>
                <button 
                  onClick={() => handleViewAction('reset')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>🔤</span>
                  <span>Reset Zoom</span>
                  <span className="ml-auto text-xs">Ctrl+0</span>
                </button>
                <div className="border-t border-gray-400 my-1"></div>
                <button 
                  onClick={() => handleViewAction('fullscreen')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>📺</span>
                  <span>Full Screen</span>
                  <span className="ml-auto text-xs">F11</span>
                </button>
              </div>
            )}
          </div>

          {/* Help Menu */}
          <div className="relative">
            <button 
              className="menu-button px-3 py-1 hover:bg-gray-300 active:bg-gray-400 border-t-white border-l-white border-b-gray-800 border-r-gray-800 border text-sm font-medium"
              onClick={(e) => {
                e.stopPropagation();
                setShowHelpMenu(!showHelpMenu);
                setShowFileMenu(false);
                setShowEditMenu(false);
                setShowViewMenu(false);
              }}
            >
              Help
            </button>
            {showHelpMenu && (
              <div className="absolute top-full left-0 w-48 bg-gray-300 border-t-white border-l-white border-b-gray-800 border-r-gray-800 border-2 z-50 shadow-lg">
                <button 
                  onClick={() => handleHelpAction('help')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>❓</span>
                  <span>View Help</span>
                  <span className="ml-auto text-xs">F1</span>
                </button>
                <button 
                  onClick={() => handleHelpAction('about')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>ℹ️</span>
                  <span>About This App</span>
                </button>
                <div className="border-t border-gray-400 my-1"></div>
                <button 
                  onClick={() => window.open('https://github.com', '_blank')}
                  className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
                >
                  <span>🌐</span>
                  <span>Visit Website</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Window Content */}
        <div className="flex-1 bg-white overflow-auto p-1">
          <div className="border-t-gray-800 border-l-gray-800 border-b-white border-r-white border h-full">
            {renderContent()}
          </div>
        </div>

        {/* Status Bar */}
        <div className="bg-gray-200 border-t-gray-800 border-b-gray-400 px-3 py-1.5 text-sm flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="text-green-600 font-medium">✓ Ready</span>
            <span className="text-gray-600">•</span>
            <span className="text-blue-600">Windows 95</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-gray-600">📝</span>
            <span className="text-gray-700">100%</span>
          </div>
        </div>

        {/* Resize Handle */}
        {!window.isMaximized && (
          <div 
            ref={resizeHandleRef}
            className="absolute bottom-0 right-0 w-5 h-5 cursor-se-resize"
            onMouseDown={handleResizeStart}
          >
            <div className="w-full h-full border-t-gray-400 border-l-gray-400 border-b-white border-r-white border-2">
              <div className="w-3 h-3 absolute bottom-0.5 right-0.5 border-t-gray-600 border-l-gray-600 border-b-transparent border-r-transparent border"></div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Window;