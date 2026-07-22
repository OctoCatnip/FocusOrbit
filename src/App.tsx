'use client'

import { useEffect, useState, type ComponentType } from 'react'
import DailyActivityGrid from './components/DailyAcitivityGrid'
import { KanbanBoard } from './components/KanbanBoard'
import MilestoneVault from './components/MileStoneVault'
import { PulseTimer } from './components/PulseTimer'
import TaskInput from './components/TaskInput'
import { OrbitProvider } from './context/OrbitContext'

interface InitialTask {
  id: string
  title: string
  column: string
  createdAt: string | Date
}

interface InitialSetting {
  id: number
  themeMode: string
  activityLogs: unknown
  updatedAt: Date
}

interface AppProps {
  initialTasks?: InitialTask[]
  initialSetting?: InitialSetting | null
  initialSettings?: InitialSetting | null
}

const THEME_STORAGE_KEY = 'focusorbit-theme'

export default function App({
  initialTasks = [],
  initialSetting,
  initialSettings,
}: AppProps) {
  const resolvedSetting = initialSettings ?? initialSetting ?? null
  const [theme, setTheme] = useState<string>(() => {
    if (typeof window === 'undefined') {
      return resolvedSetting?.themeMode ?? 'Light'
    }

    return window.localStorage.getItem(THEME_STORAGE_KEY) ?? resolvedSetting?.themeMode ?? 'Light'
  })
  const isDark = theme === 'dark'

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    }
  }, [theme])

  const handleToggleTheme = () => {
    const nextTheme = isDark ? 'Light' : 'dark'
    setTheme(nextTheme)
  }

  const PulseTimerView = PulseTimer as ComponentType<{ isDark: boolean }>
  const DailyActivityGridView = DailyActivityGrid as ComponentType<{ isDark: boolean }>
  const TaskInputView = TaskInput as ComponentType<{ isDark: boolean }>
  const KanbanBoardView = KanbanBoard as ComponentType<{
    isDark: boolean
    initialTasks: InitialTask[]
  }>
  const MilestoneVaultView = MilestoneVault as ComponentType<{ isDark: boolean }>

  return (
    <OrbitProvider
      initialTasks={initialTasks.map(({ id, title, column }) => ({
        id,
        title,
        column: column as 'todo' | 'progress' | 'done',
      }))}
    >
      <div
        className={`min-h-screen transition-colors duration-300 ${
          isDark ? 'bg-slate-950 text-slate-100' : 'bg-[#eef2f7] text-slate-700'
        }`}
      >
        <main className='max-w-4xl mx-auto space-y-8'>
          <div className='flex justify-between items-center'>
            <h1 className='text-3xl md:text-4xl font-black tracking-tight'>
              FocusOrbit Dashboard
            </h1>

            <button
              onClick={handleToggleTheme}
              className={`px-5 py-2.5 rounded-2xl font-black text-sm transition-transform active:scale-95 cursor-pointer ${
                isDark
                  ? 'clay-btn-dark text-amber-300 border border-slate-700'
                  : 'clay-btn-light bg-white text-slate-700 border border-slate-200'
              }`}
            >
              {isDark ? '🌙 Dark Clay' : '☀️ Light Clay'}
            </button>
          </div>

          <PulseTimerView isDark={isDark} />
          <DailyActivityGridView isDark={isDark} />
          <TaskInputView isDark={isDark} />
          <KanbanBoardView isDark={isDark} initialTasks={initialTasks} />
          <MilestoneVaultView isDark={isDark} />
        </main>
      </div>
    </OrbitProvider>
  )
}