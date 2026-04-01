import { useState } from 'react'
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy, Brain } from 'lucide-react'
import type { ParsedVideo } from '../../types/video'

interface Props {
  data: ParsedVideo
}

export function StudyTab({ data }: Props) {
  const questions = data.studyQuestions
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const q = questions[currentIdx]
  const isCorrect = selected === q?.correctIndex

  const handleSelect = (idx: number) => {
    if (answered) return
    setSelected(idx)
    setAnswered(true)
    if (idx === q.correctIndex) setScore(s => s + 1)
  }

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(i => i + 1)
      setSelected(null)
      setAnswered(false)
    } else {
      setFinished(true)
    }
  }

  const handleRestart = () => {
    setCurrentIdx(0)
    setSelected(null)
    setAnswered(false)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100)
    return (
      <div className="flex flex-col items-center justify-center py-20 px-6">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5" style={{ background: pct >= 70 ? '#ECFDF5' : '#FEF3C7' }}>
          <Trophy size={28} style={{ color: pct >= 70 ? 'var(--success)' : 'var(--warning)' }} />
        </div>
        <h2 className="text-[22px] font-semibold mb-1">
          {pct >= 80 ? 'Excellent!' : pct >= 60 ? 'Good job!' : 'Keep practicing!'}
        </h2>
        <p className="text-[14px] mb-6" style={{ color: 'var(--text-secondary)' }}>
          You got <span className="font-semibold" style={{ color: 'var(--brand)' }}>{score}/{questions.length}</span> correct ({pct}%)
        </p>
        <div className="w-full max-w-xs h-3 rounded-full overflow-hidden mb-8" style={{ background: 'var(--surface-dim)' }}>
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${pct}%`, background: pct >= 70 ? 'var(--success)' : 'var(--warning)' }}
          />
        </div>
        <button
          onClick={handleRestart}
          className="flex items-center gap-2 text-[13px] font-semibold px-5 py-2.5 rounded-lg text-white transition-all hover:opacity-90"
          style={{ background: 'var(--brand)' }}
        >
          <RotateCcw size={14} />
          Try again
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col p-6 max-w-2xl mx-auto">
      {/* Progress */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Brain size={16} style={{ color: 'var(--brand)' }} />
          <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>Study Mode</span>
        </div>
        <span className="text-[12px] font-mono" style={{ color: 'var(--text-tertiary)' }}>
          {currentIdx + 1} / {questions.length}
        </span>
      </div>

      <div className="w-full h-1.5 rounded-full overflow-hidden mb-8" style={{ background: 'var(--surface-dim)' }}>
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${((currentIdx + (answered ? 1 : 0)) / questions.length) * 100}%`, background: 'var(--brand)' }}
        />
      </div>

      {/* Question */}
      <div className="bg-white rounded-xl border p-6 mb-4" style={{ borderColor: 'var(--border)' }}>
        <h3 className="text-[16px] font-semibold leading-snug mb-5" style={{ color: 'var(--text-primary)' }}>
          {q.question}
        </h3>

        <div className="space-y-2.5">
          {q.options.map((opt, i) => {
            let borderCol = 'var(--border)'
            let bg = 'white'
            if (answered) {
              if (i === q.correctIndex) { borderCol = 'var(--success)'; bg = '#F0FDF4' }
              else if (i === selected) { borderCol = 'var(--danger)'; bg = '#FEF2F2' }
            } else if (i === selected) {
              borderCol = 'var(--brand)'; bg = 'rgba(79,70,229,0.04)'
            }

            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className="w-full flex items-center gap-3 p-3.5 rounded-lg border text-left transition-all"
                style={{ borderColor: borderCol, background: bg }}
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[11px] font-bold"
                  style={{
                    background: answered && i === q.correctIndex ? 'var(--success)' : answered && i === selected ? 'var(--danger)' : 'var(--surface-dim)',
                    color: (answered && (i === q.correctIndex || i === selected)) ? 'white' : 'var(--text-tertiary)',
                  }}
                >
                  {answered && i === q.correctIndex ? <CheckCircle2 size={14} /> : answered && i === selected ? <XCircle size={14} /> : String.fromCharCode(65 + i)}
                </div>
                <span className="text-[13px]" style={{ color: 'var(--text-primary)' }}>{opt}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Explanation */}
      {answered && (
        <div
          className="rounded-xl border p-4 mb-4"
          style={{
            borderColor: isCorrect ? 'var(--success)' : 'var(--danger)',
            background: isCorrect ? '#F0FDF4' : '#FEF2F2',
          }}
        >
          <div className="flex items-center gap-2 mb-1">
            {isCorrect
              ? <CheckCircle2 size={15} style={{ color: 'var(--success)' }} />
              : <XCircle size={15} style={{ color: 'var(--danger)' }} />
            }
            <span className="text-[13px] font-semibold" style={{ color: isCorrect ? '#059669' : '#DC2626' }}>
              {isCorrect ? 'Correct!' : 'Incorrect'}
            </span>
          </div>
          <p className="text-[12px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {q.explanation}
          </p>
        </div>
      )}

      {/* Next button */}
      {answered && (
        <button
          onClick={handleNext}
          className="self-end flex items-center gap-2 text-[13px] font-semibold px-5 py-2.5 rounded-lg text-white transition-all hover:opacity-90"
          style={{ background: 'var(--brand)' }}
        >
          {currentIdx < questions.length - 1 ? 'Next' : 'See Results'}
          <ArrowRight size={14} />
        </button>
      )}
    </div>
  )
}
