'use client';

import { LowSync } from 'lowdb';
import { JSONFileSync } from 'lowdb/node';
import { nanoid } from 'nanoid';
import type { Snippet, SnippetCollection, SnippetData } from '@/lib/types';

// For browser environment, we'll use localStorage instead
// LowDB requires Node.js, so we'll create a browser-compatible version

const STORAGE_KEY = 'snipvault-data';

const defaultData: SnippetData = {
  snippets: [],
  collections: [],
};

export class SnippetDB {
  private data: SnippetData = defaultData;

  constructor() {
    this.load();
  }

  private load(): void {
    if (typeof window === 'undefined') {
      this.data = defaultData;
      return;
    }

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      this.data = stored ? JSON.parse(stored) : defaultData;
    } catch (error) {
      console.error('Failed to load data:', error);
      this.data = defaultData;
    }
  }

  private save(): void {
    if (typeof window === 'undefined') return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (error) {
      console.error('Failed to save data:', error);
    }
  }

  // Snippet operations
  getSnippets(): Snippet[] {
    return this.data.snippets;
  }

  getSnippet(id: string): Snippet | undefined {
    return this.data.snippets.find((s) => s.id === id);
  }

  addSnippet(snippet: Omit<Snippet, 'id' | 'createdAt' | 'updatedAt'>): Snippet {
    const now = new Date().toISOString();
    const newSnippet: Snippet = {
      ...snippet,
      id: nanoid(),
      createdAt: now,
      updatedAt: now,
    };
    this.data.snippets.push(newSnippet);
    this.save();
    return newSnippet;
  }

  updateSnippet(id: string, updates: Partial<Snippet>): Snippet | null {
    const index = this.data.snippets.findIndex((s) => s.id === id);
    if (index === -1) return null;

    this.data.snippets[index] = {
      ...this.data.snippets[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.save();
    return this.data.snippets[index];
  }

  deleteSnippet(id: string): boolean {
    const index = this.data.snippets.findIndex((s) => s.id === id);
    if (index === -1) return false;

    this.data.snippets.splice(index, 1);
    this.save();
    return true;
  }

  // Collection operations
  getCollections(): SnippetCollection[] {
    return this.data.collections;
  }

  addCollection(collection: Omit<SnippetCollection, 'id' | 'createdAt' | 'updatedAt'>): SnippetCollection {
    const now = new Date().toISOString();
    const newCollection: SnippetCollection = {
      ...collection,
      id: nanoid(),
      createdAt: now,
      updatedAt: now,
    };
    this.data.collections.push(newCollection);
    this.save();
    return newCollection;
  }

  deleteCollection(id: string): boolean {
    const index = this.data.collections.findIndex((c) => c.id === id);
    if (index === -1) return false;

    this.data.collections.splice(index, 1);
    this.save();
    return true;
  }
}

// Singleton instance
let dbInstance: SnippetDB | null = null;

export function getDB(): SnippetDB {
  if (!dbInstance) {
    dbInstance = new SnippetDB();
  }
  return dbInstance;
}

