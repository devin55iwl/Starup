export interface VideoSource {
  type: 'youtube' | 'upload'
  url: string
  title: string
  thumbnail: string
  durationSec: number
}

export interface Chapter {
  id: string
  title: string
  startSec: number
  endSec: number
  summary: string
}

export interface KnowledgeCard {
  id: string
  title: string
  content: string
  chapterId: string
  timestampSec: number
  tags: string[]
  difficulty: 'basic' | 'intermediate' | 'advanced'
}

export interface TranscriptSegment {
  id: number
  startSec: number
  endSec: number
  speaker: string
  text: string
}

export interface StudyQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  cardId: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'ai'
  text: string
  timestamp: number
  sources?: { chapterId: string; timestampSec: number; snippet: string }[]
}

export interface ParsedVideo {
  source: VideoSource
  globalSummary: string
  keyTakeaways: string[]
  chapters: Chapter[]
  cards: KnowledgeCard[]
  transcript: TranscriptSegment[]
  studyQuestions: StudyQuestion[]
}

export type ProcessingStep =
  | 'downloading'
  | 'transcribing'
  | 'analyzing'
  | 'structuring'
  | 'generating'
  | 'done'
