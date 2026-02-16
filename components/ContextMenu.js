'use client';

const ContextMenu = ({ show, x, y, fileId, onNewFile, onRefresh, onProperties, onDelete }) => {
  if (!show) return null;

  // Adjust position if menu would go off screen
  const menuWidth = 200;
  const menuHeight = 200;
  const adjustedX = x + menuWidth > window.innerWidth ? window.innerWidth - menuWidth - 10 : x;
  const adjustedY = y + menuHeight > window.innerHeight ? window.innerHeight - menuHeight - 10 : y;

  return (
    <div 
      className="context-menu fixed bg-gray-300 border-t-white border-l-white border-b-gray-800 border-r-gray-800 border-2 shadow-2xl z-50"
      style={{
        left: adjustedX,
        top: adjustedY,
        width: menuWidth
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="py-1">
        {!fileId && (
          <>
            <button
              onClick={onNewFile}
              className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
            >
              <span>📄</span>
              <span>New</span>
              <span className="ml-auto text-xs">▶</span>
              <div className="absolute left-full top-0 ml-1 hidden group-hover:block">
                <div className="bg-gray-300 border border-gray-400 p-1">
                  <button className="block px-3 py-1 hover:bg-blue-600 hover:text-white text-sm">
                    Text Document
                  </button>
                </div>
              </div>
            </button>
            <div className="border-t border-gray-400 my-1"></div>
            <button
              onClick={onRefresh}
              className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
            >
              <span>🔄</span>
              <span>Refresh</span>
            </button>
          </>
        )}
        
        {fileId && (
          <>
            <button
              onClick={() => {
                const fileInput = document.createElement('input');
                fileInput.type = 'file';
                fileInput.accept = '.txt';
                fileInput.onchange = (e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                      alert(`File loaded: ${file.name}\nContent preview available`);
                    };
                    reader.readAsText(file);
                  }
                };
                fileInput.click();
              }}
              className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
            >
              <span>📂</span>
              <span>Open With...</span>
            </button>
            <button
              onClick={() => {
                const fileName = prompt('Enter new name:', 'Document.txt');
                if (fileName) {
                  alert(`Renamed to: ${fileName}`);
                }
              }}
              className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
            >
              <span>✏️</span>
              <span>Rename</span>
            </button>
            <button
              onClick={onDelete}
              className="w-full text-left px-4 py-2 hover:bg-red-600 hover:text-white flex items-center gap-3 text-sm"
            >
              <span>🗑️</span>
              <span>Delete</span>
            </button>
          </>
        )}
        
        <div className="border-t border-gray-400 my-1"></div>
        <button
          onClick={onProperties}
          className="w-full text-left px-4 py-2 hover:bg-[#000080] hover:text-white flex items-center gap-3 text-sm"
        >
          <span>📋</span>
          <span>Properties</span>
        </button>
      </div>
    </div>
  );
};

export default ContextMenu;