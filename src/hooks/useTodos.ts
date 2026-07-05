import { useCallback, useEffect, useState } from 'react'
import type { AppState, Project, Task, TaskCategory, TaskStatus } from '../types'
import { PROJECT_COLORS } from '../types'
import { generateId, STORAGE_KEY } from '../utils'

const DEFAULT_PROJECT: Project = {
  id: 'default',
  name: 'My Project',
  color: PROJECT_COLORS[0],
}

const INITIAL_STATE: AppState = {
  projects: [DEFAULT_PROJECT],
  tasks: [],
  activeProjectId: DEFAULT_PROJECT.id,
}

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return INITIAL_STATE
    const parsed = JSON.parse(raw) as AppState
    if (!parsed.projects?.length) return INITIAL_STATE
    return parsed
  } catch {
    return INITIAL_STATE
  }
}

function saveState(state: AppState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function useTodos() {
  const [state, setState] = useState<AppState>(loadState)

  useEffect(() => {
    saveState(state)
  }, [state])

  const activeProject = state.projects.find((p) => p.id === state.activeProjectId) ?? state.projects[0]

  const projectTasks = state.tasks.filter((t) => t.projectId === activeProject?.id)

  const addTask = useCallback(
    (data: {
      title: string
      description: string
      category: TaskCategory
      impact: number
      effort: number
    }) => {
      if (!activeProject) return
      const task: Task = {
        id: generateId(),
        projectId: activeProject.id,
        title: data.title.trim(),
        description: data.description.trim(),
        category: data.category,
        impact: data.impact,
        effort: data.effort,
        status: 'todo',
        createdAt: new Date().toISOString(),
      }
      setState((prev) => ({ ...prev, tasks: [task, ...prev.tasks] }))
    },
    [activeProject],
  )

  const updateTask = useCallback((id: string, updates: Partial<Omit<Task, 'id' | 'projectId' | 'createdAt'>>) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => {
        if (t.id !== id) return t
        const updated = { ...t, ...updates }
        if (updates.status === 'done' && t.status !== 'done') {
          updated.completedAt = new Date().toISOString()
        } else if (updates.status && updates.status !== 'done') {
          updated.completedAt = undefined
        }
        return updated
      }),
    }))
  }, [])

  const deleteTask = useCallback((id: string) => {
    setState((prev) => ({ ...prev, tasks: prev.tasks.filter((t) => t.id !== id) }))
  }, [])

  const setTaskStatus = useCallback(
    (id: string, status: TaskStatus) => {
      updateTask(id, { status })
    },
    [updateTask],
  )

  const addProject = useCallback((name: string) => {
    const trimmed = name.trim()
    if (!trimmed) return
    const project: Project = {
      id: generateId(),
      name: trimmed,
      color: PROJECT_COLORS[state.projects.length % PROJECT_COLORS.length],
    }
    setState((prev) => ({
      ...prev,
      projects: [...prev.projects, project],
      activeProjectId: project.id,
    }))
  }, [state.projects.length])

  const setActiveProject = useCallback((id: string) => {
    setState((prev) => ({ ...prev, activeProjectId: id }))
  }, [])

  const deleteProject = useCallback((id: string) => {
    setState((prev) => {
      if (prev.projects.length <= 1) return prev
      const projects = prev.projects.filter((p) => p.id !== id)
      const tasks = prev.tasks.filter((t) => t.projectId !== id)
      const activeProjectId =
        prev.activeProjectId === id ? projects[0].id : prev.activeProjectId
      return { projects, tasks, activeProjectId }
    })
  }, [])

  return {
    projects: state.projects,
    activeProject,
    tasks: projectTasks,
    allTasks: state.tasks,
    addTask,
    updateTask,
    deleteTask,
    setTaskStatus,
    addProject,
    setActiveProject,
    deleteProject,
  }
}
