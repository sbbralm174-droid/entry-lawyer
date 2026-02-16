'use client';

const StartMenu = ({ 
  isOpen, 
  onClose, 
  onProgramClick, 
  onShutdown, 
  onRestart, 
  onChangeWallpaper,
  onChangeTheme,
  currentWallpaper,
  currentTheme,
  programs 
}) => {
  if (!isOpen) return null;

  const programList = [
    { id: 'mycomputer', name: 'My Computer', icon: '💻', type: 'system' },
    { id: 'about', name: 'About Me', icon: '📄', type: 'program' },
    { id: 'projects', name: 'Projects', icon: '💼', type: 'program' },
    { id: 'skills', name: 'Skills', icon: '⚡', type: 'program' },
    { id: 'contact', name: 'Contact', icon: '📞', type: 'program' }
  ];

  const settingsList = [
    { id: 'wallpaper', name: 'Change Wallpaper', icon: '🖼️' },
    { id: 'theme', name: 'Change Theme', icon: '🎨' },
    { id: 'settings', name: 'Control Panel', icon: '⚙️' }
  ];

  return (
    <div className="start-menu absolute bottom-12 left-0 w-80 bg-gray-300 border-t-white border-l-white border-b-gray-800 border-r-gray-800 border-2 shadow-2xl z-50">
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-[#000080] to-blue-900 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center rounded">
            <span className="text-2xl">👤</span>
          </div>
          <div>
            <div className="font-bold text-lg">Retro Developer</div>
            <div className="text-sm opacity-90">Windows 95 Portfolio</div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Programs Section */}
        <div className="w-2/3 p-3 border-r border-gray-400">
          <div className="text-sm font-bold text-[#000080] mb-2">Programs</div>
          <div className="space-y-1">
            {programList.map(program => (
              <button
                key={program.id}
                onClick={() => onProgramClick(program.id)}
                className="w-full text-left px-3 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 rounded transition-colors"
              >
                <span className="text-xl">{program.icon}</span>
                <span>{program.name}</span>
              </button>
            ))}
          </div>

          <div className="mt-4">
            <div className="text-sm font-bold text-[#000080] mb-2">Settings</div>
            <div className="space-y-1">
              {settingsList.map(setting => (
                <button
                  key={setting.id}
                  onClick={() => {
                    if (setting.id === 'wallpaper') {
                      const wp = currentWallpaper === 'default' ? 'clouds' : 
                                currentWallpaper === 'clouds' ? 'matrix' : 'default';
                      onChangeWallpaper(wp);
                    } else if (setting.id === 'theme') {
                      const themes = ['teal', 'blue', 'green', 'purple'];
                      const currentIndex = themes.indexOf(currentTheme);
                      const nextTheme = themes[(currentIndex + 1) % themes.length];
                      onChangeTheme(nextTheme);
                    } else {
                      alert('Opening Control Panel...');
                    }
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 rounded transition-colors"
                >
                  <span className="text-xl">{setting.icon}</span>
                  <span>{setting.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* System Section */}
        <div className="w-1/3 p-3 bg-gradient-to-b from-gray-200 to-gray-300">
          <div className="space-y-2">
            <button
              onClick={() => {
                onClose();
                onRestart();
              }}
              className="w-full px-3 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-2 rounded transition-colors text-sm"
            >
              <span className="text-lg">🔄</span>
              <span>Restart</span>
            </button>
            
            <button
              onClick={() => {
                onClose();
                onShutdown();
              }}
              className="w-full px-3 py-2 hover:bg-red-600 hover:text-white flex items-center gap-2 rounded transition-colors text-sm"
            >
              <span className="text-lg">⏻</span>
              <span>Shut Down...</span>
            </button>

            <div className="border-t border-gray-400 my-2"></div>

            <div className="px-2 py-1 bg-gray-100 border border-gray-400 rounded">
              <div className="text-xs font-bold text-gray-700">Current Theme</div>
              <div className="text-sm text-gray-800 capitalize">{currentTheme}</div>
            </div>

            <div className="px-2 py-1 bg-gray-100 border border-gray-400 rounded">
              <div className="text-xs font-bold text-gray-700">Wallpaper</div>
              <div className="text-sm text-gray-800 capitalize">{currentWallpaper}</div>
            </div>

            <div className="px-2 py-1 bg-gray-100 border border-gray-400 rounded">
              <div className="text-xs font-bold text-gray-700">Open Windows</div>
              <div className="text-sm text-gray-800">
                {programs.filter(p => p.isOpen && !p.isMinimized).length} active
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-400 p-3 bg-gray-200">
        <button
          onClick={() => window.open('https://github.com', '_blank')}
          className="w-full px-3 py-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded hover:from-blue-700 hover:to-blue-900 flex items-center justify-center gap-2 transition-all"
        >
          <span className="text-lg">🐱</span>
          <span className="font-bold">View on GitHub</span>
        </button>
      </div>
    </div>
  );
};

export default StartMenu;