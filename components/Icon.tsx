import React from 'react';
import { Folder, Theme } from '../types';
import { ICONS } from '../constants';

interface IconProps {
  folder: Folder;
  onOpen: (id: string) => void;
  onEdit: (folder: Folder) => void;
  theme: Theme;
  isEditing: boolean;
}

const Icon: React.FC<IconProps> = ({ folder, onOpen, onEdit, theme, isEditing }) => {
  const { colors } = theme;

  const handleClick = () => {
    if (isEditing) {
      onEdit(folder);
    }
  };

  const handleDoubleClick = () => {
    if (!isEditing) {
      onOpen(folder.id);
    }
  };

  const editStyle = isEditing ? {
      outline: `2px dashed ${colors.link}`,
      animation: 'shake 0.5s infinite alternate'
  } : {};
  
  return (
    <div
      className="flex flex-col items-center justify-center text-center p-2 w-24 h-24 cursor-pointer hover:bg-black hover:bg-opacity-10"
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      title={isEditing ? `Click to edit ${folder.name}` : `Double-click to open ${folder.name}`}
      style={editStyle}
    >
       <style>{`
        @keyframes shake {
          from { transform: rotate(-2deg); }
          to { transform: rotate(2deg); }
        }
      `}</style>
      <div className="icon-container" style={{ color: colors.icon }}>
        {ICONS[folder.icon as keyof typeof ICONS]}
      </div>
      <span
        className="text-sm mt-1 break-words select-none"
        style={{
          color: colors.icon,
          textShadow: '1px 1px 1px rgba(0,0,0,0.3)'
        }}
      >
        {folder.name}
      </span>
    </div>
  );
};

export default Icon;