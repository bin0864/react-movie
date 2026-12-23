import type { Todo } from '../type'

const LS_KEY = "movie-context-v1"

export const loadTodos = (): Todo[] | null => {
    try {
        const saved = JSON.parse(
            localStorage.getItem(LS_KEY) || "null"
        ) as Todo[] | null

        if (!Array.isArray(saved)) return null

        return saved.map(movie => ({
            ...movie,
            poster: movie.poster ?? "",
            watchedDate: movie.watchedDate ?? null
        }))
    } catch {
        return null
    }
}

export const saveTodos = (todos: Todo[]): boolean => {
    try {
        localStorage.setItem(
            LS_KEY,
            JSON.stringify(todos)
        )

        return true
    } catch {
        return false
    }
}