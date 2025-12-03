'use client';

import { useEffect, useState } from 'react';
import { codeToHtml } from 'shiki';
import type { Snippet } from '@/lib/types';

interface CodeViewerProps {
  snippet: Snippet;
}

export function CodeViewer({ snippet }: CodeViewerProps) {
  const [highlightedCode, setHighlightedCode] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (snippet.code) {
      setIsLoading(true);
      codeToHtml(snippet.code, {
        lang: snippet.language,
        theme: 'github-dark',
      })
        .then((html) => {
          setHighlightedCode(html);
          setIsLoading(false);
        })
        .catch((error) => {
          console.error('Failed to highlight code:', error);
          // Fallback to plain text
          setHighlightedCode(`<pre><code>${snippet.code}</code></pre>`);
          setIsLoading(false);
        });
    }
  }, [snippet.code, snippet.language]);

  return (
    <div className="relative">
      <div className="absolute top-2 right-2 flex gap-2">
        <span className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded">
          {snippet.language}
        </span>
      </div>
      <div
        className="p-4 bg-gray-900 rounded-lg border border-gray-700 overflow-x-auto"
        dangerouslySetInnerHTML={{ __html: highlightedCode }}
      />
    </div>
  );
}

