import React, { useState, useRef, useEffect } from 'react';
import { Folder, Theme } from '../types';
import ContentRenderer from './ContentRenderer';

interface WindowProps {
  id: string;
  folder: Folder;
  onClose: (id: string) => void;
  onFocus: (id: string) => void;
  onMinimize: (id: string) => void;
  isActive: boolean;
  isMinimized: boolean;
  addFolder: (folderData: Omit<Folder, 'id' | 'isDeletable'> & { isDeletable?: boolean }) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  wallpaper: string;
  setWallpaper: (wallpaper: string) => void;
}

const Window: React.FC<WindowProps> = ({
  id,
  folder,
  onClose,
  onFocus,
  onMinimize,
  isActive,
  isMinimized,
  addFolder,
  theme,
  setTheme,
  wallpaper,
  setWallpaper,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 100, y: 100 });
  const windowRef = useRef<HTMLDivElement>(null);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const { colors, windowStyle } = theme;

  useEffect(() => {
    // Center new windows, with a slight offset
    const x = window.innerWidth / 2 - 250 + (Math.random() * 100 - 50);
    const y = window.innerHeight / 2 - 200 + (Math.random() * 100 - 50);
    setPosition({ x: Math.max(0, x), y: Math.max(0, y) });
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('.window-header')) {
      setIsDragging(true);
      onFocus(id);
      dragStartPos.current = {
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      };
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging && windowRef.current) {
      const newX = e.clientX - dragStartPos.current.x;
      const newY = e.clientY - dragStartPos.current.y;
      setPosition({ x: newX, y: newY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  if (isMinimized) {
    return null;
  }
  
  const isModern = windowStyle === 'modern';

  const windowBaseStyle: React.CSSProperties = {
    top: position.y,
    left: position.x,
    background: colors.windowBg,
    color: colors.textPrimary,
    zIndex: isActive ? 1000 : 500,
  };

  const classicStyle: React.CSSProperties = {
     borderTop: `2px solid ${colors.borderLight}`,
     borderLeft: `2px solid ${colors.borderLight}`,
     borderRight: `2px solid ${colors.borderDark}`,
     borderBottom: `2px solid ${colors.borderDark}`,
  };

  const modernStyle: React.CSSProperties = {
      borderRadius: '8px',
      border: `1px solid ${isActive ? colors.borderDark : '#AAAAAA'}`,
      boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
      overflow: 'hidden',
  }

  return (
    <div
      ref={windowRef}
      className="absolute flex flex-col w-[500px] max-w-[90vw] min-h-[300px] shadow-lg"
      style={{...windowBaseStyle, ...(isModern ? modernStyle : classicStyle)}}
      onMouseDown={() => onFocus(id)}
    >
      <div
        className="window-header flex items-center justify-between p-1 cursor-move"
        style={{ 
            background: isActive ? colors.windowHeader : '#808080',
            color: colors.textSecondary,
            ...(isModern && { borderBottom: `1px solid ${colors.borderDark}`, paddingLeft: '8px'})
        }}
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center">
             {isModern && (
                <div className="flex items-center mr-2">
                    <button onClick={() => onClose(id)} className="w-3 h-3 rounded-full bg-red-500 mr-1.5 border border-red-600 focus:outline-none"></button>
                    <button onClick={() => onMinimize(id)} className="w-3 h-3 rounded-full bg-yellow-500 mr-1.5 border border-yellow-600 focus:outline-none"></button>
                    <button className="w-3 h-3 rounded-full bg-green-500 border border-green-600 cursor-not-allowed focus:outline-none"></button>
                </div>
             )}
            <h2 className={`font-bold text-sm ${isModern ? '' : 'pl-1'}`}>{folder.name}</h2>
        </div>
        {!isModern && (
            <div className="flex items-center">
                <button
                onClick={() => onMinimize(id)}
                className="w-6 h-6 flex items-center justify-center font-bold"
                style={{
                    background: colors.buttonBg,
                    color: colors.textPrimary,
                    borderTop: `2px solid ${colors.borderLight}`,
                    borderLeft: `2px solid ${colors.borderLight}`,
                    borderRight: `2px solid ${colors.borderDark}`,
                    borderBottom: `2px solid ${colors.borderDark}`,
                    marginRight: '2px',
                }}
                >
                _
                </button>
                <button
                onClick={() => onClose(id)}
                className="w-6 h-6 flex items-center justify-center font-bold"
                style={{
                    background: colors.buttonBg,
                    color: colors.textPrimary,
                    borderTop: `2px solid ${colors.borderLight}`,
                    borderLeft: `2px solid ${colors.borderLight}`,
                    borderRight: `2px solid ${colors.borderDark}`,
                    borderBottom: `2px solid ${colors.borderDark}`,
                }}
                >
                X
                </button>
            </div>
        )}
      </div>
      <div className="p-4 overflow-y-auto flex-grow" style={{ background: colors.contentBg }}>
        <ContentRenderer 
          folder={folder} 
          addFolder={addFolder} 
          closeWindow={() => onClose(id)}
          theme={theme}
          setTheme={setTheme}
          wallpaper={wallpaper}
          setWallpaper={setWallpaper}
        />
      </div>
    </div>
  );
};

export default Window;