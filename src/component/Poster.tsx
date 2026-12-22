import { useState } from 'react'
import type { ChangeEvent } from 'react'

type PosterProps = {
    src: string
    title: string
}

type PosterInputProps = {
    value: string
    onChange: (value: string) => void
    onBusyChange?: (busy: boolean) => void
}

export const resizePoster = (file: File): Promise<string> => {
    return new Promise<string>((resolve, reject) => {
        if (!file || !file.type.startsWith('image/')) {
            reject(new Error('이미지 파일을 선택해주세요.'))
            return
        }

        const reader = new FileReader()

        reader.onload = () => {
            const img = new Image()

            img.onload = () => {
                try {
                    const canvas = document.createElement('canvas')

                    const ratio = Math.min(
                        1,
                        480 / Math.max(img.width, img.height)
                    )

                    canvas.width = Math.max(
                        1, Math.round(img.width * ratio)
                    )

                    canvas.height = Math.max(
                        1, Math.round(img.height * ratio)
                    )

                    const ctx = canvas.getContext('2d')

                    if (!ctx) throw new Error('Canvas context not found')

                    ctx.fillStyle = '#fff'

                    ctx.fillRect(
                        0, 0, canvas.width, canvas.height
                    )

                    ctx.drawImage(
                        img,
                        0,
                        0,
                        canvas.width,
                        canvas.height
                    )

                    resolve(
                        canvas.toDataURL('image/jpeg', 0.75)
                    )
                } catch {
                    reject(new Error('이미지를 처리할 수 없습니다.'))
                }
            }

            img.onerror = () => {
                reject(new Error('이미지를 불러올 수 없습니다.'))
            }

            if (typeof reader.result !== 'string') {
                reject(new Error('이미지를 읽을 수 없습니다.'))
                return
            }

            img.src = reader.result
        }

        reader.onerror = () => {
            reject(new Error('파일을 읽을 수 없습니다.'))
        }

        reader.readAsDataURL(file)
    })
}

export const Poster = ({ src, title }: PosterProps) => {
    const [failedSrc, setFailedSrc] = useState<string | null>(null)

    return (
        <div className="poster">
            {src && failedSrc !== src ? (
                <img
                    src={src}
                    alt={`${title} 포스터`}
                    onError={() => setFailedSrc(src)}
                />
            ) : (
                <div className="poster-placeholder">
                    <span>MOVIE DIARY</span>

                    <div className="poster-symbol">
                        <svg
                            viewBox="0 0 60 60"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            aria-hidden="true"
                        >
                            <rect
                                x="8"
                                y="20"
                                width="44"
                                height="32"
                                rx="2"
                            />

                            <path d="M8 20L5 11L48 2L51 11Z" />
                            <path d="M17 9L23 17M30 6L36 14" />
                            <path d="M8 31H52" />
                        </svg>
                    </div>

                    <strong>{title || "YOUR MOVIE"}</strong>

                    <small>NO POSTER</small>
                </div>
            )}
        </div>
    )
}

export const PosterInput = ({
    value,
    onChange,
    onBusyChange
}: PosterInputProps) => {
    const [url, setUrl] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const onUpload = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]

        e.target.value = ""

        if (!file) return

        setError("")
        setLoading(true)
        onBusyChange?.(true)

        try {
            const result = await resizePoster(file)
            onChange(result)
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : '이미지를 처리할 수 없습니다.'
            )
        } finally {
            setLoading(false)
            onBusyChange?.(false)
        }
    }

    const onApplyUrl = () => {
        const text = url.trim()

        if (!/^https?:\/\//i.test(text)) {
            setError('올바른 이미지 URL을 입력해주세요.')
            return
        }

        onChange(text)
        setUrl("")
        setError("")
    }

    return (
        <div className="poster-input">
            <label className="upload-label">
                {loading ? "처리 중..." : "포스터 선택"}

                <input
                    type="file"
                    accept="image/*"
                    onChange={onUpload}
                    disabled={loading}
                />
            </label>

            <div className="url-row">
                <input
                    type="url"
                    value={url}
                    placeholder="이미지 URL"
                    onChange={(e) => setUrl(e.target.value)}
                    aria-label="포스터 이미지 URL"
                />

                <button
                    type="button"
                    onClick={onApplyUrl}
                    disabled={loading}
                >
                    적용
                </button>
            </div>

            {value && (
                <button
                    type="button"
                    className="text-button"
                    disabled={loading}
                    onClick={() => onChange("")}
                >
                    이미지 제거
                </button>
            )}

            {error && (
                <small className="error">
                    {error}
                </small>
            )}
        </div>
    )
}

export default Poster