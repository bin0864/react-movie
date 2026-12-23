import { useId } from 'react'
import type { CSSProperties } from 'react'
import './WatchStamp.css'

type WatchStampProps = {
    watchedDate: number | null
    movieId: number
}

const WatchStamp = ({ watchedDate, movieId }: WatchStampProps) => {
    const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')

    const topId = `stamp-top-${uid}`
    const bottomId = `stamp-bottom-${uid}`
    const filterId = `stamp-ink-${uid}`

    const date = watchedDate !== null
        ? new Date(watchedDate)
        : null

    const validDate = date && !isNaN(date.getTime())

    const day = validDate
        ? date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short'
        }).toUpperCase()
        : 'WATCHED'

    const year = validDate
        ? date.getFullYear()
        : 'DATE UNKNOWN'

    const angles = [-13, 8, -9, 12, -6]

    const angle = angles[
        Math.abs(movieId) % angles.length
    ]

    return (
        <div
            className="watch-stamp"
            style={{ '--stamp-angle': `${angle}deg` } as CSSProperties}
            role="img"
            aria-label={`관람 완료 ${day} ${year}`}
        >
            <svg viewBox="0 0 200 200">
                <defs>
                    <path
                        id={topId}
                        d="M28 100 A72 72 0 0 1 172 100"
                    />

                    <path
                        id={bottomId}
                        d="M17 100 A83 83 0 0 0 183 100"
                    />

                    <filter id={filterId}>
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.18"
                            numOctaves="3"
                            seed="8"
                            result="noise"
                        />

                        <feDisplacementMap
                            in="SourceGraphic"
                            in2="noise"
                            scale="1.8"
                            xChannelSelector="R"
                            yChannelSelector="G"
                        />
                    </filter>
                </defs>

                <g
                    fill="currentColor"
                    filter={`url(#${filterId})`}
                >
                    <circle
                        cx="100"
                        cy="100"
                        r="94"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                    />

                    <circle
                        cx="100"
                        cy="100"
                        r="89"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                    />

                    <circle
                        cx="100"
                        cy="100"
                        r="57"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeDasharray="140 38"
                    />

                    <text
                        fontSize="15"
                        fontWeight="700"
                        letterSpacing="3"
                        fontFamily="Arial, sans-serif"
                    >
                        <textPath
                            href={`#${topId}`}
                            startOffset="50%"
                            textAnchor="middle"
                        >
                            MOVIE DIARY
                        </textPath>
                    </text>

                    <text
                        fontSize="14"
                        fontWeight="600"
                        letterSpacing="3"
                        fontFamily="Arial, sans-serif"
                    >
                        <textPath
                            href={`#${bottomId}`}
                            startOffset="50%"
                            textAnchor="middle"
                        >
                            • WATCHED •
                        </textPath>
                    </text>

                    <text
                        x="100"
                        y="100"
                        fontSize={validDate ? "28" : "19"}
                        fontFamily="Georgia, serif"
                        fontWeight="700"
                        textAnchor="middle"
                    >
                        {day}
                    </text>

                    <text
                        x="100"
                        y="121"
                        fontSize={validDate ? "14" : "9"}
                        letterSpacing="2"
                        textAnchor="middle"
                    >
                        {year}
                    </text>
                </g>
            </svg>
        </div>
    )
}

export default WatchStamp