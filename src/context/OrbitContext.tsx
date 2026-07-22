import { createContext, useEffect, useReducer, type ReactNode } from "react";
import { type OrbitState, type OrbitAction } from "../reducer/orbit";
import { orbitReducer, initialState } from "../reducer/orbitReducer";

const STORAGE_KEY = 'focusorbit-state';

export const OrbitContext = createContext<{
    state: OrbitState
    dispatch: React.Dispatch<OrbitAction>
} | null>(null);

function getStoredState(): OrbitState | null {
    if (typeof window === 'undefined') return null;

    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) as OrbitState : null;
    } catch {
        return null;
    }
}

export const OrbitProvider: React.FC<{ children: ReactNode; initialTasks?: Array<{ id: string; title: string; column: 'todo' | 'progress' | 'done' }> }> = ({ children, initialTasks = [] }) => {
    const [state, dispatch] = useReducer(orbitReducer, undefined, () => {
        const storedState = getStoredState();

        if (storedState) {
            return storedState;
        }

        return {
            ...initialState,
            tasks: initialTasks,
        };
    });

    useEffect(() => {
        if (typeof window !== 'undefined') {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        }
    }, [state]);

    return (
        <OrbitContext.Provider value={{ state, dispatch }}>
            {children}
        </OrbitContext.Provider>
    );
}
