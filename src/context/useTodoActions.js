import { ACTIONS } from './actions'

export const createTodoActions = (dispatch, idRef) => {
    return {
        createTodo: (title, rating, poster = "") => {
            const text = (title ?? "").trim()

            if (!text) return

            const todo = {
                id: idRef.current++,
                isDone: false,
                title: text,
                rating: Number(rating),
                date: new Date().getTime(),
                poster: poster,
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