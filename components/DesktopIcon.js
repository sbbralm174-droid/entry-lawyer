const DesktopIcon = ({ label, icon, onClick, x, y }) => {
  return (
    <button
      className="absolute flex flex-col items-center w-24 group focus:outline-none"
      style={{ left: x, top: y }}
      onClick={onClick}
      onDoubleClick={onClick}
    >
      <div className="w-16 h-16 flex items-center justify-center bg-transparent hover:bg-white/30 active:bg-white/40 rounded transition-all duration-150 p-2 group-hover:scale-110">
        <span className="text-4xl drop-shadow-lg">{icon}</span>
      </div>
      <div className="mt-2 px-3 py-1 bg-transparent group-hover:bg-[#000080] group-hover:text-white text-center text-sm font-semibold rounded-lg max-w-full break-words shadow-lg transition-all duration-150">
        {label}
      </div>
    </button>
  );
};

export default DesktopIcon;