'use client';

import { useState, useEffect } from 'react';
import { useSnippetStore } from '@/lib/stores/snippetStore';
import { Button } from '@/app/components/ui/Button';
import { Input } from '@/app/components/ui/Input';
import { CodeViewer } from '@/app/components/CodeViewer';
import { POPULAR_LANGUAGES, DEFAULT_LANGUAGE } from '@/lib/constants';
import type { Snippet } from '@/lib/types';
import { X } from 'lucide-react';

interface SnippetEditorProps {
  snippet?: Snippet | null;
  onClose: () => void;
  onSave: () => void;
}

export function SnippetEditor({ snippet, onClose, onSave }: SnippetEditorProps) {
  const { addSnippet, updateSnippet } = useSnippetStore();
  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    code: string;
    language: string;
    tags: string[];
    favorite: boolean;
  }>({
    title: '',
    description: '',
    code: '',
    language: DEFAULT_LANGUAGE,
    tags: [],
    favorite: false,
  });
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (snippet) {
      setFormData({
        title: snippet.title,
        description: snippet.description || '',
        code: snippet.code,
        language: snippet.language,
        tags: snippet.tags,
        favorite: snippet.favorite,
      });
    }
  }, [snippet]);

  const handleSave = () => {
    if (!formData.title.trim() || !formData.code.trim()) {
      alert('Title and code are required');
      return;
    }

    if (snippet) {
      updateSnippet(snippet.id, formData);
    } else {
      addSnippet(formData);
    }
    onSave();
    onClose();
  };

  const addTag = () => {
    const tag = tagInput.trim();
    if (tag && !formData.tags.includes(tag)) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tag],
      });
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((tag) => tag !== tagToRemove),
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-gray-900 border border-gray-700 rounded-lg shadow-2xl max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h2 className="text-xl font-semibold text-gray-100">
            {snippet ? 'Edit Snippet' : 'New Snippet'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <Input
                label="Title *"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="My awesome snippet"
              />

              <Input
                label="Description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="What does this snippet do?"
              />

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Language *
                </label>
                <select
                  value={formData.language}
                  onChange={(e) =>
                    setFormData({ ...formData, language: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  {POPULAR_LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Code *
                </label>
                <textarea
                  value={formData.code}
                  onChange={(e) =>
                    setFormData({ ...formData, code: e.target.value })
                  }
                  placeholder="Paste your code here..."
                  rows={15}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded text-gray-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-green-500 placeholder:text-gray-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">
                  Tags
                </label>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                    placeholder="Add tag (press Enter)"
                    className="flex-1"
                  />
                  <Button onClick={addTag}>Add</Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-gray-800 text-gray-300 rounded text-sm"
                    >
                      #{tag}
                      <button
                        onClick={() => removeTag(tag)}
                        className="text-gray-400 hover:text-gray-200"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="favorite"
                  checked={formData.favorite}
                  onChange={(e) =>
                    setFormData({ ...formData, favorite: e.target.checked })
                  }
                  className="w-4 h-4 text-green-600 bg-gray-800 border-gray-700 rounded focus:ring-green-500"
                />
                <label htmlFor="favorite" className="text-sm text-gray-400">
                  Mark as favorite
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Preview
              </label>
              <CodeViewer
                snippet={{
                  id: snippet?.id || '',
                  ...formData,
                  createdAt: snippet?.createdAt || new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-700">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Snippet</Button>
        </div>
      </div>
    </div>
  );
}

