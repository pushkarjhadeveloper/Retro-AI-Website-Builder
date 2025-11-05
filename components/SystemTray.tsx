import React, { useState, useEffect } from 'react';
import { Theme } from '../types';


const WifiIcon = ({ isOnline, color }: { isOnline: boolean; color: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {isOnline ? (
      <>
        <path d="M5 12.55a11 11 0 0 1 14.08 0"></path>
        <path d="M1.42 9a16 16 0 0 1 21.16 0"></path>
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
        <line x1="12" y1="20" x2="12.01" y2="20"></line>
      </>
    ) : (
       <>
        <line x1="1" y1="1" x2="23" y2="23"></line>
        <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"></path>
        <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"></path>
        <path d="M10.71 5.05A16 16 0 0 1 22.58 9"></path>
        <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"></path>
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
        <line x1="12" y1="20" x2="12.01" y2="20"></line>
      </>
    )}
  </svg>
);


const BatteryIcon = ({ level, isCharging, color }: { level: number, isCharging: boolean, color: string }) => {
    const width = Math.max(0, level * 18);
    return (
        <div style={{ position: 'relative', width: 24, height: 20 }}>
            <svg width="24" height="20" viewBox="0 0 24 12" fill="none" stroke={color} strokeWidth="1">
                <rect x="1" y="1" width="20" height="10" rx="2" ry="2" fill="transparent"></rect>
                <line x1="22" y1="4" x2="22" y2="8"></line>
                <rect x="2" y="2" width={width} height="8" rx="1" ry="1" fill={color}></rect>
            </svg>
            {isCharging && (
                <svg width="12" height="12" viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1" style={{ position: 'absolute', top: 4, left: 6 }}>
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </svg>
            )}
        </div>
    );
};


interface SystemTrayProps {
  theme: Theme;
}

const SystemTray: React.FC<SystemTrayProps> = ({ theme }) => {
  const [time, setTime] = useState(new Date());
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [batteryLevel, setBatteryLevel] = useState(1);
  const [isCharging, setIsCharging] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000); // Update every second
    
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    let battery: any = null;
    const updateBatteryStatus = () => {
        setBatteryLevel(battery.level);
        setIsCharging(battery.charging);
    };

    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((bat: any) => {
        battery = bat;
        updateBatteryStatus();
        battery.addEventListener('levelchange', updateBatteryStatus);
        battery.addEventListener('chargingchange', updateBatteryStatus);
      });
    }

    return () => {
      clearInterval(timer);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      if (battery) {
          battery.removeEventListener('levelchange', updateBatteryStatus);
          battery.removeEventListener('chargingchange', updateBatteryStatus);
      }
    };
  }, []);

  const formattedTime = time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const { colors } = theme;
  
  const trayStyle = {
      borderTop: `2px solid ${colors.borderDark}`,
      borderLeft: `2px solid ${colors.borderDark}`,
      borderRight: `2px solid ${colors.borderLight}`,
      borderBottom: `2px solid ${colors.borderLight}`,
      color: colors.textPrimary,
  };

  return (
    <div
      className="px-2 py-1 text-sm flex items-center space-x-2"
      style={trayStyle}
    >
      <div title={`Network: ${isOnline ? 'Connected' : 'Offline'}`}>
        <WifiIcon isOnline={isOnline} color={colors.textPrimary} />
      </div>
      <div title={`Battery: ${Math.round(batteryLevel * 100)}%${isCharging ? ' (Charging)' : ''}`}>
        <BatteryIcon level={batteryLevel} isCharging={isCharging} color={colors.textPrimary} />
      </div>
      <span>{formattedTime}</span>
    </div>
  );
};

export default SystemTray;
