import {
    createContext,
    useContext,
    useEffect,
    useReducer,
    useRef,
    useState
} from 'react'

import type { ReactNode } from 'react'
import type { TodoContextValue } from '../type'
import { ACTIONS } from './todo/actions'
import { mockData } from './todo/mockData'
import { todoReducer } from './reducer'
import { loadTodos, saveTodos } from './storage'
import { createTodoActions } from './useTodoActions'

const TodoContext = createContext<TodoContextValue | null>(null)

export const TodoProvider = ({ children }: { children: ReactNode }) => {
    const [todos, dispatch] = useReducer(todoReducer, [])
    const [initialized, setInitialized] = useState(false)
    const [storageError, setStorageError] = useState("")
    const idRef = useRef(3)

    useEffect(() => {
        const saved = loadTodos()
        const initial = saved ?? mockData

        dispatch({
            type: ACTIONS.INIT,
            todos: initial
        })

        const maxid = initial.reduce(
            (max, t) => Math.max(max, t.id),
            -1
        )

        idRef.current = maxid + 1
        setInitialized(true)
    }, [])

    useEffect(() => {
        if (initialized) {
            const success = saveTodos(todos)

            setStorageError(
                success
                    ? ""
                    : "저장 공간이 부족합니다. 이미지 용량을 줄여주세요."
            )
        }
    }, [todos, initialized])

    const actions = createTodoActions(dispatch, idRef)

    return (
        <TodoContext.Provider
            value={{ todos, storageError, ...actions }}
        >
            {children}
        </TodoContext.Provider>
    )
}

export const useTodoStore = (): TodoContextValue => {
    const v = useContext(TodoContext)

    if (!v) {
        throw new Error(
            'useTodoStore must be used within TodoProvider'
        )
    }

    return v
}