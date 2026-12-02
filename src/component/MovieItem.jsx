import React, { useState } from 'react'
import { useTodoStore } from '../context/TodoContext'
import Poster, { PosterInput } from './Poster'
import WatchStamp from './WatchStamp'
import './MovieItem.css'

const toInputDate = (time) => {
    const d = new Date(time)

    const mm = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')

    return `${d.getFullYear()}-${mm}-${dd}`
}

const MovieItem = ({
    id,
    isDone,
    title,
    rating,
    date,
    poster = "",
    watchedDate = null
}) => {
    const {
        toggleTodo,
        updateTodo,
        deleteTodo
    } = useTodoStore()

    const [isEdit, setIsEdit] = useState(false)
    const [editTitle, setEditTitle] = useState(title)
    const [editRating, setEditRating] = useState(rating)
    const [editDate, setEditDate] = useState(toInputDate(date))
    const [editPoster, setEditPoster] = useState(poster)
    const [posterLoading, setPosterLoading] = useState(false)

    const ticketNo = String(id + 1).padStart(4, '0')

    const onChangeCheck = () => {
        toggleTodo(id)
    }

    const onClickUpdate = () => {
        if (posterLoading) return

        if (isEdit) {
            if (!editTitle.trim() || !editDate) return

            updateTodo(id, {
                title: editTitle.trim(),
                rating: Number(editRating),
                date: new Date(
                    editDate + 'T00:00:00'
                ).getTime(),
                poster: editPoster
            })
        } else {
            setEditTitle(title)
            setEditRating(rating)
            setEditDate(toInputDate(date))
            setEditPoster(poster)
        }

        setIsEdit(!isEdit)
    }

    const onClickCancel = () => {
        setEditTitle(title)
        setEditRating(rating)
        setEditDate(toInputDate(date))
        setEditPoster(poster)
        setIsEdit(false)
    }

    const onClickDelete = () => {
        deleteTodo(id)
    }

    return (
        <article
            className={`
                MovieItem
                ${isDone ? 'isDone' : ''}
                ${isEdit ? 'isEditing' : ''}
            `}
        >
            {/* 포스터 영역 */}

            <div className="ticket-poster">
                <Poster
                    src={isEdit ? editPoster : poster}
                    title={isEdit ? editTitle : title}
                />
            </div>

            {/* 티켓 정보 영역 */}

            <div className="ticket-content">
                <div className="ticket-heading">
                    <span>CINEMA TICKET</span>
                    <span>NO. {ticketNo}</span>
                </div>

                {isEdit ? (
                    <div className="ticket-edit">
                        <input
                            type="text"
                            className="title"
                            value={editTitle}
                            onChange={(e) =>
                                setEditTitle(e.target.value)
                            }
                            aria-label="영화 제목 수정"
                        />

                        <div className="edit-meta">
                            <select
                                className="rating"
                                value={editRating}
                                onChange={(e) =>
                                    setEditRating(e.target.value)
                                }
                                aria-label="평점 수정"
                            >
                                <option value={5}>★★★★★</option>
                                <option value={4}>★★★★☆</option>
                                <option value={3}>★★★☆☆</option>
                                <option value={2}>★★☆☆☆</option>
                                <option value={1}>★☆☆☆☆</option>
                            </select>

                            <input
                                type="date"
                                className="date"
                                value={editDate}
                                onChange={(e) =>
                                    setEditDate(e.target.value)
                                }
                                aria-label="기록 날짜 수정"
                            />
                        </div>

                        <PosterInput
                            value={editPoster}
                            onChange={setEditPoster}
                            onBusyChange={setPosterLoading}
                        />
                    </div>
                ) : (
                    <>
                        <h3 className="title">
                            {title}
                        </h3>

                        <div className="ticket-rating">
                            {'★'.repeat(rating)}
                            {'☆'.repeat(5 - rating)}
                        </div>

                        <div className="ticket-date">
                            <span>ISSUED DATE</span>

                            <time>
                                {new Date(date)
                                    .toLocaleDateString('ko-KR')}
                            </time>
                        </div>
                    </>
                )}

                <div className="ticket-controls">
                    <label className="watch-check">
                        <input
                            type="checkbox"
                            checked={isDone}
                            onChange={onChangeCheck}
                        />

                        <span>
                            {isDone ? '관람 완료' : '관람 예정'}
                        </span>
                    </label>

                    <div className="btns-wrap">
                        <button
                            className="updateBtn"
                            onClick={onClickUpdate}
                            disabled={posterLoading}
                        >
                            {isEdit ? '저장' : '수정'}
                        </button>

                        {isEdit && (
                            <button
                                className="cancelBtn"
                                onClick={onClickCancel}
                                disabled={posterLoading}
                            >
                                취소
                            </button>
                        )}

                        <button
                            className="deleteBtn"
                            onClick={onClickDelete}
                            disabled={posterLoading}
                        >
                            삭제
                        </button>
                    </div>
                </div>

                {/* 관람 완료 스탬프 */}

                {isDone && !isEdit && (
                    <WatchStamp
                        watchedDate={watchedDate}
                        movieId={id}
                    />
                )}
            </div>

            {/* 티켓 절취 영역 */}

            <div className="ticket-stub">
                <span className="stub-label">
                    ADMIT ONE
                </span>

                <div
                    className="ticket-barcode"
                    aria-hidden="true"
                />

                <span className="stub-number">
                    {ticketNo}
                </span>
            </div>
        </article>
    )
}

export default MovieItem