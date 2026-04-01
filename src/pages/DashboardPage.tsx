import { useState } from 'react'
import { useNavigate } from 'react-router'
import {
  Sparkles, ArrowLeft, Share2, BookmarkPlus,
  LayoutDashboard, List, LayoutGrid, FileText, GraduationCap, MessageCircle,
} from 'lucide-react'
import { MOCK_VIDEO } from '../data/mock'
import { VideoPlayer } from '../components/dashboard/VideoPlayer'
import { OverviewTab } from '../components/dashboard/OverviewTab'
import { ChaptersTab } from '../components/dashboard/ChaptersTab'
import { CardsTab } from '../components/dashboard/CardsTab'
import { TranscriptTab } from '../components/dashboard/TranscriptTab'
import { StudyTab } from '../components/dashboard/StudyTab'
import { AskAITab } from '../components/dashboard/AskAITab'

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'chapters', label: 'Chapters', icon: List },
  { id: 'cards', label: 'Knowledge Cards', icon: LayoutGrid },
  { id: 'transcript', label: 'Transcript', icon: FileText },
  { id: 'study', label: 'Study Mode', icon: GraduationCap },
  { id: 'ask', label: 'Ask AI', icon: MessageCircle },
] as const

type TabId = (typeof TABS)[number]['id']

export function DashboardPage() {
  const nav = useNavigate()
  const [tab, setTab] = useState<TabId>('overview')
  const [currentTime, setCurrentTime] = useState(0)
  const data = MOCK_VIDEO

  const seekTo = (sec: number) => setCurrentTime(sec)

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--surface-dim)' }}>
      {/* Top bar */}
      <header className="flex items-center justify-between px-5 h-14 bg-white border-b shrink-0" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => nav('/')}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors shrink-0"
          >
            <ArrowLeft size={16} style={{ color: 'var(--text-secondary)' }} />
          </button>
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-6 h-6 rounded flex items-center justify-center" style={{ background: 'var(--brand)' }}>
              <Sparkles size={12} className="text-white" />
            </div>
            <span className="text-[13px] font-semibold" style={{ color: 'var(--text-tertiary)' }}>Starup</span>
          </div>
          <div className="w-px h-5 bg-gray-200 mx-1" />
          <h1 className="text-[14px] font-medium truncate" style={{ color: 'var(--text-primary)' }}>
            {data.source.title}
          </h1>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button className="flex items-center gap-1.5 text-[12px] font-medium px-3 py-1.5 rounded-lg border hover:bg-gray-50 transition-colors" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
            <BookmarkPlus size={13} />
            Save
          </button>
          <button className="flex items-center gap-1.5 text-[12px] font-medium px-3 py-1.5 rounded-lg border hover:bg-gray-50 transition-colors" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
            <Share2 size={13} />
            Share
          </button>
        </div>
      </header>

      {/* Main layout */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Left — Video + Chapters */}
        <div className="flex flex-col shrink-0" style={{ width: 480 }}>
          <VideoPlayer
            data={data}
            currentTime={currentTime}
            onSeek={seekTo}
          />
        </div>

        {/* Right — Tabs */}
        <div className="flex flex-col flex-1 min-w-0">
          {/* Tab bar */}
          <div className="flex items-center gap-1 px-4 pt-3 pb-0 bg-white border-b shrink-0" style={{ borderColor: 'var(--border)' }}>
            {TABS.map(t => {
              const Icon = t.icon
              const active = tab === t.id
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className="flex items-center gap-1.5 px-3 py-2 text-[12px] font-medium rounded-t-lg border-b-2 transition-colors"
                  style={{
                    borderColor: active ? 'var(--brand)' : 'transparent',
                    color: active ? 'var(--brand)' : 'var(--text-tertiary)',
                    background: active ? 'rgba(79,70,229,0.04)' : 'transparent',
                  }}
                >
                  <Icon size={14} />
                  {t.label}
                </button>
              )
            })}
          </div>

          {/* Tab content */}
          <div className="flex-1 min-h-0 overflow-y-auto">
            {tab === 'overview' && <OverviewTab data={data} onSeek={seekTo} />}
            {tab === 'chapters' && <ChaptersTab data={data} currentTime={currentTime} onSeek={seekTo} />}
            {tab === 'cards' && <CardsTab data={data} onSeek={seekTo} />}
            {tab === 'transcript' && <TranscriptTab data={data} currentTime={currentTime} onSeek={seekTo} />}
            {tab === 'study' && <StudyTab data={data} />}
            {tab === 'ask' && <AskAITab data={data} onSeek={seekTo} />}
          </div>
        </div>
      </div>
    </div>
  )
}
