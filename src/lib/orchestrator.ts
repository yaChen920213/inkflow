/**
 * Inkflow AI Orchestrator
 * 统一调度层：意图识别 → 分发给对应 skill
 */

export type Intent =
  | 'generate_image'
  | 'edit_image'
  | 'generate_text'
  | 'search_reference'
  | 'layout_design'
  | 'unknown'

export interface AIContext {
  canvasState: unknown
  selectedElements: unknown[]
  conversationHistory: Message[]
}

export interface Message {
  role: 'user' | 'assistant'
  content: string
}

export interface SkillResult {
  success: boolean
  data?: unknown
  error?: string
}

export interface Skill {
  name: string
  description: string
  execute: (input: string, context: AIContext) => Promise<SkillResult>
}

const skills: Map<string, Skill> = new Map()

export function registerSkill(skill: Skill) {
  skills.set(skill.name, skill)
}

export async function detectIntent(input: string, _context: AIContext): Promise<Intent> {
  const lower = input.toLowerCase()

  if (lower.includes('生成') || lower.includes('create') || lower.includes('generate')) {
    if (lower.includes('图') || lower.includes('image') || lower.includes('画')) {
      return 'generate_image'
    }
    if (lower.includes('文字') || lower.includes('text') || lower.includes('文案')) {
      return 'generate_text'
    }
  }

  if (lower.includes('修改') || lower.includes('edit') || lower.includes('调整')) {
    return 'edit_image'
  }

  if (lower.includes('参考') || lower.includes('reference') || lower.includes('灵感')) {
    return 'search_reference'
  }

  if (lower.includes('排版') || lower.includes('layout') || lower.includes('布局')) {
    return 'layout_design'
  }

  return 'unknown'
}

export async function orchestrate(input: string, context: AIContext): Promise<SkillResult> {
  const intent = await detectIntent(input, context)

  if (intent === 'unknown') {
    return {
      success: false,
      error: '无法识别你的意图，请更具体地描述你想要做什么',
    }
  }

  const skill = skills.get(intent)
  if (!skill) {
    return {
      success: false,
      error: `技能 ${intent} 尚未实现`,
    }
  }

  return skill.execute(input, context)
}
