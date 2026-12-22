import type { Todo, TodoUpdate } from "../../type"

export const ACTIONS={
    INIT:"INIT",
    CREATE:"CREATE",
    TOGGLE:"TOGGLE",
    UPDATE:"UPDATE",
    DELETE:"DELETE"
} as const

export type TodoAction=
| {type : "INIT", todos:Todo[]}