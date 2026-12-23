export type Todo = {
    id: number
    title: string
    rating: number
    poster: string
    isDone: boolean
    date: number
    watchedDate: number | null
}

export type TodoUpdate = Partial<Omit<Todo, 'id'>>

export type TodoActions = {
    createTodo: (title: string, rating: number, poster?: string) => void
    toggleTodo: (id: number) => void
    updateTodo: (targetId: number, updates: TodoUpdate) => void
    deleteTodo: (id: number) => void
}

export type TodoContextValue = TodoActions & {
    todos: Todo[]
    storageError: string
}