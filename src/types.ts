export type TaskCategory =
  | 'performance'
  | 'refactoring'
  | 'tech-debt'
  | 'testing'
  | 'documentation'
  | 'security'
  | 'architecture'
  | 'devops'

export type TaskStatus = 'todo' | 'in-progress' | 'done'

export type OptimizationQuadrant =
  | 'quick-win'
  | 'major-project'
  | 'fill-in'
  | 'reconsider'

export interface Project {
  id: string
  name: string
  color: string
}

export interface Task {
  id: string
  projectId: string
  title: string
  description: string
  category: TaskCategory
  impact: number
  effort: number
  status: TaskStatus
  createdAt: string
  completedAt?: string
}

export type SortOption = 'priority' | 'impact' | 'effort' | 'newest'

export interface AppState {
  projects: Project[]
  tasks: Task[]
  activeProjectId: string | null
}

export const CATEGORY_LABELS: Record<TaskCategory, string> = {
  performance: 'Performance',
  refactoring: 'Refactoring',
  'tech-debt': 'Tech Debt',
  testing: 'Testing',
  documentation: 'Documentation',
  security: 'Security',
  architecture: 'Architecture',
  devops: 'DevOps',
}

export const CATEGORY_COLORS: Record<TaskCategory, string> = {
  performance: '#f59e0b',
  refactoring: '#8b5cf6',
  'tech-debt': '#ef4444',
  testing: '#22c55e',
  documentation: '#06b6d4',
  security: '#f97316',
  architecture: '#6366f1',
  devops: '#ec4899',
}

export const PROJECT_COLORS = [
  '#6366f1',
  '#22c55e',
  '#f59e0b',
  '#ec4899',
  '#06b6d4',
  '#8b5cf6',
  '#f97316',
]
