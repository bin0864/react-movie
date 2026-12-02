import React from 'react'
import './Header.css'

const Header = () => {
    const today = new Date()

    const dateText = today.toLocaleDateString('en-GB', {
        year: 'numeric',
        month: 'short',
        day: '2-digit'
    }).toUpperCase()

    return (
        <header className="Header">
            <div className="header-top">
                <span>영화 보는 날</span>
                <span>EST. 2026</span>
            </div>

            <h1>Movie Diary<span>🎥</span></h1>

            <p className="tagline">
                COLLECT YOUR CINEMATIC MOMENTS
            </p>

            <div className="header-bottom">
                <span>명작 모음.zip</span>
                <time>{dateText}</time>
            </div>
        </header>
    )
}

export default Header