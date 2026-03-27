import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function CTABanner() {
	const { t } = useTranslation()

	const particles = useMemo(
		() =>
			Array.from({ length: 20 }, (_, i) => ({
				id: i,
				x: Math.random() * 100,
				y: Math.random() * 100,
				size: Math.random() * 4 + 2,
				duration: Math.random() * 5 + 3,
				delay: Math.random() * 3,
			})),
		[],
	)

	return (
		<section
			style={{
				padding: '80px 0',
				position: 'relative',
				overflow: 'hidden',
				background: 'var(--accent-gradient)',
			}}
		>
			{/* Floating Particles */}
			{particles.map((p) => (
				<motion.div
					key={p.id}
					animate={{
						y: [0, -20, 0],
						opacity: [0.2, 0.5, 0.2],
					}}
					transition={{
						duration: p.duration,
						repeat: Infinity,
						delay: p.delay,
						ease: 'easeInOut',
					}}
					style={{
						position: 'absolute',
						left: `${p.x}%`,
						top: `${p.y}%`,
						width: p.size,
						height: p.size,
						borderRadius: '50%',
						background: 'rgba(255,255,255,0.3)',
						pointerEvents: 'none',
					}}
				/>
			))}

			<div
				className="container"
				style={{
					textAlign: 'center',
					position: 'relative',
					zIndex: 2,
				}}
			>
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5 }}
					style={{
						fontSize: 'clamp(1.6rem, 4vw, 2.5rem)',
						fontWeight: 700,
						color: '#fff',
						marginBottom: 16,
					}}
				>
					{t('cta.title')}
				</motion.h2>
				<motion.p
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: 0.1 }}
					style={{
						color: 'rgba(255,255,255,0.85)',
						fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
						maxWidth: 550,
						margin: '0 auto 32px',
						lineHeight: 1.7,
					}}
				>
					{t('cta.description')}
				</motion.p>
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5, delay: 0.2 }}
					whileHover={{ scale: 1.05 }}
				>
					<Link
						to="/contact"
						style={{
							display: 'inline-block',
							padding: '14px 36px',
							background: '#fff',
							color: 'var(--accent-primary)',
							borderRadius: 'var(--radius-full)',
							fontWeight: 700,
							fontSize: '1rem',
							textDecoration: 'none',
							transition: 'transform 0.2s ease',
						}}
					>
						{t('cta.button')}
					</Link>
				</motion.div>
			</div>
		</section>
	)
}
