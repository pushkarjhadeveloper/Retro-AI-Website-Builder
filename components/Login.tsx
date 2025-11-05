import React, { useState } from 'react';
import { THEMES } from '../themes';

interface LoginProps {
  onLogin: (email: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const theme = THEMES.classic95; // Use a default theme for the login page
  const { colors } = theme;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === '' || !email.includes('@')) {
      setError('Please enter a valid student email.');
      return;
    }
    setError('');
    onLogin(email);
  };

  const inputStyle = {
    borderTop: `2px solid ${colors.borderDark}`,
    borderLeft: `2px solid ${colors.borderDark}`,
    borderBottom: `2px solid ${colors.borderLight}`,
    borderRight: `2px solid ${colors.borderLight}`,
    backgroundColor: colors.contentBg,
    color: colors.textPrimary,
  };

  const buttonStyle = {
    background: colors.buttonBg,
    borderTop: `2px solid ${colors.borderLight}`,
    borderLeft: `2px solid ${colors.borderLight}`,
    borderRight: `2px solid ${colors.borderDark}`,
    borderBottom: `2px solid ${colors.borderDark}`,
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center" style={{ fontFamily: theme.font, background: theme.colors.background }}>
      <div className="w-[400px] max-w-[90vw]" style={{ ...buttonStyle, background: colors.windowBg, padding: '2px' }}>
        <div className="flex items-center justify-between p-1" style={{ background: colors.windowHeader, color: colors.textSecondary }}>
          <h1 className="font-bold text-sm pl-1">Welcome!</h1>
        </div>
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-center font-bold text-lg" style={{ color: colors.textPrimary }}>Login to RetroSite</h2>
            <div>
              <label htmlFor="email" className="block mb-2" style={{ color: colors.textPrimary }}>Student Email:</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 focus:outline-none"
                style={inputStyle}
                placeholder="you@university.edu"
              />
            </div>
            {error && <p className="text-sm" style={{ color: 'red' }}>{error}</p>}
            <button
              type="submit"
              className="w-full px-4 py-2 font-bold"
              style={buttonStyle}
            >
              Enter
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
