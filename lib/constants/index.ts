// Popular programming languages for syntax highlighting
export const POPULAR_LANGUAGES = [
  'javascript',
  'typescript',
  'python',
  'java',
  'cpp',
  'c',
  'csharp',
  'go',
  'rust',
  'php',
  'ruby',
  'swift',
  'kotlin',
  'dart',
  'html',
  'css',
  'scss',
  'json',
  'yaml',
  'xml',
  'markdown',
  'bash',
  'shell',
  'sql',
  'dockerfile',
  'nginx',
  'git',
  'diff',
] as const;

export type Language = (typeof POPULAR_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = 'javascript';

