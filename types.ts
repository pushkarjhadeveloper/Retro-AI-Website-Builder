import React from 'react';

export enum ContentType {
  TEXT,
  PROJECTS,
  GALLERY,
  SUBJECTS,
  LINKS,
  CHAT,
  FORM,
  THEME_PICKER,
}

export interface Project {
  title: string;
  description: string;
  link?: string;
}

export interface Link {
  platform: string;
  url: string;
}

export interface Folder {
  id: string;
  name: string;
  icon: string;
  contentType: ContentType;
  content: string | Project[] | string[] | Link[] | null;
  isCustom?: boolean;
  isDeletable?: boolean;
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}

export interface ThemeColors {
  background: string;
  textPrimary: string;
  textSecondary: string;
  icon: string;
  windowBg: string;
  windowHeader: string;
  buttonBg: string;
  borderLight: string;
  borderDark: string;
  contentBg: string;
  link: string;
  userChatBubble: string;
  userChatText: string;
  botChatBubble: string;
  botChatText: string;
}

export interface Theme {
  id: string;
  name: string;
  colors: ThemeColors;
  font: string;
  cursor: string;
  windowStyle?: 'classic' | 'modern';
  wallpaper?: string;
}

export interface WindowState {
    id: string;
    isMinimized: boolean;
}