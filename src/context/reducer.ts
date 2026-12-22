import { ACTIONS } from './todo/actions'
import type { TodoAction } from './todo/actions'
import type { Todo } from '../type'

export const todoReducer = (
    state: Todo[],
    action: TodoAction
): Todo[] => {
    switch (action.type) {
        case ACTIONS.INIT:
            return action.todos

        case ACTIONS.CREATE:
            return [action.todo, ...state]

        case ACTIONS.TOGGLE:
            return state.map((t) =>
                t.id === action.id
                    ? {
                        ...t,
                        isDone: !t.isDone,
                        watchedDate: t.isDone
                            ? null
                            : action.watchedDate
                    }
                    : t
            )

        case ACTIONS.UPDATE:
            return state.map((t) =>
                t.id === action.targetId
                    ? { ...t, ...action.updates }
                    : t
            )

        case ACTIONS.DELETE:
            return state.filter((t) =>
                t.id !== action.id
            )

        default:
            return state
    }
}