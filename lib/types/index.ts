export interface Snippet {
  id: string;
  title: string;
  description?: string;
  code: string;
  language: string; // Can be any language identifier supported by Shiki
  tags: string[];
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SnippetCollection {
  id: string;
  name: string;
  description?: string;
  snippetIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SnippetData {
  snippets: Snippet[];
  collections: SnippetCollection[];
}

