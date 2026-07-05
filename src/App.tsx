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
    <div className="app-bg min-h-screen">
      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <Header
          projectName={activeProject?.name ?? 'My Project'}
          taskCount={stats.total}
          quickWins={stats.quickWins}
          activeCount={stats.active}
          doneCount={stats.done}
        />

        <div className="mb-8">
          <ProjectSelector
            projects={projects}
            activeProject={activeProject}
            onSelect={setActiveProject}
            onAdd={addProject}
            onDelete={deleteProject}
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-5">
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

            <div className="space-y-3">
              {filteredTasks.length === 0 && tasks.length === 0 && (
                <div className="py-16 text-center">
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    No tasks yet — add your first optimization above.
                  </p>
                </div>
              )}
              {filteredTasks.length === 0 && tasks.length > 0 && (
                <div className="py-16 text-center">
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    No tasks match your filters.
                  </p>
                </div>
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

          <aside className="space-y-5 lg:sticky lg:top-8 lg:self-start">
            <OptimizationInsights tasks={tasks} />
            {tasks.length > 0 && <ImpactEffortMatrix tasks={tasks} />}
          </aside>
        </div>
      </div>
    </div>
  )
}

export default App
