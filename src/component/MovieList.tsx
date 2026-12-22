import { useState } from 'react'
import MovieItem from './MovieItem'
import { useTodoStore } from '../context/TodoContext'
import './MovieList.css'

type MovieFilter = 'all' | 'watched' | 'reserved'

const MovieList = () => {
    const { todos: movies } = useTodoStore()

    const [search, setSearch] = useState("")
    const [filter, setFilter] = useState<MovieFilter>("all")

    const watchedCount = movies.filter(
        movie => movie.isDone
    ).length

    const reservedCount = movies.length - watchedCount

    const filteredMovies = movies.filter(movie => {
        const matchedTitle = movie.title
            .toLowerCase()
            .includes(search.trim().toLowerCase())

        const matchedStatus =
            filter === "all" ||
            (filter === "watched" && movie.isDone) ||
            (filter === "reserved" && !movie.isDone)

        return matchedTitle && matchedStatus
    })

    return (
        <section className="MovieList">
            <div className="collection-header">
                <h2>My Tickets</h2>

                <span>
                    {String(movies.length).padStart(2, '0')}
                    {" TICKETS"}
                </span>
            </div>

            <div className="ticket-filters">
                <button
                    className={filter === "all" ? "active" : ""}
                    aria-pressed={filter === "all"}
                    onClick={() => setFilter("all")}
                >
                    전체
                    <span>{movies.length}</span>
                </button>

                <button
                    className={filter === "reserved" ? "active" : ""}
                    aria-pressed={filter === "reserved"}
                    onClick={() => setFilter("reserved")}
                >
                    관람 예정
                    <span>{reservedCount}</span>
                </button>

                <button
                    className={filter === "watched" ? "active" : ""}
                    aria-pressed={filter === "watched"}
                    onClick={() => setFilter("watched")}
                >
                    관람 완료
                    <span>{watchedCount}</span>
                </button>
            </div>

            <div className="search-box">
                <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    fill="none"
                    strokeWidth="1.5"
                    aria-hidden="true"
                >
                    <circle cx="11" cy="11" r="7" />
                    <path d="M16 16L21 21" />
                </svg>

                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="수집한 영화 티켓을 검색하세요."
                    aria-label="영화 검색"
                />
            </div>

            <div className="movies-wrapper">
                {filteredMovies.map(movie => (
                    <MovieItem
                        key={movie.id}
                        {...movie}
                    />
                ))}

                {filteredMovies.length === 0 && (
                    <div className="empty-list">
                        <strong>NO TICKETS FOUND</strong>
                        <p>해당하는 영화 티켓이 없습니다.</p>
                    </div>
                )}
            </div>
        </section>
    )
}

export default MovieList