import { useState } from 'react'
import { Play, Tag, ChevronDown, ChevronUp } from 'lucide-react'
import type { ParsedVideo } from '../../types/video'
import { fmtHMS } from '../../hooks/useFormatTime'

interface Props {
  data: ParsedVideo
  onSeek: (sec: number) => void
}

const DIFF_COLORS = {
  basic: { bg: '#ECFDF5', text: '#059669', label: 'Basic' },
  intermediate: { bg: '#EFF6FF', text: '#2563EB', label: 'Intermediate' },
  advanced: { bg: '#FEF3C7', text: '#D97706', label: 'Advanced' },
}

export function CardsTab({ data, onSeek }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [filter, setFilter] = useState<'all' | 'basic' | 'intermediate' | 'advanced'>('all')

  const filtered = filter === 'all'
    ? data.cards
    : data.cards.filter(c => c.difficulty === filter)

  return (
    <div className="p-6 max-w-3xl">
      {/* Filter bar */}
      <div className="flex items-center gap-2 mb-4">
        {(['all', 'basic', 'intermediate', 'advanced'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="text-[11px] font-medium px-3 py-1.5 rounded-lg border transition-colors capitalize"
            style={{
              borderColor: filter === f ? 'var(--brand)' : 'var(--border)',
              background: filter === f ? 'rgba(79,70,229,0.06)' : 'white',
              color: filter === f ? 'var(--brand)' : 'var(--text-secondary)',
            }}
          >
            {f === 'all' ? `All (${data.cards.length})` : `${DIFF_COLORS[f].label} (${data.cards.filter(c => c.difficulty === f).length})`}
          </button>
        ))}
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-2 gap-3">
        {filtered.map(card => {
          const expanded = expandedId === card.id
          const diff = DIFF_COLORS[card.difficulty]
          const chapter = data.chapters.find(ch => ch.id === card.chapterId)

          return (
            <div
              key={card.id}
              className="bg-white rounded-xl border overflow-hidden transition-shadow hover:shadow-sm"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="p-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="text-[13px] font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>
                    {card.title}
                  </h4>
                  <span
                    className="text-[9px] font-bold px-1.5 py-0.5 rounded shrink-0"
                    style={{ background: diff.bg, color: diff.text }}
                  >
                    {diff.label}
                  </span>
                </div>

                {/* Content (collapsed / expanded) */}
                <p
                  className="text-[12px] leading-relaxed whitespace-pre-line"
                  style={{
                    color: 'var(--text-secondary)',
                    display: '-webkit-box',
                    WebkitLineClamp: expanded ? 999 : 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {card.content}
                </p>

                <button
                  onClick={() => setExpandedId(expanded ? null : card.id)}
                  className="flex items-center gap-1 mt-2 text-[11px] font-medium"
                  style={{ color: 'var(--brand)' }}
                >
                  {expanded ? <><ChevronUp size={12} /> Less</> : <><ChevronDown size={12} /> More</>}
                </button>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between px-4 py-2 border-t" style={{ borderColor: 'var(--border)', background: 'var(--surface-dim)' }}>
                <div className="flex items-center gap-1.5">
                  <Tag size={10} style={{ color: 'var(--text-tertiary)' }} />
                  <span className="text-[10px]" style={{ color: 'var(--text-tertiary)' }}>
                    {card.tags.slice(0, 2).join(', ')}
                  </span>
                </div>
                <button
                  onClick={() => onSeek(card.timestampSec)}
                  className="flex items-center gap-1 text-[10px] font-medium px-2 py-1 rounded-md hover:bg-white transition-colors"
                  style={{ color: 'var(--brand)' }}
                >
                  <Play size={10} />
                  {chapter?.title ? `${fmtHMS(card.timestampSec)}` : fmtHMS(card.timestampSec)}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
