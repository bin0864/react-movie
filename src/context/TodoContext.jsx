import React, {
    createContext,
    useContext,
    useEffect,
    useReducer,
    useRef,
    useState
} from 'react'

import { ACTIONS } from './actions'
import { mockData } from './mockData'
import { todoReducer } from './reducer'
import { loadTodos, saveTodos } from './storage'
import { createTodoActions } from './useTodoActions'

const TodoContext = createContext()

export const TodoProvider = ({children}) => {
    const [todos, dispatch] = useReducer(todoReducer, [])
    const [initialized, setInitialized] = useState(false)
    const idRef = useRef(3)

    useEffect(() => {
        const saved = loadTodos()
        const initial = saved ?? mockData

        dispatch({
            type: ACTIONS.INIT,
            todos: initial
        })

        const maxid = initial.reduce(
            (max, t) => Math.max(max, t.id), -1
        )

        idRef.current = maxid + 1
        setInitialized(true)
    }, [])

    useEffect(() => {
        if (initialized) {
            saveTodos(todos)
        }
    }, [todos, initialized])

    const actions = createTodoActions(dispatch, idRef)

    return (
        <TodoContext.Provider value={{todos, ...actions}}>
            {children}
        </TodoContext.Provider>
    )
}

export const useTodoStore = () => {
    const v = useContext(TodoContext)

    if (!v) {
        throw new Error(
            'useTodoStore must be used within TodoProvider'
        )
    }

    return v
}