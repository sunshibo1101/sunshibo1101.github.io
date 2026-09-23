export type Link = { label: string; url: string; icon?: string }
export type Project = {
  title: string; eyebrow: string; description: string; tags: string[]; highlights: string[];
  image: string; imageAlt: string; githubUrl?: string; demoUrl?: string; status?: string;
}
export type TimelineBranch = { label: string; title: string; description: string }
export type TimelineItem = {
  period: string; sortOrder: number; title: string; organization: string;
  category: '工作' | '教育' | '研究'; description: string[]; branches: TimelineBranch[];
}
export type SkillGroup = { title: string; description: string; skills: string[] }
export type Achievement = { name: string; issuer: string; date: string; description: string; type: string }
export type SectionKey = 'about' | 'evidence' | 'experience' | 'projects' | 'skills' | 'achievements' | 'contact'
export type SectionSetting = { key: SectionKey; label: string; enabled: boolean }
