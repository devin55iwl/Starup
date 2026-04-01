import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Play, Sparkles } from 'lucide-react'
import type { ParsedVideo, ChatMessage } from '../../types/video'
import { fmtHMS } from '../../hooks/useFormatTime'

interface Props {
  data: ParsedVideo
  onSeek: (sec: number) => void
}

const EXAMPLE_PROMPTS = [
  'What is gradient descent in simple terms?',
  'Explain the difference between classification and regression',
  'What is the sigmoid function used for?',
  'Summarize the key concepts from chapter 3',
]

function generateMockResponse(question: string, data: ParsedVideo): ChatMessage {
  const q = question.toLowerCase()
  let text = ''
  let sources: ChatMessage['sources'] = []

  if (q.includes('gradient descent')) {
    text = "Gradient descent is an optimization algorithm used to find the minimum of a function. Imagine standing on a hillside in fog — you can't see the bottom, but you can feel the slope. You take a step downhill, check the slope again, and repeat. In machine learning, we use it to minimize the cost function by iteratively adjusting model parameters in the direction of steepest descent. The learning rate (α) controls how big each step is."
    sources = [
      { chapterId: 'ch4', timestampSec: 3165, snippet: 'Imagine you\'re standing on a hilly landscape in thick fog…' },
      { chapterId: 'ch4', timestampSec: 3300, snippet: 'θⱼ := θⱼ - α · ∂J(θ)/∂θⱼ' },
    ]
  } else if (q.includes('classification') && q.includes('regression')) {
    text = "Both are supervised learning tasks, but they differ in output type:\n\n**Regression** predicts a continuous numerical value (e.g., house price = $342,000).\n\n**Classification** predicts a discrete category (e.g., email = spam or not spam).\n\nThe instructor explains this distinction in Chapter 2. Linear regression is the canonical regression algorithm, while logistic regression (despite its name!) is used for classification."
    sources = [
      { chapterId: 'ch2', timestampSec: 820, snippet: 'Supervised learning problems come in two flavors: regression and classification…' },
    ]
  } else if (q.includes('sigmoid')) {
    text = "The sigmoid function σ(z) = 1/(1 + e^(-z)) maps any real number to the range (0, 1). This makes it perfect for representing probabilities in binary classification. When z is very positive, σ approaches 1; when very negative, it approaches 0; at z = 0, σ = 0.5. In logistic regression, we wrap the linear function θᵀx with sigmoid to get the probability that an input belongs to class 1."
    sources = [
      { chapterId: 'ch5', timestampSec: 4800, snippet: 'σ(z) = 1 / (1 + e⁻ᶻ) maps any real number to (0, 1)…' },
    ]
  } else {
    text = "Based on the video content, here's what I found:\n\nThe lecture covers machine learning fundamentals including supervised/unsupervised learning, linear regression, gradient descent, logistic regression, and neural networks. The instructor emphasizes building mathematical intuition and provides practical examples throughout. Could you ask a more specific question about any of these topics?"
    sources = [
      { chapterId: 'ch1', timestampSec: 32, snippet: 'So what exactly is machine learning?…' },
    ]
  }

  return {
    id: `ai-${Date.now()}`,
    role: 'ai',
    text,
    timestamp: Date.now(),
    sources,
  }
}

export function AskAITab({ data, onSeek }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages, typing])

  const sendMessage = (text: string) => {
    if (!text.trim()) return
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: text.trim(),
      timestamp: Date.now(),
    }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      const reply = generateMockResponse(text, data)
      setMessages(prev => [...prev, reply])
      setTyping(false)
    }, 1200)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div ref={listRef} className="flex-1 min-h-0 overflow-y-auto px-4 py-4">
        {messages.length === 0 && !typing && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: 'rgba(79,70,229,0.08)' }}>
              <Sparkles size={22} style={{ color: 'var(--brand)' }} />
            </div>
            <h3 className="text-[15px] font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
              Ask anything about this video
            </h3>
            <p className="text-[12px] text-center max-w-sm mb-6" style={{ color: 'var(--text-tertiary)' }}>
              I've analyzed the entire lecture. Ask me about concepts, get explanations, or request summaries of specific sections.
            </p>
            <div className="flex flex-wrap gap-2 justify-center max-w-md">
              {EXAMPLE_PROMPTS.map(prompt => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="text-[11px] font-medium px-3 py-2 rounded-lg border hover:bg-gray-50 transition-colors text-left"
                  style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map(msg => (
          <div key={msg.id} className={`flex gap-3 mb-4 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'ai' && (
              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ background: 'var(--brand)' }}>
                <Bot size={14} className="text-white" />
              </div>
            )}
            <div
              className="max-w-md rounded-xl px-4 py-3"
              style={{
                background: msg.role === 'user' ? 'var(--brand)' : 'white',
                border: msg.role === 'ai' ? '1px solid var(--border)' : 'none',
              }}
            >
              <p
                className="text-[13px] leading-relaxed whitespace-pre-line"
                style={{ color: msg.role === 'user' ? 'white' : 'var(--text-primary)' }}
              >
                {msg.text}
              </p>
              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-3 pt-2 border-t space-y-1.5" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-[10px] font-semibold" style={{ color: 'var(--text-tertiary)' }}>Sources</span>
                  {msg.sources.map((src, i) => {
                    const ch = data.chapters.find(c => c.id === src.chapterId)
                    return (
                      <button
                        key={i}
                        onClick={() => onSeek(src.timestampSec)}
                        className="w-full flex items-center gap-2 p-2 rounded-md text-left hover:bg-gray-50 transition-colors"
                      >
                        <Play size={10} style={{ color: 'var(--brand)' }} />
                        <span className="text-[11px] font-mono" style={{ color: 'var(--brand)' }}>
                          {fmtHMS(src.timestampSec)}
                        </span>
                        <span className="text-[11px] truncate" style={{ color: 'var(--text-tertiary)' }}>
                          {ch?.title}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
            {msg.role === 'user' && (
              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 bg-gray-200">
                <User size={14} style={{ color: 'var(--text-secondary)' }} />
              </div>
            )}
          </div>
        ))}

        {typing && (
          <div className="flex gap-3 mb-4">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'var(--brand)' }}>
              <Bot size={14} className="text-white" />
            </div>
            <div className="bg-white border rounded-xl px-4 py-3" style={{ borderColor: 'var(--border)' }}>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: 'var(--brand)', animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: 'var(--brand)', animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: 'var(--brand)', animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="px-4 pb-4 pt-2 border-t shrink-0" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-2 bg-white rounded-xl border px-3 py-2" style={{ borderColor: 'var(--border)' }}>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
            placeholder="Ask about the video content…"
            className="flex-1 text-[13px] py-1 outline-none bg-transparent"
            disabled={typing}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || typing}
            className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors disabled:opacity-30"
            style={{ background: 'var(--brand)' }}
          >
            <Send size={14} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  )
}
