import React, { useRef } from 'react';
import { Theme } from '../types';
import { THEMES, PRESET_WALLPAPERS } from '../themes';

interface ThemePickerProps {
  setTheme: (theme: Theme) => void;
  currentTheme: Theme;
  setWallpaper: (wallpaper: string) => void;
  currentWallpaper: string;
}

const ThemePreview: React.FC<{ theme: Theme, onSelect: () => void, isActive: boolean }> = ({ theme, onSelect, isActive }) => {
    return (
        <button
            onClick={onSelect}
            className={`p-2 border-2 w-full text-left ${isActive ? 'ring-2 ring-offset-2' : ''}`}
            style={{
                borderColor: isActive ? theme.colors.link : theme.colors.borderDark,
                background: theme.colors.buttonBg,
                // Fix: 'ringColor' is not a valid CSS property for inline styles. Use '--tw-ring-color' for Tailwind.
                '--tw-ring-color': theme.colors.link,
            }}
        >
            <div className="flex items-center space-x-3">
                <div className="w-10 h-10 border-2 flex-shrink-0" style={{ background: theme.wallpaper || theme.colors.background, borderColor: theme.colors.borderDark, backgroundSize: 'cover' }}>
                  <div className="w-full h-2" style={{background: theme.colors.windowHeader}}></div>
                </div>
                <span style={{ color: theme.colors.textPrimary }}>{theme.name}</span>
            </div>
        </button>
    )
}

const WallpaperPreview: React.FC<{ name: string, value: string, onSelect: () => void, isActive: boolean, theme: Theme }> = ({ name, value, onSelect, isActive, theme }) => {
    return (
        <button
            onClick={onSelect}
            className={`p-1 border-2 w-full text-left relative ${isActive ? 'ring-2 ring-offset-1' : ''}`}
            style={{
                borderColor: isActive ? theme.colors.link : theme.colors.borderDark,
                height: '50px',
                background: value,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                // Fix: 'ringColor' is not a valid CSS property for inline styles. Use '--tw-ring-color' for Tailwind.
                '--tw-ring-color': theme.colors.link,
            }}
        >
            <span className="absolute bottom-1 left-1 text-xs px-1 py-0.5" style={{backgroundColor: 'rgba(0,0,0,0.5)', color: 'white', textShadow: '1px 1px 1px black'}}>
                {name}
            </span>
        </button>
    )
}

const ThemePicker: React.FC<ThemePickerProps> = ({ setTheme, currentTheme, setWallpaper, currentWallpaper }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleThemeSelect = (selectedTheme: Theme) => {
    setTheme(selectedTheme);
    setWallpaper(selectedTheme.wallpaper || selectedTheme.colors.background);
  };
  
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
        if (file.size > 5 * 1024 * 1024) {
            alert("Image is too large (max 5MB). Please choose a smaller file.");
            return;
        }
        const reader = new FileReader();
        reader.onload = (e) => {
            const result = e.target?.result as string;
            setWallpaper(`url(${result})`);
        };
        reader.readAsDataURL(file);
    }
  };

  const osThemes = [THEMES.classic95, THEMES.macClassic];
  const colorSchemes = [THEMES.monoCrt, THEMES.cyberpunk, THEMES.vaporwave, THEMES.dos];

  const { colors } = currentTheme;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-bold text-lg mb-2" style={{ color: colors.textPrimary }}>OS Theme</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {osThemes.map(theme => (
                <ThemePreview key={theme.id} theme={theme} onSelect={() => handleThemeSelect(theme)} isActive={currentTheme.id === theme.id} />
            ))}
        </div>
      </div>
      <div>
        <h3 className="font-bold text-lg mb-2" style={{ color: colors.textPrimary }}>Color Scheme</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {colorSchemes.map(theme => (
                <ThemePreview key={theme.id} theme={theme} onSelect={() => handleThemeSelect(theme)} isActive={currentTheme.id === theme.id} />
            ))}
        </div>
      </div>
      <div>
        <h3 className="font-bold text-lg mb-2" style={{ color: colors.textPrimary }}>Wallpaper</h3>
        <div className="grid grid-cols-3 gap-2">
            {PRESET_WALLPAPERS.map(wp => (
                <WallpaperPreview 
                    key={wp.name} 
                    {...wp} 
                    onSelect={() => setWallpaper(wp.value)}
                    isActive={currentWallpaper === wp.value}
                    theme={currentTheme}
                />
            ))}
        </div>
        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />
        <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full px-4 py-2 mt-3"
            style={{
                background: colors.buttonBg,
                borderTop: `2px solid ${colors.borderLight}`,
                borderLeft: `2px solid ${colors.borderLight}`,
                borderRight: `2px solid ${colors.borderDark}`,
                borderBottom: `2px solid ${colors.borderDark}`,
            }}
        >
            Upload Custom Wallpaper...
        </button>
      </div>
    </div>
  );
};

export default ThemePicker;