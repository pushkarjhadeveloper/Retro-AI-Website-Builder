import React, { useState, useEffect, useCallback } from 'react';
import { Folder, Theme, WindowState } from './types';
import { INITIAL_FOLDERS } from './constants';
import { THEMES } from './themes';
import Icon from './components/Icon';
import Window from './components/Window';
import Taskbar from './components/Taskbar';
import EditModal from './components/EditModal';
import Login from './components/Login';

const FOLDERS_STORAGE_KEY = 'retro-folders';
const THEME_STORAGE_KEY = 'retro-theme';
const WALLPAPER_STORAGE_KEY = 'retro-wallpaper';
const USER_EMAIL_KEY = 'retro-user-email';

function App() {
  const [folders, setFolders] = useState<Folder[]>(() => {
    try {
      const savedFolders = localStorage.getItem(FOLDERS_STORAGE_KEY);
      return savedFolders ? JSON.parse(savedFolders) : INITIAL_FOLDERS;
    } catch (error) {
      console.error("Failed to parse folders from localStorage", error);
      return INITIAL_FOLDERS;
    }
  });

  const [windowStates, setWindowStates] = useState<WindowState[]>([]);
  const [activeWindow, setActiveWindow] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>(() => {
     try {
      const savedThemeId = localStorage.getItem(THEME_STORAGE_KEY);
      return savedThemeId && THEMES[savedThemeId] ? THEMES[savedThemeId] : THEMES.classic95;
    } catch (error) {
      console.error("Failed to parse theme from localStorage", error);
      return THEMES.classic95;
    }
  });

  const [wallpaper, setWallpaper] = useState<string>(() => {
    try {
      const savedWallpaper = localStorage.getItem(WALLPAPER_STORAGE_KEY);
      if (savedWallpaper) return savedWallpaper;

      const savedThemeId = localStorage.getItem(THEME_STORAGE_KEY);
      const initialTheme = savedThemeId && THEMES[savedThemeId] ? THEMES[savedThemeId] : THEMES.classic95;
      return initialTheme.wallpaper || initialTheme.colors.background;
    } catch (error) {
       console.error("Failed to get wallpaper from localStorage", error);
      return THEMES.classic95.wallpaper || THEMES.classic95.colors.background;
    }
  });


  const [isEditing, setIsEditing] = useState(false);
  const [editingFolder, setEditingFolder] = useState<Folder | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const savedEmail = localStorage.getItem(USER_EMAIL_KEY);
    if (savedEmail) {
      setUserEmail(savedEmail);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(FOLDERS_STORAGE_KEY, JSON.stringify(folders));
  }, [folders]);
  
  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, theme.id);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(WALLPAPER_STORAGE_KEY, wallpaper);
  }, [wallpaper]);

  const handleLogin = (email: string) => {
    localStorage.setItem(USER_EMAIL_KEY, email);
    setUserEmail(email);
  };

  const handleLogout = () => {
    localStorage.removeItem(USER_EMAIL_KEY);
    setUserEmail(null);
  };

  const openWindow = (id: string) => {
    const existingWindow = windowStates.find(w => w.id === id);
    if (existingWindow) {
        if(existingWindow.isMinimized) {
            setWindowStates(prev => prev.map(w => w.id === id ? { ...w, isMinimized: false } : w));
        }
    } else {
        setWindowStates(prev => [...prev, { id, isMinimized: false }]);
    }
    focusWindow(id);
  };
  
  const closeWindow = (id: string) => {
    const remainingWindows = windowStates.filter(w => w.id !== id);
    setWindowStates(remainingWindows);
    if (activeWindow === id) {
      setActiveWindow(remainingWindows.length > 0 ? remainingWindows[remainingWindows.length - 1].id : null);
    }
  };

  const focusWindow = (id: string) => {
    setActiveWindow(id);
    setWindowStates(prev => {
      const focused = prev.find(w => w.id === id);
      if (!focused) return prev;
      const others = prev.filter(w => w.id !== id);
      return [...others, { ...focused, isMinimized: false }];
    });
  };

  const minimizeWindow = (id: string) => {
    setWindowStates(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w));
    if (activeWindow === id) {
       const openAndNotMinimized = windowStates.filter(w => w.id !== id && !w.isMinimized);
       setActiveWindow(openAndNotMinimized.length > 0 ? openAndNotMinimized[openAndNotMinimized.length - 1].id : null);
    }
  };

  const addFolder = (folderData: Omit<Folder, 'id' | 'isDeletable'> & { isDeletable?: boolean }) => {
    const newFolder: Folder = {
      ...folderData,
      id: `custom-${Date.now()}`,
      isDeletable: folderData.isDeletable !== false,
    };
    setFolders(prev => [...prev, newFolder]);
  };
  
  const updateFolder = (updatedFolder: Folder) => {
    setFolders(prev => prev.map(f => f.id === updatedFolder.id ? updatedFolder : f));
  };
  
  const deleteFolder = (folderId: string) => {
    setFolders(prev => prev.filter(f => f.id !== folderId));
    if(windowStates.some(w => w.id === folderId)){
        closeWindow(folderId);
    }
  };
  
  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the app? This will restore all folders and themes to their default settings.')) {
        localStorage.removeItem(FOLDERS_STORAGE_KEY);
        localStorage.removeItem(THEME_STORAGE_KEY);
        localStorage.removeItem(WALLPAPER_STORAGE_KEY);
        window.location.reload();
    }
  };
  
  const toggleEditMode = useCallback(() => {
      setIsEditing(prev => !prev);
  }, []);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
       if (event.key === 'Escape') {
        if(editingFolder) {
            setEditingFolder(null);
        } else if (isEditing) {
            setIsEditing(false);
        }
       }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isEditing, editingFolder]);


  useEffect(() => {
    if (userEmail) {
        const customCursor = theme.id === 'dos' 
        ? `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="white"><rect x="0" y="7" width="10" height="2"/></svg>') 4 8, auto`
        : theme.cursor;
        document.body.style.cursor = customCursor;
        document.body.style.fontFamily = theme.font;
        document.body.style.background = wallpaper;
        document.body.style.backgroundSize = 'cover';
        document.body.style.backgroundPosition = 'center';

    }
  }, [theme, userEmail, wallpaper]);

  if (!userEmail) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="w-screen h-screen overflow-hidden" style={{ fontFamily: theme.font }}>
      <main className="w-full h-[calc(100%-40px)] p-4 flex flex-wrap content-start gap-4">
        {folders.map(folder => (
          <Icon key={folder.id} folder={folder} onOpen={openWindow} theme={theme} isEditing={isEditing} onEdit={setEditingFolder} />
        ))}
      </main>

      {windowStates.map(({ id, isMinimized }) => {
        const folder = folders.find(f => f.id === id);
        if (!folder) return null;
        return (
          <Window
            key={id}
            id={id}
            folder={folder}
            onClose={closeWindow}
            onFocus={focusWindow}
            onMinimize={minimizeWindow}
            isActive={id === activeWindow}
            isMinimized={isMinimized}
            addFolder={addFolder}
            theme={theme}
            setTheme={setTheme}
            wallpaper={wallpaper}
            setWallpaper={setWallpaper}
          />
        );
      })}

      {isEditing && editingFolder && (
          <EditModal 
            folder={editingFolder}
            onClose={() => setEditingFolder(null)}
            onSave={updateFolder}
            onDelete={deleteFolder}
            theme={theme}
          />
      )}
      
      <Taskbar
        openWindows={windowStates}
        onFocus={focusWindow}
        activeWindow={activeWindow}
        theme={theme}
        onOpen={openWindow}
        toggleEditMode={toggleEditMode}
        isEditing={isEditing}
        onReset={handleReset}
        folders={folders}
        userEmail={userEmail}
        onLogout={handleLogout}
      />
    </div>
  );
}

export default App;