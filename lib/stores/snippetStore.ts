'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { nanoid } from 'nanoid';
import type { Snippet, SnippetCollection } from '@/lib/types';

interface SnippetState {
  snippets: Snippet[];
  collections: SnippetCollection[];
  selectedSnippet: Snippet | null;
}

interface SnippetActions {
  // Snippet operations
  addSnippet: (snippet: Omit<Snippet, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateSnippet: (id: string, updates: Partial<Snippet>) => void;
  deleteSnippet: (id: string) => void;
  getSnippet: (id: string) => Snippet | undefined;
  setSelectedSnippet: (snippet: Snippet | null) => void;
  toggleFavorite: (id: string) => void;

  // Collection operations
  addCollection: (collection: Omit<SnippetCollection, 'id' | 'createdAt' | 'updatedAt'>) => void;
  deleteCollection: (id: string) => void;
  addSnippetToCollection: (collectionId: string, snippetId: string) => void;
  removeSnippetFromCollection: (collectionId: string, snippetId: string) => void;
}

export const useSnippetStore = create<SnippetState & SnippetActions>()(
  persist(
    (set, get) => ({
      snippets: [],
      collections: [],
      selectedSnippet: null,

      addSnippet: (snippetData) => {
        const now = new Date().toISOString();
        const snippet: Snippet = {
          ...snippetData,
          id: nanoid(),
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          snippets: [...state.snippets, snippet],
        }));
      },

      updateSnippet: (id, updates) => {
        set((state) => ({
          snippets: state.snippets.map((s) =>
            s.id === id
              ? { ...s, ...updates, updatedAt: new Date().toISOString() }
              : s
          ),
          selectedSnippet:
            state.selectedSnippet?.id === id
              ? { ...state.selectedSnippet, ...updates, updatedAt: new Date().toISOString() }
              : state.selectedSnippet,
        }));
      },

      deleteSnippet: (id) => {
        set((state) => ({
          snippets: state.snippets.filter((s) => s.id !== id),
          selectedSnippet:
            state.selectedSnippet?.id === id ? null : state.selectedSnippet,
        }));
      },

      getSnippet: (id) => {
        return get().snippets.find((s) => s.id === id);
      },

      setSelectedSnippet: (snippet) => {
        set({ selectedSnippet: snippet });
      },

      toggleFavorite: (id) => {
        const snippet = get().snippets.find((s) => s.id === id);
        if (snippet) {
          get().updateSnippet(id, { favorite: !snippet.favorite });
        }
      },

      addCollection: (collectionData) => {
        const now = new Date().toISOString();
        const collection: SnippetCollection = {
          ...collectionData,
          id: nanoid(),
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          collections: [...state.collections, collection],
        }));
      },

      deleteCollection: (id) => {
        set((state) => ({
          collections: state.collections.filter((c) => c.id !== id),
        }));
      },

      addSnippetToCollection: (collectionId, snippetId) => {
        set((state) => ({
          collections: state.collections.map((c) =>
            c.id === collectionId
              ? {
                  ...c,
                  snippetIds: [...c.snippetIds, snippetId],
                  updatedAt: new Date().toISOString(),
                }
              : c
          ),
        }));
      },

      removeSnippetFromCollection: (collectionId, snippetId) => {
        set((state) => ({
          collections: state.collections.map((c) =>
            c.id === collectionId
              ? {
                  ...c,
                  snippetIds: c.snippetIds.filter((id) => id !== snippetId),
                  updatedAt: new Date().toISOString(),
                }
              : c
          ),
        }));
      },
    }),
    {
      name: 'snipvault-storage',
    }
  )
);

