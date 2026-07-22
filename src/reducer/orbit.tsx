export interface Task{
    id:string,
    title:string,
    column: 'todo' | 'progress' | 'done';
}
export interface FocusSessionLog{
    data: string
    count: number
}

export interface OrbitState{
    tasks: Task[]
    // Time units in seconds internally for precision
    timerSeconds: number
    initialSeconds: number
    isTimeRunning: boolean
    milestonesCount: number
    activityLogs: Record<string, number> // e.g. { "2026-07-21": 3 }
}

export type OrbitAction =
 | { type: 'ADD_TASK'; payload: { title:string } }
 | { type: 'MOVE_TASK'; payload: { id:string; column: Task[ 'column' ] }}
 | { type: 'DELETE_TASK'; payload: { id:string } }
 | { type: 'SET_CUSTOM_TIMER'; payload: {days: number; hours: number; minutes: number; seconds: number}}
 | { type: 'TOGGLE_TIMER' }
 | { type: 'RESET_TIMER'}
 | { type: 'TICK_TIMER' }
 | { type: 'COMPLETE_FOCUS_SESSION'}