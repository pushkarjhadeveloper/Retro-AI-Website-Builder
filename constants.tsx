
import React from 'react';
import { Folder, ContentType } from './types';

export const ICONS = {
  FILE_TEXT: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
  FOLDER_PROJECTS: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" /></svg>,
  GALLERY: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  MUSIC: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 6l12-3" /></svg>,
  COMICS: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  DEGREE: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20M1 12l5.373 2.986M23 12l-5.373 2.986" /></svg>,
  CONNECT: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>,
  CHATBOT: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
  ADD_FOLDER: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>,
  THEME: <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>,
};


export const INITIAL_FOLDERS: Folder[] = [
  {
    id: 'about',
    name: 'About.exe',
    icon: 'FILE_TEXT',
    contentType: ContentType.TEXT,
    content: "Hi there! I'm a student passionate about building cool things. This is my corner of the internet, a retro-desktop inspired portfolio to showcase my journey and creations. Feel free to click around and explore!",
    isDeletable: true,
  },
  {
    id: 'projects',
    name: 'Projects',
    icon: 'FOLDER_PROJECTS',
    contentType: ContentType.PROJECTS,
    content: [
      { title: 'Project One', description: 'A brief description of the first project.' },
      { title: 'Project Two', description: 'A brief description of the second project.' },
    ],
    isDeletable: true,
  },
  {
    id: 'gallery',
    name: 'Gallery',
    icon: 'GALLERY',
    contentType: ContentType.GALLERY,
    content: [
      'https://picsum.photos/seed/picsum1/200/300',
      'https://picsum.photos/seed/picsum2/300/200',
      'https://picsum.photos/seed/picsum3/250/250',
    ],
    isDeletable: true,
  },
  {
    id: 'lyrics',
    name: 'Lyrics.txt',
    icon: 'MUSIC',
    contentType: ContentType.TEXT,
    content: 'A space for creative writing, favorite song lyrics, or a personal playlist.',
    isDeletable: true,
  },
  {
    id: 'comics',
    name: 'Comics',
    icon: 'COMICS',
    contentType: ContentType.TEXT,
    content: "What's brown and sticky? A stick.",
    isDeletable: true,
  },
  {
    id: 'degree',
    name: 'Degree',
    icon: 'DEGREE',
    contentType: ContentType.SUBJECTS,
    content: ['Data Structures', 'Algorithms', 'Web Development', 'Database Systems'],
    isDeletable: true,
  },
  {
    id: 'connect',
    name: 'Connect.me',
    icon: 'CONNECT',
    contentType: ContentType.LINKS,
    content: [
      { platform: 'GitHub', url: '#' },
      { platform: 'LinkedIn', url: '#' },
    ],
    isDeletable: true,
  },
  {
    id: 'chatbot',
    name: 'AI_Helper.bot',
    icon: 'CHATBOT',
    contentType: ContentType.CHAT,
    content: null,
    isDeletable: false,
  },
   {
    id: 'add_folder',
    name: 'Add Folder',
    icon: 'ADD_FOLDER',
    contentType: ContentType.FORM,
    content: null,
    isDeletable: false,
  },
  {
    id: 'themes',
    name: 'Appearance',
    icon: 'THEME',
    contentType: ContentType.THEME_PICKER,
    content: null,
    isDeletable: false,
  },
];