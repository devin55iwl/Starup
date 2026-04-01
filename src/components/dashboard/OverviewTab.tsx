import { Lightbulb, BookOpen, Clock, LayoutGrid, Play } from 'lucide-react'
import type { ParsedVideo } from '../../types/video'
import { fmtHMS } from '../../hooks/useFormatTime'

interface Props {
  data: ParsedVideo
  onSeek: (sec: number) => void
}

export function OverviewTab({ data, onSeek }: Props) {
  return (
    <div className="p-6 space-y-6 max-w-3xl">
      {/* Quick stats */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { icon: Clock, label: 'Duration', value: fmtHMS(data.source.durationSec) },
          { icon: BookOpen, label: 'Chapters', value: String(data.chapters.length) },
          { icon: LayoutGrid, label: 'Knowledge Cards', value: String(data.cards.length) },
          { icon: Lightbulb, label: 'Key Takeaways', value: String(data.keyTakeaways.length) },
        ].map(stat => (
          <div key={stat.label} className="flex flex-col items-center gap-1.5 py-4 bg-white rounded-xl border" style={{ borderColor: 'var(--border)' }}>
            <stat.icon size={18} style={{ color: 'var(--brand)' }} />
            <span className="text-[18px] font-semibold" style={{ color: 'var(--text-primary)' }}>{stat.value}</span>
            <span className="text-[11px]" style={{ color: 'var(--text-tertiary)' }}>{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Global summary */}
      <div className="bg-white rounded-xl border p-5" style={{ borderColor: 'var(--border)' }}>
        <h3 className="text-[13px] font-semibold mb-3 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
          <BookOpen size={15} style={{ color: 'var(--brand)' }} />
          Global Summary
        </h3>
        <p className="text-[14px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {data.globalSummary}
        </p>
      </div>

      {/* Key takeaways */}
      <div className="bg-white rounded-xl border p-5" style={{ borderColor: 'var(--border)' }}>
        <h3 className="text-[13px] font-semibold mb-3 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
          <Lightbulb size={15} style={{ color: 'var(--warning)' }} />
          Key Takeaways
        </h3>
        <ul className="space-y-2.5">
          {data.keyTakeaways.map((t, i) => (
            <li key={i} className="flex gap-3 text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <span className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white mt-0.5" style={{ background: 'var(--brand)' }}>
                {i + 1}
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* Chapter overview */}
      <div className="bg-white rounded-xl border p-5" style={{ borderColor: 'var(--border)' }}>
        <h3 className="text-[13px] font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
          Chapter Overview
        </h3>
        <div className="space-y-2">
          {data.chapters.map(ch => (
            <button
              key={ch.id}
              onClick={() => onSeek(ch.startSec)}
              className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors text-left group"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(79,70,229,0.08)' }}>
                <Play size={13} style={{ color: 'var(--brand)' }} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>{ch.title}</div>
                <div className="text-[11px]" style={{ color: 'var(--text-tertiary)' }}>
                  {fmtHMS(ch.startSec)} — {fmtHMS(ch.endSec)}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
