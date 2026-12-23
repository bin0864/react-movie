import type { Dispatch, RefObject } from 'react'
import type { Todo, TodoActions } from '../type'
import { ACTIONS, type TodoAction } from './todo/actions'

export const createTodoActions = (
    dispatch: Dispatch<TodoAction>,
    idRef: RefObject<number>
): TodoActions => {
    return {
        createTodo: (title, rating, poster = "") => {
            const text = title.trim()

            if (!text) return

            const todo: Todo = {
                id: idRef.current++,
                isDone: false,
                title: text,
                rating,
                date: new Date().getTime(),
                poster,
                watchedDate: null
            }

            dispatch({
                type: ACTIONS.CREATE,
                todo
            })
        },

        toggleTodo: (id) =>
            dispatch({
                type: ACTIONS.TOGGLE,
                id,
                watchedDate: new Date().getTime()
            }),

        updateTodo: (targetId, updates) => {
            dispatch({
                type: ACTIONS.UPDATE,
                targetId,
                updates
            })
        },

        deleteTodo: (id) =>
            dispatch({
                type: ACTIONS.DELETE,
                id
            })
    }
}