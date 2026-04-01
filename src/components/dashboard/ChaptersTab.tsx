import { Play, Clock } from 'lucide-react'
import type { ParsedVideo } from '../../types/video'
import { fmtHMS } from '../../hooks/useFormatTime'

interface Props {
  data: ParsedVideo
  currentTime: number
  onSeek: (sec: number) => void
}

export function ChaptersTab({ data, currentTime, onSeek }: Props) {
  const { chapters, cards } = data

  return (
    <div className="p-6 space-y-4 max-w-3xl">
      {chapters.map((ch, idx) => {
        const isActive = currentTime >= ch.startSec && currentTime < ch.endSec
        const chCards = cards.filter(c => c.chapterId === ch.id)
        const durationMin = Math.round((ch.endSec - ch.startSec) / 60)

        return (
          <div
            key={ch.id}
            className="bg-white rounded-xl border overflow-hidden transition-shadow"
            style={{
              borderColor: isActive ? 'var(--brand)' : 'var(--border)',
              boxShadow: isActive ? '0 0 0 1px var(--brand), 0 4px 12px rgba(79,70,229,0.08)' : 'none',
            }}
          >
            {/* Chapter header */}
            <button
              onClick={() => onSeek(ch.startSec)}
              className="w-full flex items-center gap-4 p-4 text-left group hover:bg-gray-50/50 transition-colors"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-[14px] font-bold text-white"
                style={{ background: isActive ? 'var(--brand)' : '#D1D5DB' }}
              >
                {idx + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[14px] font-semibold" style={{ color: isActive ? 'var(--brand)' : 'var(--text-primary)' }}>
                  {ch.title}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[11px] font-mono" style={{ color: 'var(--text-tertiary)' }}>{fmtHMS(ch.startSec)}</span>
                  <Clock size={10} style={{ color: 'var(--text-tertiary)' }} />
                  <span className="text-[11px]" style={{ color: 'var(--text-tertiary)' }}>{durationMin} min</span>
                </div>
              </div>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'rgba(79,70,229,0.08)' }}>
                <Play size={14} style={{ color: 'var(--brand)' }} />
              </div>
            </button>

            {/* Summary + related cards */}
            <div className="px-4 pb-4 pt-0 border-t" style={{ borderColor: 'var(--border)' }}>
              <p className="text-[13px] leading-relaxed mt-3" style={{ color: 'var(--text-secondary)' }}>
                {ch.summary}
              </p>
              {chCards.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {chCards.map(card => (
                    <span
                      key={card.id}
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(79,70,229,0.08)', color: 'var(--brand)' }}
                    >
                      {card.title}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
