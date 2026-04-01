import { useState, useRef, useCallback } from 'react'
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react'
import type { ParsedVideo, Chapter } from '../../types/video'
import { fmtHMS } from '../../hooks/useFormatTime'

interface Props {
  data: ParsedVideo
  currentTime: number
  onSeek: (sec: number) => void
}

export function VideoPlayer({ data, currentTime, onSeek }: Props) {
  const [playing, setPlaying] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)
  const { chapters, source } = data

  const activeChapter = chapters.reduce<Chapter | null>(
    (acc, ch) => (ch.startSec <= currentTime ? ch : acc),
    chapters[0],
  )

  const progressPct = (currentTime / source.durationSec) * 100

  const seekToX = useCallback((clientX: number) => {
    if (!progressRef.current) return
    const rect = progressRef.current.getBoundingClientRect()
    const ratio = Math.max(0, Math.min((clientX - rect.left) / rect.width, 1))
    onSeek(Math.floor(ratio * source.durationSec))
  }, [source.durationSec, onSeek])

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    seekToX(e.clientX)
    const onMove = (ev: MouseEvent) => seekToX(ev.clientX)
    const onUp = () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onUp)
    }
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
  }

  return (
    <div className="flex flex-col h-full bg-white border-r" style={{ borderColor: 'var(--border)' }}>
      {/* Video area */}
      <div className="relative bg-gray-900 overflow-hidden" style={{ aspectRatio: '16/9' }}>
        <img
          src={source.thumbnail}
          alt={source.title}
          className="w-full h-full object-cover opacity-80"
        />
        {/* Dark overlay + play button */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
          <button
            onClick={() => setPlaying(p => !p)}
            className="w-14 h-14 flex items-center justify-center bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full transition-colors"
          >
            {playing
              ? <Pause size={22} className="text-white" fill="white" />
              : <Play size={22} className="text-white ml-0.5" fill="white" />
            }
          </button>
        </div>

        {/* Bottom controls */}
        <div className="absolute bottom-0 inset-x-0 px-3 pb-2 pt-8" style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.7))' }}>
          {/* Progress bar */}
          <div
            ref={progressRef}
            className="relative h-1.5 rounded-full cursor-pointer mb-2 group"
            onMouseDown={handleMouseDown}
          >
            <div className="absolute inset-0 rounded-full bg-white/25" />
            {/* Chapter markers */}
            {chapters.map(ch => (
              <div
                key={ch.id}
                className="absolute top-0 bottom-0 w-px bg-white/40"
                style={{ left: `${(ch.startSec / source.durationSec) * 100}%` }}
              />
            ))}
            <div
              className="absolute top-0 left-0 h-full rounded-full transition-[width] duration-75"
              style={{ width: `${progressPct}%`, background: 'var(--brand-light)' }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-md transition-[left] duration-75"
              style={{ left: `${progressPct}%`, transform: `translateX(-50%) translateY(-50%)` }}
            />
          </div>
          {/* Controls row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button onClick={() => onSeek(Math.max(0, currentTime - 10))} className="w-7 h-7 flex items-center justify-center rounded hover:bg-white/10">
                <SkipBack size={14} className="text-white" />
              </button>
              <button onClick={() => setPlaying(p => !p)} className="w-7 h-7 flex items-center justify-center rounded hover:bg-white/10">
                {playing ? <Pause size={16} className="text-white" fill="white" /> : <Play size={16} className="text-white" fill="white" />}
              </button>
              <button onClick={() => onSeek(Math.min(source.durationSec, currentTime + 10))} className="w-7 h-7 flex items-center justify-center rounded hover:bg-white/10">
                <SkipForward size={14} className="text-white" />
              </button>
              <span className="text-white/80 text-[11px] font-mono ml-1.5">
                {fmtHMS(currentTime)} / {fmtHMS(source.durationSec)}
              </span>
            </div>
            <Volume2 size={14} className="text-white/60" />
          </div>
        </div>
      </div>

      {/* Chapter list below player */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="px-3 pt-3 pb-1">
          <span className="text-[10px] font-semibold tracking-widest uppercase" style={{ color: 'var(--text-tertiary)' }}>
            Chapters · {chapters.length}
          </span>
        </div>
        <div className="flex flex-col px-1 pb-3">
          {chapters.map(ch => {
            const isActive = activeChapter?.id === ch.id
            return (
              <button
                key={ch.id}
                onClick={() => onSeek(ch.startSec)}
                className="flex items-start gap-3 px-3 py-2.5 rounded-lg text-left transition-colors"
                style={{ background: isActive ? 'rgba(79,70,229,0.06)' : 'transparent' }}
              >
                <span
                  className="text-[11px] font-mono font-medium shrink-0 mt-0.5"
                  style={{ color: isActive ? 'var(--brand)' : 'var(--text-tertiary)', minWidth: 36 }}
                >
                  {fmtHMS(ch.startSec)}
                </span>
                <div className="min-w-0">
                  <div className="text-[13px] font-medium truncate" style={{ color: isActive ? 'var(--brand)' : 'var(--text-primary)' }}>
                    {ch.title}
                  </div>
                  <div className="text-[11px] line-clamp-2 mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
                    {ch.summary}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
