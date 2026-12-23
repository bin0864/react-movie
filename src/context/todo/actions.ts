import type { Todo, TodoUpdate } from '../../type'

export const ACTIONS = {
    INIT: 'INIT',
    CREATE: 'CREATE',
    TOGGLE: 'TOGGLE',
    UPDATE: 'UPDATE',
    DELETE: 'DELETE'
} as const

export type TodoAction =
    | { type: typeof ACTIONS.INIT; todos: Todo[] }
    | { type: typeof ACTIONS.CREATE; todo: Todo }
    | { type: typeof ACTIONS.TOGGLE; id: number; watchedDate: number }
    | { type: typeof ACTIONS.UPDATE; targetId: number; updates: TodoUpdate }
    | { type: typeof ACTIONS.DELETE; id: number }