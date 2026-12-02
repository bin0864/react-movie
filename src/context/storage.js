const LS_KEY = "movie-context-v1"

export const loadTodos = () => {
    try {
        const saved = JSON.parse(
            localStorage.getItem(LS_KEY) || "null"
        )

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

export const saveTodos = (todos) => {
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