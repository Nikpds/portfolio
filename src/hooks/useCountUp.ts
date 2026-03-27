import { useState, useEffect, useRef, useCallback } from 'react'

export function useCountUp(target: number, inView: boolean, duration = 2000) {
	const [count, setCount] = useState(0)
	const rafRef = useRef<number | null>(null)
	const startTimeRef = useRef<number | null>(null)
	const hasAnimated = useRef(false)

	const animate = useCallback(
		(timestamp: number) => {
			if (!startTimeRef.current) startTimeRef.current = timestamp
			const elapsed = timestamp - startTimeRef.current
			const progress = Math.min(elapsed / duration, 1)
			// ease-out cubic
			const eased = 1 - Math.pow(1 - progress, 3)
			setCount(Math.round(eased * target))

			if (progress < 1) {
				rafRef.current = requestAnimationFrame(animate)
			}
		},
		[target, duration],
	)

	useEffect(() => {
		if (inView && !hasAnimated.current) {
			hasAnimated.current = true
			startTimeRef.current = null
			rafRef.current = requestAnimationFrame(animate)
		}
		return () => {
			if (rafRef.current) cancelAnimationFrame(rafRef.current)
		}
	}, [inView, animate])

	return count
}
