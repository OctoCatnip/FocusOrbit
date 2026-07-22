import { type OrbitState, type OrbitAction } from "./orbit";

const DEFAULT_SECONDS = 25 * 60; // 25 minutes default

export const initialState: OrbitState = {
  tasks: [],
  timerSeconds: DEFAULT_SECONDS,
  initialSeconds: DEFAULT_SECONDS,
  isTimeRunning: false,
  milestonesCount: 0,
  activityLogs: {},
};

export function orbitReducer(
  state: OrbitState,
  action: OrbitAction,
): OrbitState {
  switch (action.type) {
    case "ADD_TASK": {
      const newTask = {
        id: crypto.randomUUID(),
        title: action.payload.title,
        column: "todo" as const,
      };
      return { ...state, tasks: [...state.tasks, newTask] };
    }
    case "MOVE_TASK": {
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id
            ? { ...t, column: action.payload.column }
            : t,
        ),
      };
    }
    case "DELETE_TASK": {
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id != action.payload.id),
      };
    }
    case "SET_CUSTOM_TIMER":{
        const total =
        action.payload.days * 86400 +
        action.payload.hours * 3600 +
        action.payload.minutes * 60 +
        action.payload.seconds;

        const newDuration = Math.max(1, total);
        return{
            ...state,
            timerSeconds: newDuration,
            initialSeconds: newDuration,
            isTimeRunning: false
        }
    }
    case "TOGGLE_TIMER": {
      return { ...state, isTimeRunning: !state.isTimeRunning };
    }
    case "RESET_TIMER": {
      return { ...state, timerSeconds: state.initialSeconds, isTimeRunning: false };
    }
    case "TICK_TIMER": {
      return { ...state, timerSeconds: Math.max(0, state.timerSeconds - 1) };
    }
    case "COMPLETE_FOCUS_SESSION": {
        const today = new Date().toISOString().split('T')[0];
        const currentCount = state.activityLogs[today] || 0;
      return {
        ...state,
        timerSeconds: state.initialSeconds,
        isTimeRunning: false,
        milestonesCount: state.milestonesCount + 1,
        activityLogs: {
            ...state.activityLogs,
            [today]: currentCount + 1
        }
      };
    }
    default:
        return state;
  }
}
