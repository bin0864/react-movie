import Header from './component/Header'
import MovieList from './component/MovieList'
import MovieEditor from './component/MovieEdit'
import { TodoProvider } from './context/TodoContext'
import './App.css'
import './media.css'

function App() {
    return (
        <TodoProvider>
            <div className='App'>
                <Header />
                <MovieEditor />
                <MovieList />
            </div>
        </TodoProvider>
    )
}

export default App