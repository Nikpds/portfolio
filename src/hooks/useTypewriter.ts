import { useState, useEffect, useCallback, useRef } from 'react'

export function useTypewriter(words: string[], typingSpeed = 100, deletingSpeed = 50, pauseDuration = 2000) {
	const [displayText, setDisplayText] = useState('')
	const [showCursor, setShowCursor] = useState(true)
	const wordIndexRef = useRef(0)
	const charIndexRef = useRef(0)
	const isDeletingRef = useRef(false)

	const tick = useCallback(() => {
		const currentWord = words[wordIndexRef.current] || ''

		if (isDeletingRef.current) {
			charIndexRef.current--
			setDisplayText(currentWord.substring(0, charIndexRef.current))

			if (charIndexRef.current === 0) {
				isDeletingRef.current = false
				wordIndexRef.current = (wordIndexRef.current + 1) % words.length
				return typingSpeed
			}
			return deletingSpeed
		} else {
			charIndexRef.current++
			setDisplayText(currentWord.substring(0, charIndexRef.current))

			if (charIndexRef.current === currentWord.length) {
				isDeletingRef.current = true
				return pauseDuration
			}
			return typingSpeed
		}
	}, [words, typingSpeed, deletingSpeed, pauseDuration])

	useEffect(() => {
		let timeoutId: ReturnType<typeof setTimeout>

		const runTick = () => {
			const delay = tick()
			timeoutId = setTimeout(runTick, delay)
		}

		timeoutId = setTimeout(runTick, typingSpeed)

		return () => clearTimeout(timeoutId)
	}, [tick, typingSpeed])

	// Blinking cursor
	useEffect(() => {
		const interval = setInterval(() => {
			setShowCursor((prev) => !prev)
		}, 530)
		return () => clearInterval(interval)
	}, [])

	return { displayText, showCursor }
}
