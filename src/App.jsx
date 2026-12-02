import React from 'react'
import Header from './component/Header'
import MovieList from './component/MovieList'
import MovieEditor from './component/MovieEdit'

import {
    TodoProvider,
    useTodoStore
} from './context/TodoContext'

import './App.css'
import './media.css'

const Diary = () => {
    const { storageError } = useTodoStore()

    return (
        <main className="App">
            <Header />

            <MovieEditor />

            {storageError && (
                <p className="storage-error" role="alert">
                    {storageError}
                </p>
            )}

            <MovieList />

            <footer className="ArchiveFooter">
                <span>THANK YOU FOR WATCHING.</span>
                <span>EVERY FILM HAS A STORY.</span>
            </footer>
        </main>
    )
}

function App() {
    return (
        <TodoProvider>
            <Diary />
        </TodoProvider>
    )
}

export default App