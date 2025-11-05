import React, { useState, useRef, useEffect } from 'react';
import { Folder, Theme, WindowState } from '../types';
import SystemTray from './SystemTray';
import StartMenu from './StartMenu';

interface TaskbarProps {
  openWindows: WindowState[];
  onFocus: (id: string) => void;
  activeWindow: string | null;
  theme: Theme;
  onOpen: (id: string) => void;
  toggleEditMode: () => void;
  isEditing: boolean;
  onReset: () => void;
  folders: Folder[];
  userEmail: string | null;
  onLogout: () => void;
}

const Taskbar: React.FC<TaskbarProps> = ({ openWindows, onFocus, activeWindow, theme, onOpen, toggleEditMode, isEditing, onReset, folders, userEmail, onLogout }) => {
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const startMenuRef = useRef<HTMLDivElement>(null);
  const { colors } = theme;

  const toggleStartMenu = () => {
    setIsStartMenuOpen(prev => !prev);
  };
  
  const closeStartMenu = () => {
      setIsStartMenuOpen(false);
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (startMenuRef.current && !startMenuRef.current.contains(event.target as Node)) {
        closeStartMenu();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [startMenuRef]);

  const findFolder = (id: string) => folders.find(f => f.id === id);

  return (
    <footer
      className="absolute bottom-0 left-0 right-0 h-10 flex items-center px-2 z-[2000]"
      style={{
        background: colors.windowBg,
        borderTop: `2px solid ${colors.borderLight}`,
        color: colors.textPrimary,
      }}
    >
      <div className="relative" ref={startMenuRef}>
        <button
          onClick={toggleStartMenu}
          className="px-2 py-1 font-bold flex items-center"
          style={{
            borderTop: `2px solid ${isStartMenuOpen ? colors.borderDark : colors.borderLight}`,
            borderLeft: `2px solid ${isStartMenuOpen ? colors.borderDark : colors.borderLight}`,
            borderRight: `2px solid ${isStartMenuOpen ? colors.borderLight : colors.borderDark}`,
            borderBottom: `2px solid ${isStartMenuOpen ? colors.borderLight : colors.borderDark}`,
            background: colors.buttonBg,
          }}
        >
          Start
        </button>
        {isStartMenuOpen && (
            <StartMenu 
                onOpen={(id) => { onOpen(id); closeStartMenu(); }} 
                theme={theme}
                onToggleEditMode={() => { toggleEditMode(); closeStartMenu(); }}
                isEditing={isEditing}
                onReset={() => { onReset(); closeStartMenu(); }}
                userEmail={userEmail}
                onLogout={() => { onLogout(); closeStartMenu(); }}
            />
        )}
      </div>
      <div className="flex-grow flex items-center space-x-2 ml-2 overflow-x-auto h-full">
        {openWindows.map(windowState => {
          const folder = findFolder(windowState.id);
          if (!folder) return null;

          const isActive = activeWindow === folder.id && !windowState.isMinimized;
          
          return (
            <button
                key={folder.id}
                onClick={() => onFocus(folder.id)}
                className="px-2 h-[80%] text-sm flex-shrink-0 max-w-[150px] truncate"
                style={{
                  borderTop: `2px solid ${isActive ? colors.borderDark : colors.borderLight}`,
                  borderLeft: `2px solid ${isActive ? colors.borderDark : colors.borderLight}`,
                  borderRight: `2px solid ${isActive ? colors.borderLight : colors.borderDark}`,
                  borderBottom: `2px solid ${isActive ? colors.borderLight : colors.borderDark}`,
                  background: colors.buttonBg,
                  boxShadow: isActive ? 'inset 2px 2px 0px rgba(0,0,0,0.2)' : 'none',
                  fontWeight: isActive ? 'bold' : 'normal',
                }}
            >
                {folder.name}
            </button>
          )
        })}
      </div>
      <SystemTray theme={theme} />
    </footer>
  );
};

export default Taskbar;
