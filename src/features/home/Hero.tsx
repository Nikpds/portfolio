import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaChevronDown } from 'react-icons/fa'
import { useTypewriter } from '../../hooks/useTypewriter'

function Particles() {
	const particles = useMemo(
		() =>
			Array.from({ length: 50 }, (_, i) => ({
				id: i,
				x: Math.random() * 100,
				y: Math.random() * 100,
				size: Math.random() * 3 + 1,
				opacity: Math.random() * 0.5 + 0.1,
				duration: Math.random() * 6 + 4,
				delay: Math.random() * 4,
			})),
		[],
	)

	return (
		<>
			{particles.map((p) => (
				<motion.div
					key={p.id}
					animate={{
						y: [0, -30, 0],
						x: [0, Math.random() * 20 - 10, 0],
						opacity: [p.opacity, p.opacity * 1.5, p.opacity],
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
						background: 'var(--accent-secondary)',
						opacity: p.opacity,
						pointerEvents: 'none',
					}}
				/>
			))}
		</>
	)
}

function FloatingShapes() {
	const shapes = useMemo(
		() => [
			{
				type: 'circle' as const,
				size: 80,
				top: '20%',
				left: '10%',
				duration: 8,
				color: 'rgba(108, 99, 255, 0.08)',
			},
			{
				type: 'circle' as const,
				size: 120,
				top: '60%',
				right: '8%',
				duration: 10,
				color: 'rgba(0, 212, 255, 0.06)',
			},
			{
				type: 'hexagon' as const,
				size: 60,
				top: '30%',
				right: '20%',
				duration: 7,
				color: 'rgba(108, 99, 255, 0.06)',
			},
			{
				type: 'circle' as const,
				size: 40,
				top: '75%',
				left: '25%',
				duration: 9,
				color: 'rgba(0, 212, 255, 0.08)',
			},
		],
		[],
	)

	return (
		<>
			{shapes.map((shape, i) => (
				<motion.div
					key={i}
					animate={{
						y: [0, -20, 0],
						rotate: [0, shape.type === 'hexagon' ? 60 : 360],
					}}
					transition={{
						duration: shape.duration,
						repeat: Infinity,
						ease: 'easeInOut',
					}}
					style={{
						position: 'absolute',
						top: shape.top,
						left: shape.left,
						right: (shape as Record<string, unknown>).right as string | undefined,
						width: shape.size,
						height: shape.size,
						borderRadius: shape.type === 'circle' ? '50%' : '16px',
						background: shape.color,
						border: `1px solid ${shape.color}`,
						pointerEvents: 'none',
					}}
				/>
			))}
		</>
	)
}

export default function Hero() {
	const { t } = useTranslation()
	const roles = t('hero.roles', { returnObjects: true }) as string[]
	const { displayText, showCursor } = useTypewriter(roles, 100, 50, 2000)

	return (
		<section
			style={{
				minHeight: `calc(100vh - var(--nav-height))`,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				position: 'relative',
				overflow: 'hidden',
				background:
					'radial-gradient(ellipse at 50% 0%, rgba(108,99,255,0.08) 0%, transparent 60%), var(--bg-primary)',
			}}
		>
			<Particles />
			<FloatingShapes />

			<div
				className="container"
				style={{
					textAlign: 'center',
					position: 'relative',
					zIndex: 2,
					padding: '60px 24px',
				}}
			>
				{/* Greeting */}
				<motion.p
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.2 }}
					style={{
						color: 'var(--text-secondary)',
						fontSize: 'clamp(1rem, 2vw, 1.2rem)',
						marginBottom: 8,
						fontWeight: 400,
					}}
				>
					{t('hero.greeting')}
				</motion.p>

				{/* Name */}
				<motion.h1
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.4 }}
					style={{
						fontSize: 'clamp(2.5rem, 7vw, 4.5rem)',
						fontWeight: 800,
						background: 'var(--accent-gradient)',
						WebkitBackgroundClip: 'text',
						WebkitTextFillColor: 'transparent',
						backgroundClip: 'text',
						marginBottom: 16,
						lineHeight: 1.1,
					}}
				>
					{t('hero.name')}
				</motion.h1>

				{/* Typewriter */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.6 }}
					style={{
						fontSize: 'clamp(1.1rem, 3vw, 1.6rem)',
						color: 'var(--text-primary)',
						marginBottom: 12,
						fontFamily: 'var(--font-mono)',
						minHeight: '2.2em',
					}}
				>
					<span style={{ color: 'var(--text-secondary)' }}>
						{'I build '}
					</span>
					<span style={{ color: 'var(--accent-secondary)' }}>
						{displayText}
					</span>
					<span
						style={{
							color: 'var(--accent-primary)',
							opacity: showCursor ? 1 : 0,
							transition: 'opacity 0.1s',
						}}
					>
						|
					</span>
				</motion.div>

				{/* Subtitle */}
				<motion.p
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.7 }}
					style={{
						color: 'var(--accent-primary)',
						fontSize: 'clamp(0.85rem, 1.5vw, 1rem)',
						fontWeight: 500,
						letterSpacing: '0.1em',
						textTransform: 'uppercase',
						marginBottom: 16,
					}}
				>
					{t('hero.subtitle')}
				</motion.p>

				{/* Description */}
				<motion.p
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.8 }}
					style={{
						color: 'var(--text-secondary)',
						fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)',
						maxWidth: 620,
						margin: '0 auto 40px',
						lineHeight: 1.7,
					}}
				>
					{t('hero.description')}
				</motion.p>

				{/* CTA Buttons */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 1 }}
					style={{
						display: 'flex',
						gap: 16,
						justifyContent: 'center',
						flexWrap: 'wrap',
					}}
				>
					<Link
						to="/projects"
						style={{
							padding: '14px 32px',
							border: '2px solid var(--accent-primary)',
							borderRadius: 'var(--radius-full)',
							color: 'var(--accent-primary)',
							textDecoration: 'none',
							fontWeight: 600,
							fontSize: '0.95rem',
							transition: 'all 0.3s ease',
							background: 'transparent',
						}}
					>
						{t('hero.cta_work')}
					</Link>
					<Link
						to="/contact"
						style={{
							padding: '14px 32px',
							background: 'var(--accent-gradient)',
							borderRadius: 'var(--radius-full)',
							color: '#fff',
							textDecoration: 'none',
							fontWeight: 600,
							fontSize: '0.95rem',
							border: '2px solid transparent',
							transition: 'all 0.3s ease',
						}}
					>
						{t('hero.cta_contact')}
					</Link>
				</motion.div>

				{/* Scroll Down Chevron */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1, y: [0, 10, 0] }}
					transition={{
						opacity: { delay: 1.5, duration: 0.5 },
						y: { delay: 1.5, duration: 1.5, repeat: Infinity },
					}}
					style={{
						marginTop: 64,
						color: 'var(--text-muted)',
						fontSize: 24,
					}}
				>
					<FaChevronDown />
				</motion.div>
			</div>
		</section>
	)
}
