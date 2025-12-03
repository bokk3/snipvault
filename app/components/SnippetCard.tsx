'use client';

import { useSnippetStore } from '@/lib/stores/snippetStore';
import { copyToClipboard, cn } from '@/lib/utils';
import { Copy, Star, Trash2, Edit } from 'lucide-react';
import { Button } from '@/app/components/ui/Button';
import type { Snippet } from '@/lib/types';

interface SnippetCardProps {
  snippet: Snippet;
  onSelect: (snippet: Snippet) => void;
}

export function SnippetCard({ snippet, onSelect }: SnippetCardProps) {
  const { deleteSnippet, toggleFavorite } = useSnippetStore();

  const handleCopy = async () => {
    await copyToClipboard(snippet.code);
    // Could add a toast notification here
  };

  const handleDelete = () => {
    if (confirm(`Delete "${snippet.title}"?`)) {
      deleteSnippet(snippet.id);
    }
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 hover:border-gray-600 transition-colors">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-gray-100 font-medium truncate">
              {snippet.title}
            </h3>
            {snippet.favorite && (
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 flex-shrink-0" />
            )}
          </div>
          {snippet.description && (
            <p className="text-sm text-gray-400 mt-1 line-clamp-2">
              {snippet.description}
            </p>
          )}
        </div>
        <div className="flex gap-1 ml-2">
          <button
            onClick={() => toggleFavorite(snippet.id)}
            className="p-1 text-gray-400 hover:text-yellow-400"
            title="Toggle favorite"
          >
            <Star
              className={cn(
                'w-4 h-4',
                snippet.favorite && 'fill-yellow-400 text-yellow-400'
              )}
            />
          </button>
          <button
            onClick={() => onSelect(snippet)}
            className="p-1 text-gray-400 hover:text-green-400"
            title="Edit"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            className="p-1 text-gray-400 hover:text-red-400"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mb-3">
        <pre className="text-xs text-gray-500 bg-gray-900 p-2 rounded overflow-x-auto font-mono">
          <code>{snippet.code.slice(0, 100)}{snippet.code.length > 100 ? '...' : ''}</code>
        </pre>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs px-2 py-0.5 bg-gray-700 text-gray-300 rounded">
            {snippet.language}
          </span>
          {snippet.tags.length > 0 && (
            <div className="flex gap-1">
              {snippet.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-gray-500"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <Button
          size="sm"
          variant="secondary"
          onClick={handleCopy}
        >
          <Copy className="w-3 h-3 mr-1" />
          Copy
        </Button>
      </div>
    </div>
  );
}

