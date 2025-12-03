'use client';

import { useEffect, useState, useRef } from 'react';
import { useSnippetStore } from '@/lib/stores/snippetStore';
import Fuse from 'fuse.js';
import { Search, X, FileCode, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Snippet } from '@/lib/types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (snippet: Snippet) => void;
}

export function SearchModal({ isOpen, onClose, onSelect }: SearchModalProps) {
  const { snippets } = useSnippetStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Snippet[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const fuse = new Fuse(snippets, {
    keys: ['title', 'description', 'code', 'tags', 'language'],
    threshold: 0.3,
    includeScore: true,
  });

  useEffect(() => {
    if (query.trim()) {
      const searchResults = fuse.search(query);
      setResults(searchResults.map((result) => result.item));
      setSelectedIndex(0);
    } else {
      setResults(snippets.slice(0, 10));
    }
  }, [query, snippets]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        onSelect(results[selectedIndex]);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, selectedIndex, onSelect, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-start justify-center pt-20">
      <div className="w-full max-w-2xl mx-4">
        <div className="bg-gray-900 border border-gray-700 rounded-lg shadow-2xl">
          <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-700">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search snippets... (Press Esc to close)"
              className="flex-1 bg-transparent text-gray-100 placeholder-gray-500 outline-none"
            />
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {results.length === 0 ? (
              <div className="px-4 py-8 text-center text-gray-400">
                No snippets found
              </div>
            ) : (
              <div className="py-2">
                {results.map((snippet, index) => (
                  <button
                    key={snippet.id}
                    onClick={() => {
                      onSelect(snippet);
                      onClose();
                    }}
                    className={cn(
                      'w-full px-4 py-3 text-left hover:bg-gray-800 transition-colors',
                      'flex items-center gap-3',
                      index === selectedIndex && 'bg-gray-800'
                    )}
                  >
                    <FileCode className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-100 font-medium truncate">
                          {snippet.title}
                        </span>
                        {snippet.favorite && (
                          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        )}
                      </div>
                      {snippet.description && (
                        <p className="text-sm text-gray-400 truncate">
                          {snippet.description}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500">
                          {snippet.language}
                        </span>
                        {snippet.tags.length > 0 && (
                          <>
                            <span className="text-gray-600">•</span>
                            <div className="flex gap-1">
                              {snippet.tags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="text-xs text-gray-500"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="px-4 py-2 border-t border-gray-700 text-xs text-gray-500">
            <kbd className="px-1.5 py-0.5 bg-gray-800 rounded">↑↓</kbd> Navigate{' '}
            <kbd className="px-1.5 py-0.5 bg-gray-800 rounded ml-2">Enter</kbd> Select{' '}
            <kbd className="px-1.5 py-0.5 bg-gray-800 rounded ml-2">Esc</kbd> Close
          </div>
        </div>
      </div>
    </div>
  );
}

