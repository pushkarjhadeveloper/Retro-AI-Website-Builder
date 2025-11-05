import React from 'react';
import { Theme } from '../types';

interface StartMenuProps {
  onOpen: (id: string) => void;
  onToggleEditMode: () => void;
  onReset: () => void;
  isEditing: boolean;
  theme: Theme;
  userEmail: string | null;
  onLogout: () => void;
}

const StartMenu: React.FC<StartMenuProps> = ({ onOpen, onToggleEditMode, onReset, isEditing, theme, userEmail, onLogout }) => {
  const { colors } = theme;

  const menuItemStyle: React.CSSProperties = {
    padding: '0.5rem 1rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLLIElement>) => {
    e.currentTarget.style.backgroundColor = colors.windowHeader;
    e.currentTarget.style.color = colors.textSecondary;
  };
  
  const handleMouseLeave = (e: React.MouseEvent<HTMLLIElement>) => {
    e.currentTarget.style.backgroundColor = 'transparent';
    e.currentTarget.style.color = colors.textPrimary;
  };

  return (
    <div
      className="absolute bottom-full left-0 mb-1 w-56"
      style={{
        background: colors.windowBg,
        borderTop: `2px solid ${colors.borderLight}`,
        borderLeft: `2px solid ${colors.borderLight}`,
        borderRight: `2px solid ${colors.borderDark}`,
        borderBottom: `2px solid ${colors.borderDark}`,
        color: colors.textPrimary,
      }}
    >
      <div className="flex items-center p-1 font-black text-2xl" style={{ borderBottom: `1px solid ${colors.borderDark}`}}>
        <div className="p-2" style={{ textShadow: `2px 2px ${colors.borderDark}`}}>
            <span>Retro</span><span style={{color: colors.windowHeader, WebkitTextStroke: `1px ${colors.textSecondary}`}}>Site</span>
        </div>
      </div>
       <ul className="py-1">
          <li className="px-4 py-2 text-sm truncate" style={{ borderBottom: `1px solid ${colors.borderDark}`}}>
            <span className="font-bold">Account:</span> {userEmail}
          </li>
          <li
            onClick={onLogout}
            style={menuItemStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
           <span className="mr-2 text-lg">➡️</span> Logout
          </li>
      </ul>
      <hr style={{ borderColor: colors.borderDark, borderTopWidth: '1px', margin: '4px 2px' }}/>
      <ul className="py-1">
          <li
            onClick={onToggleEditMode}
            style={menuItemStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
           <span className="mr-2 text-lg">{isEditing ? '✅' : '✏️'}</span> Edit Mode
          </li>
        <li
            onClick={() => onOpen('themes')}
            style={menuItemStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
           <span className="mr-2 text-lg">🎨</span> Appearance
          </li>
         <hr style={{ borderColor: colors.borderDark, borderTopWidth: '1px', margin: '4px 2px' }}/>
         <li
            onClick={onReset}
            style={menuItemStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
           <span className="mr-2 text-lg">🔄</span> Reset App
          </li>
      </ul>
    </div>
  );
};

export default StartMenu;
