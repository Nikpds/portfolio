import { useState, useEffect, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import SectionHeader from '../../components/SectionHeader'

interface TestimonialItem {
	quote: string
	name: string
	role: string
	company: string
}

export default function Testimonials() {
	const { t } = useTranslation()
	const items = t('testimonials.items', { returnObjects: true }) as TestimonialItem[]
	const [current, setCurrent] = useState(0)
	const [isPaused, setIsPaused] = useState(false)

	const next = useCallback(() => {
		setCurrent((prev) => (prev + 1) % items.length)
	}, [items.length])

	const prev = () => {
		setCurrent((p) => (p - 1 + items.length) % items.length)
	}

	useEffect(() => {
		if (isPaused) return
		const interval = setInterval(next, 5000)
		return () => clearInterval(interval)
	}, [isPaused, next])

	return (
		<section
			className="section"
			style={{ background: 'var(--bg-secondary)' }}
		>
			<div className="container">
				<SectionHeader
					title={t('testimonials.title')}
					subtitle={t('testimonials.subtitle')}
				/>

				<div
					onMouseEnter={() => setIsPaused(true)}
					onMouseLeave={() => setIsPaused(false)}
					style={{
						maxWidth: 700,
						margin: '0 auto',
						position: 'relative',
						minHeight: 260,
					}}
				>
					<AnimatePresence mode="wait">
						<motion.div
							key={current}
							initial={{ opacity: 0, x: 50 }}
							animate={{ opacity: 1, x: 0 }}
							exit={{ opacity: 0, x: -50 }}
							transition={{ duration: 0.4 }}
							style={{
								textAlign: 'center',
								padding: '0 48px',
							}}
						>
							<FaQuoteLeft
								style={{
									fontSize: 36,
									color: 'var(--accent-primary)',
									opacity: 0.3,
									marginBottom: 20,
								}}
							/>
							<p
								style={{
									color: 'var(--text-primary)',
									fontSize: 'clamp(1rem, 2vw, 1.15rem)',
									lineHeight: 1.8,
									fontStyle: 'italic',
									marginBottom: 24,
								}}
							>
								&ldquo;{items[current].quote}&rdquo;
							</p>
							<div>
								<p
									style={{
										color: 'var(--text-primary)',
										fontWeight: 600,
										fontSize: '1rem',
										marginBottom: 4,
									}}
								>
									{items[current].name}
								</p>
								<p
									style={{
										color: 'var(--text-secondary)',
										fontSize: '0.85rem',
									}}
								>
									{items[current].role}, {items[current].company}
								</p>
							</div>
						</motion.div>
					</AnimatePresence>

					{/* Navigation Arrows */}
					<button
						onClick={prev}
						aria-label="Previous testimonial"
						style={{
							position: 'absolute',
							left: 0,
							top: '50%',
							transform: 'translateY(-50%)',
							background: 'var(--bg-surface)',
							border: '1px solid var(--border)',
							borderRadius: '50%',
							width: 40,
							height: 40,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							color: 'var(--text-secondary)',
							cursor: 'pointer',
							transition: 'all 0.2s ease',
							fontSize: 14,
						}}
					>
						<FaChevronLeft />
					</button>
					<button
						onClick={next}
						aria-label="Next testimonial"
						style={{
							position: 'absolute',
							right: 0,
							top: '50%',
							transform: 'translateY(-50%)',
							background: 'var(--bg-surface)',
							border: '1px solid var(--border)',
							borderRadius: '50%',
							width: 40,
							height: 40,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							color: 'var(--text-secondary)',
							cursor: 'pointer',
							transition: 'all 0.2s ease',
							fontSize: 14,
						}}
					>
						<FaChevronRight />
					</button>
				</div>

				{/* Dot Indicators */}
				<div
					style={{
						display: 'flex',
						justifyContent: 'center',
						gap: 8,
						marginTop: 32,
					}}
				>
					{items.map((_, i) => (
						<button
							key={i}
							onClick={() => setCurrent(i)}
							aria-label={`Go to testimonial ${i + 1}`}
							style={{
								width: i === current ? 24 : 8,
								height: 8,
								borderRadius: 'var(--radius-full)',
								background:
									i === current
										? 'var(--accent-primary)'
										: 'var(--bg-surface)',
								border: 'none',
								cursor: 'pointer',
								transition: 'all 0.3s ease',
								padding: 0,
							}}
						/>
					))}
				</div>
			</div>
		</section>
	)
}
