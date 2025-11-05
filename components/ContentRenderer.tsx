import React, { useState } from 'react';
import { ContentType, Folder, Project, Link, Theme } from '../types';
import Chatbot from './Chatbot';
import ThemePicker from './ThemePicker';
import { ICONS } from '../constants';

interface ContentRendererProps {
  folder: Folder;
  addFolder: (folderData: Omit<Folder, 'id' | 'isDeletable'> & { isDeletable?: boolean }) => void;
  closeWindow: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  wallpaper: string;
  setWallpaper: (wallpaper: string) => void;
}

const ContentRenderer: React.FC<ContentRendererProps> = ({ folder, addFolder, closeWindow, theme, setTheme, wallpaper, setWallpaper }) => {
    
  const [folderName, setFolderName] = useState('');
  const { colors } = theme;

  const handleAddFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (folderName.trim()) {
      addFolder({
        name: `${folderName.trim()}.txt`,
        icon: 'FILE_TEXT',
        contentType: ContentType.TEXT,
        content: 'This is your new custom section! Edit the content here.',
        isCustom: true,
      });
      setFolderName('');
      closeWindow();
    }
  };


  const renderContent = () => {
    switch (folder.contentType) {
      case ContentType.TEXT:
        // Fix: Add type assertion to treat folder.content as a string.
        return <p className="whitespace-pre-wrap">{folder.content as string}</p>;
      
      case ContentType.PROJECTS:
        return (
          <div className="space-y-4">
            {(folder.content as Project[]).map((proj, i) => (
              <div key={i}>
                <h3 className="font-bold text-lg">{proj.title}</h3>
                <p>{proj.description}</p>
                {proj.link && <a href={proj.link} target="_blank" rel="noopener noreferrer" className="underline" style={{color: colors.link}}>View Project</a>}
              </div>
            ))}
          </div>
        );

      case ContentType.GALLERY:
        return (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {(folder.content as string[]).map((url, i) => (
              <img key={i} src={url} alt={`gallery image ${i+1}`} className="w-full h-auto object-cover" style={{ borderTop: `2px solid ${colors.borderLight}`, borderLeft: `2px solid ${colors.borderLight}`, borderRight: `2px solid ${colors.borderDark}`, borderBottom: `2px solid ${colors.borderDark}`}}/>
            ))}
          </div>
        );

      case ContentType.SUBJECTS:
        return (
          <ul className="list-disc list-inside">
            {(folder.content as string[]).map((subj, i) => <li key={i}>{subj}</li>)}
          </ul>
        );
        
      case ContentType.LINKS:
        return (
            <div className="space-y-2">
            {(folder.content as Link[]).map((link, i) => (
                <a href={link.url} key={i} target="_blank" rel="noopener noreferrer" className="block underline" style={{ color: colors.link }}>
                {link.platform}
                </a>
            ))}
            </div>
        );

      case ContentType.CHAT:
        return <Chatbot theme={theme} />;

      case ContentType.FORM:
        return (
            <form onSubmit={handleAddFolder} className="space-y-4">
                <h3 className="font-bold">Create New Folder</h3>
                <div>
                    <label htmlFor="folderName" className="block mb-1">Folder Name:</label>
                    <input
                    type="text"
                    id="folderName"
                    value={folderName}
                    onChange={(e) => setFolderName(e.target.value)}
                    className="w-full p-2 focus:outline-none"
                    style={{
                        borderTop: `2px solid ${colors.borderDark}`,
                        borderLeft: `2px solid ${colors.borderDark}`,
                        borderBottom: `2px solid ${colors.borderLight}`,
                        borderRight: `2px solid ${colors.borderLight}`,
                        backgroundColor: colors.contentBg,
                        color: colors.textPrimary,
                    }}
                    placeholder="e.g., My Thoughts"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full px-4 py-2"
                    style={{
                        background: colors.buttonBg,
                        borderTop: `2px solid ${colors.borderLight}`,
                        borderLeft: `2px solid ${colors.borderLight}`,
                        borderRight: `2px solid ${colors.borderDark}`,
                        borderBottom: `2px solid ${colors.borderDark}`,
                    }}
                >
                    Create
                </button>
            </form>
        );
        
      case ContentType.THEME_PICKER:
        return <ThemePicker setTheme={setTheme} currentTheme={theme} setWallpaper={setWallpaper} currentWallpaper={wallpaper} />;

      default:
        return <p>Content type not recognized.</p>;
    }
  };

  return <div className="text-lg leading-relaxed" style={{color: colors.textPrimary}}>{renderContent()}</div>;
};

export default ContentRenderer;