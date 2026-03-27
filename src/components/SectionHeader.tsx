import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface SectionHeaderProps {
	title: string
	subtitle: string
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
	const ref = useRef<HTMLDivElement>(null)
	const isInView = useInView(ref, { once: true, amount: 0.5 })

	return (
		<div
			ref={ref}
			style={{
				textAlign: 'center',
				marginBottom: 64,
			}}
		>
			<motion.h2
				initial={{ opacity: 0, y: 20 }}
				animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
				transition={{ duration: 0.5 }}
				style={{
					fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
					fontWeight: 700,
					background: 'var(--accent-gradient)',
					WebkitBackgroundClip: 'text',
					WebkitTextFillColor: 'transparent',
					backgroundClip: 'text',
					marginBottom: 12,
				}}
			>
				{title}
			</motion.h2>
			<motion.p
				initial={{ opacity: 0, y: 20 }}
				animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
				transition={{ duration: 0.5, delay: 0.1 }}
				style={{
					color: 'var(--text-secondary)',
					fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
					maxWidth: 600,
					margin: '0 auto',
				}}
			>
				{subtitle}
			</motion.p>
			<motion.div
				initial={{ scaleX: 0 }}
				animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
				transition={{ duration: 0.6, delay: 0.2 }}
				style={{
					width: 60,
					height: 3,
					background: 'var(--accent-gradient)',
					margin: '20px auto 0',
					borderRadius: 'var(--radius-full)',
				}}
			/>
		</div>
	)
}
