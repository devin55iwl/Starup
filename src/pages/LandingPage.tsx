import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Upload, Link, Play, Sparkles, BookOpen, Search, Brain, ArrowRight, Zap, Clock, LayoutGrid } from 'lucide-react'

export function LandingPage() {
  const [url, setUrl] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const nav = useNavigate()

  const handleAnalyze = () => {
    if (url.trim()) nav('/processing')
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    nav('/processing')
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'linear-gradient(180deg, #F8F9FB 0%, #EEF0F6 50%, #E8EAF2 100%)' }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 h-16 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--brand)' }}>
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="text-[18px] font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>Starup</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-[13px] font-medium px-3 py-1.5 rounded-lg transition-colors" style={{ color: 'var(--text-secondary)' }}>
            How it works
          </button>
          <button
            className="text-[13px] font-medium px-4 py-1.5 rounded-lg text-white transition-all hover:opacity-90"
            style={{ background: 'var(--brand)' }}
          >
            Sign in
          </button>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-20 -mt-8">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full border mb-6" style={{ borderColor: 'var(--brand)', background: 'rgba(79,70,229,0.06)' }}>
          <Zap size={12} style={{ color: 'var(--brand)' }} />
          <span className="text-[11px] font-medium tracking-wide" style={{ color: 'var(--brand)' }}>AI-POWERED VIDEO LEARNING</span>
        </div>

        <h1 className="text-center font-semibold leading-tight tracking-tight max-w-2xl" style={{ fontSize: 48, color: 'var(--text-primary)' }}>
          Turn long videos into
          <br />
          <span style={{ color: 'var(--brand)' }}>structured knowledge</span>
        </h1>

        <p className="text-center max-w-lg mt-5 leading-relaxed" style={{ fontSize: 16, color: 'var(--text-secondary)' }}>
          Paste a YouTube link or upload a lecture. Our AI watches it for you and generates chapters, knowledge cards, transcripts, and study materials in minutes.
        </p>

        {/* Input area */}
        <div className="w-full max-w-xl mt-10">
          <div className="flex items-center gap-2 bg-white rounded-xl border shadow-sm px-4 py-2" style={{ borderColor: url ? 'var(--brand)' : 'var(--border)' }}>
            <Link size={18} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
            <input
              type="text"
              value={url}
              onChange={e => setUrl(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAnalyze()}
              placeholder="Paste YouTube URL here…"
              className="flex-1 text-[15px] py-2 outline-none bg-transparent placeholder:text-gray-300"
            />
            <button
              onClick={handleAnalyze}
              disabled={!url.trim()}
              className="flex items-center gap-2 text-[13px] font-semibold text-white px-5 py-2 rounded-lg transition-all disabled:opacity-40"
              style={{ background: 'var(--brand)' }}
            >
              Analyze
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="flex items-center gap-3 mt-3 justify-center">
            <span className="text-[12px]" style={{ color: 'var(--text-tertiary)' }}>or</span>
          </div>

          {/* Drop zone */}
          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => nav('/processing')}
            className="mt-3 flex flex-col items-center justify-center gap-2 py-8 rounded-xl border-2 border-dashed cursor-pointer transition-all"
            style={{
              borderColor: dragOver ? 'var(--brand)' : '#D1D5DB',
              background: dragOver ? 'rgba(79,70,229,0.04)' : 'white',
            }}
          >
            <Upload size={24} style={{ color: dragOver ? 'var(--brand)' : 'var(--text-tertiary)' }} />
            <span className="text-[13px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              Drag & drop a video file, or <span style={{ color: 'var(--brand)' }}>browse</span>
            </span>
            <span className="text-[11px]" style={{ color: 'var(--text-tertiary)' }}>
              MP4, MOV, WEBM up to 4 GB
            </span>
          </div>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-12">
          {[
            { icon: BookOpen, label: 'Auto Chapters' },
            { icon: LayoutGrid, label: 'Knowledge Cards' },
            { icon: Search, label: 'Searchable Transcript' },
            { icon: Brain, label: 'Ask AI Anything' },
            { icon: Play, label: 'Clip Replay' },
            { icon: Clock, label: 'Study Mode' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border" style={{ borderColor: 'var(--border)' }}>
              <Icon size={14} style={{ color: 'var(--brand)' }} />
              <span className="text-[12px] font-medium" style={{ color: 'var(--text-secondary)' }}>{label}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
