import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import { Sparkles, Download, FileText, Layers, LayoutGrid, Brain, CheckCircle2, Loader2 } from 'lucide-react'
import type { ProcessingStep } from '../types/video'

const STEPS: { key: ProcessingStep; label: string; icon: typeof Download; desc: string }[] = [
  { key: 'downloading', label: 'Downloading video', icon: Download, desc: 'Fetching video stream and metadata…' },
  { key: 'transcribing', label: 'Transcribing audio', icon: FileText, desc: 'Converting speech to text with timestamps…' },
  { key: 'analyzing', label: 'Analyzing content', icon: Brain, desc: 'Understanding topics, structure, and key concepts…' },
  { key: 'structuring', label: 'Building chapters', icon: Layers, desc: 'Segmenting video into logical sections…' },
  { key: 'generating', label: 'Generating materials', icon: LayoutGrid, desc: 'Creating knowledge cards, quiz, and study materials…' },
]

export function ProcessingPage() {
  const nav = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const stepDuration = 2200
    const tick = 50
    let elapsed = 0

    const timer = setInterval(() => {
      elapsed += tick
      const totalElapsed = currentStep * stepDuration + elapsed
      const totalDuration = STEPS.length * stepDuration
      setProgress(Math.min((totalElapsed / totalDuration) * 100, 100))

      if (elapsed >= stepDuration) {
        if (currentStep < STEPS.length - 1) {
          setCurrentStep(s => s + 1)
          elapsed = 0
        } else {
          clearInterval(timer)
          setTimeout(() => nav('/learn'), 600)
        }
      }
    }, tick)

    return () => clearInterval(timer)
  }, [currentStep, nav])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4" style={{ background: 'linear-gradient(180deg, #F8F9FB 0%, #EEF0F6 100%)' }}>
      {/* Logo */}
      <div className="flex items-center gap-2.5 mb-12">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--brand)' }}>
          <Sparkles size={16} className="text-white" />
        </div>
        <span className="text-[18px] font-semibold tracking-tight">Starup</span>
      </div>

      {/* Card */}
      <div className="w-full max-w-md bg-white rounded-2xl border shadow-lg p-8" style={{ borderColor: 'var(--border)' }}>
        <h2 className="text-[20px] font-semibold text-center mb-1">Analyzing your video</h2>
        <p className="text-[13px] text-center mb-8" style={{ color: 'var(--text-tertiary)' }}>
          This usually takes 1–3 minutes for a 2-hour video
        </p>

        {/* Global progress bar */}
        <div className="relative h-2 rounded-full overflow-hidden mb-8" style={{ background: '#F1F3F7' }}>
          <div
            className="absolute top-0 left-0 h-full rounded-full transition-all duration-300"
            style={{ width: `${progress}%`, background: 'var(--brand)' }}
          />
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-1">
          {STEPS.map((step, i) => {
            const Icon = step.icon
            const isActive = i === currentStep
            const isDone = i < currentStep
            return (
              <div
                key={step.key}
                className="flex items-center gap-3 px-3 py-3 rounded-xl transition-all"
                style={{
                  background: isActive ? 'rgba(79,70,229,0.06)' : 'transparent',
                  opacity: isDone ? 0.5 : i > currentStep ? 0.35 : 1,
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                  style={{
                    background: isDone ? 'var(--success)' : isActive ? 'var(--brand)' : '#E5E7EB',
                  }}
                >
                  {isDone ? (
                    <CheckCircle2 size={16} className="text-white" />
                  ) : isActive ? (
                    <Loader2 size={16} className="text-white animate-spin" />
                  ) : (
                    <Icon size={16} style={{ color: '#9CA3AF' }} />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold" style={{ color: isActive ? 'var(--brand)' : 'var(--text-primary)' }}>
                    {step.label}
                  </div>
                  {isActive && (
                    <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
                      {step.desc}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <button
        onClick={() => nav('/')}
        className="mt-6 text-[12px] font-medium transition-colors"
        style={{ color: 'var(--text-tertiary)' }}
      >
        Cancel
      </button>
    </div>
  )
}
