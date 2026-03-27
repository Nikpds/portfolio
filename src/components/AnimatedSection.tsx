import type { ReactNode } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface AnimatedSectionProps {
	children: ReactNode
	className?: string
	delay?: number
	direction?: 'up' | 'left' | 'right'
}

export default function AnimatedSection({
	children,
	className,
	delay = 0,
	direction = 'up',
}: AnimatedSectionProps) {
	const ref = useRef<HTMLDivElement>(null)
	const isInView = useInView(ref, { once: true, amount: 0.2 })

	const directionOffset = {
		up: { x: 0, y: 40 },
		left: { x: -40, y: 0 },
		right: { x: 40, y: 0 },
	}

	return (
		<motion.div
			ref={ref}
			className={className}
			initial={{
				opacity: 0,
				x: directionOffset[direction].x,
				y: directionOffset[direction].y,
			}}
			animate={
				isInView
					? { opacity: 1, x: 0, y: 0 }
					: {
							opacity: 0,
							x: directionOffset[direction].x,
							y: directionOffset[direction].y,
						}
			}
			transition={{
				duration: 0.6,
				delay,
				ease: [0.25, 0.46, 0.45, 0.94],
			}}
		>
			{children}
		</motion.div>
	)
}
