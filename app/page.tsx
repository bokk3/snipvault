'use client';

import { useState, useEffect } from 'react';
import { useSnippetStore } from '@/lib/stores/snippetStore';
import { SnippetCard } from '@/app/components/SnippetCard';
import { SnippetEditor } from '@/app/components/SnippetEditor';
import { SearchModal } from '@/app/components/SearchModal';
import { Button } from '@/app/components/ui/Button';
import { Input } from '@/app/components/ui/Input';
import { Plus, Search, Star, Filter } from 'lucide-react';
import type { Snippet } from '@/lib/types';

export default function HomePage() {
  const { snippets, setSelectedSnippet, selectedSnippet } = useSnippetStore();
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'favorites'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');

  // Handle Cmd+K / Ctrl+K for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredSnippets = snippets.filter((snippet) => {
    if (filter === 'favorites' && !snippet.favorite) return false;
    if (selectedLanguage !== 'all' && snippet.language !== selectedLanguage) return false;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        snippet.title.toLowerCase().includes(query) ||
        snippet.description?.toLowerCase().includes(query) ||
        snippet.code.toLowerCase().includes(query) ||
        snippet.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }
    return true;
  });

  const languages = Array.from(new Set(snippets.map((s) => s.language))).sort();

  const handleSelectSnippet = (snippet: Snippet) => {
    setSelectedSnippet(snippet);
    setIsEditorOpen(true);
  };

  const handleNewSnippet = () => {
    setSelectedSnippet(null);
    setIsEditorOpen(true);
  };

  const handleCloseEditor = () => {
    setIsEditorOpen(false);
    setSelectedSnippet(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-green-400 font-mono">
                SnipVault
              </h1>
              <p className="text-gray-400 mt-1">
                Your code snippet library
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                onClick={() => setIsSearchOpen(true)}
                title="Search (Cmd+K)"
              >
                <Search className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden sm:inline ml-2 px-1.5 py-0.5 bg-gray-800 rounded text-xs">
                  ⌘K
                </kbd>
              </Button>
              <Button onClick={handleNewSnippet}>
                <Plus className="w-4 h-4 mr-2" />
                New Snippet
              </Button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex-1 min-w-[200px]">
              <Input
                placeholder="Search snippets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                  filter === 'all'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                All ({snippets.length})
              </button>
              <button
                onClick={() => setFilter('favorites')}
                className={`px-3 py-2 rounded text-sm font-medium transition-colors flex items-center gap-1 ${
                  filter === 'favorites'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <Star className="w-4 h-4" />
                Favorites ({snippets.filter((s) => s.favorite).length})
              </button>
            </div>
            {languages.length > 0 && (
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="px-3 py-2 bg-gray-800 border border-gray-700 rounded text-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="all">All Languages</option>
                {languages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* Snippets Grid */}
        {filteredSnippets.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-500 mb-4">
              {snippets.length === 0 ? (
                <>
                  <p className="text-lg mb-2">No snippets yet</p>
                  <p className="text-sm">Create your first snippet to get started</p>
                </>
              ) : (
                <>
                  <p className="text-lg mb-2">No snippets match your filters</p>
                  <p className="text-sm">Try adjusting your search or filters</p>
                </>
              )}
            </div>
            {snippets.length === 0 && (
              <Button onClick={handleNewSnippet} className="mt-4">
                <Plus className="w-4 h-4 mr-2" />
                Create First Snippet
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSnippets.map((snippet) => (
              <SnippetCard
                key={snippet.id}
                snippet={snippet}
                onSelect={handleSelectSnippet}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      {isEditorOpen && (
        <SnippetEditor
          snippet={selectedSnippet}
          onClose={handleCloseEditor}
          onSave={() => {
            // Editor handles closing
          }}
        />
      )}

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelect={(snippet) => {
          handleSelectSnippet(snippet);
          setIsSearchOpen(false);
        }}
      />
    </div>
  );
}
