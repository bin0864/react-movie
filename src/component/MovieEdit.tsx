import { useState, useRef } from 'react'
import type { FormEvent } from 'react'
import { useTodoStore } from '../context/TodoContext'
import Poster, { PosterInput } from './Poster'
import './MovieEdit.css'

const MovieEditor = () => {
    const { createTodo } = useTodoStore()

    const [title, setTitle] = useState("")
    const [rating, setRating] = useState(5)
    const [poster, setPoster] = useState("")
    const [posterLoading, setPosterLoading] = useState(false)

    const inputRef = useRef<HTMLInputElement>(null)

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (posterLoading) return

        if (!title.trim()) {
            inputRef.current?.focus()
            return
        }

        createTodo(title, rating, poster)

        setTitle("")
        setRating(5)
        setPoster("")
    }

    return (
        <section className="MovieEditor">
            <div className="editor-heading">
                <span>TICKET OFFICE</span>
                <span>ISSUE A NEW TICKET</span>
            </div>

            <form
                className="editor-form"
                onSubmit={onSubmit}
            >
                <div className="editor-poster">
                    <Poster
                        src={poster}
                        title={title}
                    />
                </div>

                <div className="editor-fields">
                    <input
                        type="text"
                        ref={inputRef}
                        value={title}
                        onChange={(e) =>
                            setTitle(e.target.value)
                        }
                        placeholder="영화 제목을 입력하세요"
                        aria-label="영화 제목"
                    />

                    <PosterInput
                        value={poster}
                        onChange={setPoster}
                        onBusyChange={setPosterLoading}
                    />

                    <div className="editor-bottom">
                        <select
                            value={rating}
                            onChange={(e) =>
                                setRating(Number(e.target.value))
                            }
                            aria-label="영화 별점"
                        >
                            <option value={5}>★★★★★</option>
                            <option value={4}>★★★★☆</option>
                            <option value={3}>★★★☆☆</option>
                            <option value={2}>★★☆☆☆</option>
                            <option value={1}>★☆☆☆☆</option>
                        </select>

                        <button
                            type="submit"
                            className="primary-button"
                            disabled={posterLoading}
                        >
                            티켓 발급 +
                        </button>
                    </div>
                </div>
            </form>
        </section>
    )
}

export default MovieEditor