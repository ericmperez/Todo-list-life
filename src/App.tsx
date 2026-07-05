import { useMemo, useState } from 'react'
import type { SortOption, TaskCategory, TaskStatus } from './types'
import { FilterBar } from './components/FilterBar'
import { Header } from './components/Header'
import { ImpactEffortMatrix } from './components/ImpactEffortMatrix'
import { OptimizationInsights } from './components/OptimizationInsights'
import { ProjectSelector } from './components/ProjectSelector'
import { TaskForm } from './components/TaskForm'
import { TaskItem } from './components/TaskItem'
import { useTodos } from './hooks/useTodos'
import { filterByStatus, getProjectStats, sortTasks } from './utils'

function App() {
  const {
    projects,
    activeProject,
    tasks,
    addTask,
    deleteTask,
    setTaskStatus,
    addProject,
    setActiveProject,
    deleteProject,
  } = useTodos()

  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all')
  const [categoryFilter, setCategoryFilter] = useState<TaskCategory | 'all'>('all')
  const [sortBy, setSortBy] = useState<SortOption>('priority')

  const stats = getProjectStats(tasks)

  const filteredTasks = useMemo(() => {
    let result = filterByStatus(tasks, statusFilter)
    if (categoryFilter !== 'all') {
      result = result.filter((t) => t.category === categoryFilter)
    }
    return sortTasks(result, sortBy)
  }, [tasks, statusFilter, categoryFilter, sortBy])

  return (
    <div className="min-h-screen bg-[var(--color-surface)]">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-accent)_0%,_transparent_50%)] opacity-[0.07]" />

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Header
          projectName={activeProject?.name ?? 'My Project'}
          taskCount={stats.total}
          quickWins={stats.quickWins}
          activeCount={stats.active}
          doneCount={stats.done}
        />

        <div className="mb-6">
          <ProjectSelector
            projects={projects}
            activeProject={activeProject}
            onSelect={setActiveProject}
            onAdd={addProject}
            onDelete={deleteProject}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <TaskForm onAdd={addTask} />

            {tasks.length > 0 && (
              <FilterBar
                statusFilter={statusFilter}
                onStatusChange={setStatusFilter}
                categoryFilter={categoryFilter}
                onCategoryChange={setCategoryFilter}
                sortBy={sortBy}
                onSortChange={setSortBy}
              />
            )}

            <div className="space-y-2">
              {filteredTasks.length === 0 && tasks.length === 0 && (
                <p className="py-8 text-center text-sm text-[var(--color-text-muted)]">
                  No tasks yet. Add your first optimization above.
                </p>
              )}
              {filteredTasks.length === 0 && tasks.length > 0 && (
                <p className="py-8 text-center text-sm text-[var(--color-text-muted)]">
                  No tasks match your filters.
                </p>
              )}
              {filteredTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onStatusChange={setTaskStatus}
                  onDelete={deleteTask}
                />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <OptimizationInsights tasks={tasks} />
            {tasks.length > 0 && <ImpactEffortMatrix tasks={tasks} />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
