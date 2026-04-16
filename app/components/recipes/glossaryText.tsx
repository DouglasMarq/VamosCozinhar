'use client';

import { Tooltip } from 'antd';
import { FLAT_GLOSSARY } from '@/lib/glossary';

const sortedGlossary = [...FLAT_GLOSSARY].sort(
  (a, b) => b.surface.length - a.surface.length
);

function escapeRegex(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const glossaryPattern = new RegExp(
  `(?<![\\p{L}\\p{N}])(${sortedGlossary
    .map(e => escapeRegex(e.surface))
    .join('|')})(?![\\p{L}\\p{N}])`,
  'giu'
);

const surfaceIndex = new Map(
  sortedGlossary.map(e => [e.surface.toLowerCase(), e.explanation])
);

type Part =
  | { kind: 'text'; value: string }
  | { kind: 'term'; match: string; explanation: string };

function tokenize(text: string): Part[] {
  const parts: Part[] = [];
  let lastIndex = 0;

  for (const m of text.matchAll(glossaryPattern)) {
    const start = m.index ?? 0;
    if (start > lastIndex) {
      parts.push({ kind: 'text', value: text.slice(lastIndex, start) });
    }
    const match = m[0];
    const explanation = surfaceIndex.get(match.toLowerCase());
    if (explanation) {
      parts.push({ kind: 'term', match, explanation });
    } else {
      parts.push({ kind: 'text', value: match });
    }
    lastIndex = start + match.length;
  }

  if (lastIndex < text.length) {
    parts.push({ kind: 'text', value: text.slice(lastIndex) });
  }

  return parts;
}

interface Props {
  text: string;
}

export default function GlossaryText({ text }: Props) {
  const parts = tokenize(text);

  return (
    <>
      {parts.map((p, i) =>
        p.kind === 'text' ? (
          <span key={i}>{p.value}</span>
        ) : (
          <Tooltip key={i} title={p.explanation}>
            <span
              tabIndex={0}
              className="border-b border-dotted border-amber-500 text-amber-700 dark:text-amber-400 cursor-help underline-offset-4 focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-sm"
            >
              {p.match}
            </span>
          </Tooltip>
        )
      )}
    </>
  );
}
