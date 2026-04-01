import { useState, useRef, useEffect } from 'react'
import { Search, Play, Download } from 'lucide-react'
import type { ParsedVideo } from '../../types/video'
import { fmtHMS } from '../../hooks/useFormatTime'

interface Props {
  data: ParsedVideo
  currentTime: number
  onSeek: (sec: number) => void
}

export function TranscriptTab({ data, currentTime, onSeek }: Props) {
  const [search, setSearch] = useState('')
  const activeRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const filtered = search
    ? data.transcript.filter(s => s.text.toLowerCase().includes(search.toLowerCase()))
    : data.transcript

  const activeId = data.transcript.reduce<number | null>(
    (acc, seg) => (seg.startSec <= currentTime ? seg.id : acc),
    null,
  )

  useEffect(() => {
    if (activeRef.current && !search) {
      activeRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [activeId, search])

  const highlightMatch = (text: string) => {
    if (!search) return text
    const regex = new RegExp(`(${search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    const parts = text.split(regex)
    return parts.map((part, i) =>
      regex.test(part)
        ? <mark key={i} className="bg-yellow-200 rounded px-0.5">{part}</mark>
        : part
    )
  }

  const handleDownload = () => {
    const text = data.transcript.map(s => `[${fmtHMS(s.startSec)}] ${s.speaker}\n${s.text}`).join('\n\n')
    const blob = new Blob([text], { type: 'text/plain' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'transcript.txt'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Search bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b shrink-0" style={{ borderColor: 'var(--border)' }}>
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-tertiary)' }} />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search transcript…"
            className="w-full h-8 pl-9 pr-3 text-[13px] rounded-lg border outline-none transition-colors"
            style={{ borderColor: search ? 'var(--brand)' : 'var(--border)', background: 'var(--surface-dim)' }}
          />
        </div>
        <button
          onClick={handleDownload}
          className="w-8 h-8 flex items-center justify-center rounded-lg border hover:bg-gray-50 transition-colors"
          style={{ borderColor: 'var(--border)' }}
          title="Download transcript"
        >
          <Download size={14} style={{ color: 'var(--text-tertiary)' }} />
        </button>
        {search && (
          <span className="text-[11px] shrink-0" style={{ color: 'var(--text-tertiary)' }}>
            {filtered.length} results
          </span>
        )}
      </div>

      {/* Transcript list */}
      <div ref={listRef} className="flex-1 min-h-0 overflow-y-auto">
        <div className="px-4 py-3 space-y-1">
          {filtered.map(seg => {
            const isActive = seg.id === activeId && !search
            return (
              <div
                key={seg.id}
                ref={isActive ? activeRef : null}
                className="flex gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors group"
                style={{ background: isActive ? 'rgba(79,70,229,0.05)' : 'transparent' }}
                onClick={() => onSeek(seg.startSec)}
              >
                <span
                  className="text-[11px] font-mono shrink-0 mt-0.5 opacity-60 group-hover:opacity-100 transition-opacity"
                  style={{ color: isActive ? 'var(--brand)' : 'var(--text-tertiary)', minWidth: 40 }}
                >
                  {fmtHMS(seg.startSec)}
                </span>
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold" style={{ color: isActive ? 'var(--brand)' : 'var(--text-tertiary)' }}>
                    {seg.speaker}
                  </span>
                  <p className="text-[13px] leading-relaxed mt-0.5" style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                    {highlightMatch(seg.text)}
                  </p>
                </div>
                <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity mt-0.5">
                  <Play size={12} style={{ color: 'var(--brand)' }} />
                </div>
              </div>
            )
          })}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-[13px]" style={{ color: 'var(--text-tertiary)' }}>
              No transcript segments match your search.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
