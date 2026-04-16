'use client';

import { Button } from 'antd';
import { MoonFilled, SunFilled } from '@ant-design/icons';
import { useTheme } from './themeProvider';

export function ThemeToggle() {
  const { themeMode, toggleTheme } = useTheme();
  const isDark = themeMode === 'dark';

  return (
    <Button
      type="text"
      shape="circle"
      onClick={toggleTheme}
      aria-label={`Alternar para modo ${isDark ? 'claro' : 'escuro'}`}
      icon={isDark ? <SunFilled /> : <MoonFilled />}
    />
  );
}
