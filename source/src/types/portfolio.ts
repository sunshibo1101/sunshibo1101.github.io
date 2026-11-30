export type Project = {
  id: string
  title: string
  subtitle: string
  category: string
  role: string
  date: string
  description: string
  highlights: string[]
  tags: string[]
  link?: { label: string; url: string }
}
export type TimelineItem = {
  period: string; sortOrder: number; title: string; organization: string
  category: '工作' | '教育' | '研究'; description: string[]; summary: string
}
export type SkillGroup = { title: string; description: string; skills: string[] }
export type Achievement = { name: string; issuer: string; date: string; description: string; type: string }
