import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
	FaReact,
	FaNodeJs,
	FaPython,
	FaAws,
	FaDocker,
} from 'react-icons/fa'
import { SiTypescript } from 'react-icons/si'
import SectionHeader from '../../components/SectionHeader'
import { useCountUp } from '../../hooks/useCountUp'

const techStack = [
	{ icon: FaReact, label: 'React', color: '#61dafb' },
	{ icon: SiTypescript, label: 'TypeScript', color: '#3178c6' },
	{ icon: FaNodeJs, label: 'Node.js', color: '#339933' },
	{ icon: FaPython, label: 'Python', color: '#3776ab' },
	{ icon: FaAws, label: 'AWS', color: '#ff9900' },
	{ icon: FaDocker, label: 'Docker', color: '#2496ed' },
]

const stats = [
	{ value: 8, suffix: '+', key: 'about_brief.stats.experience' },
	{ value: 50, suffix: '+', key: 'about_brief.stats.projects' },
	{ value: 30, suffix: '+', key: 'about_brief.stats.clients' },
	{ value: 25, suffix: '+', key: 'about_brief.stats.technologies' },
]

function StatCard({
	value,
	suffix,
	label,
}: {
	value: number
	suffix: string
	label: string
}) {
	const ref = useRef<HTMLDivElement>(null)
	const isInView = useInView(ref, { once: true, amount: 0.5 })
	const count = useCountUp(value, isInView)

	return (
		<motion.div
			ref={ref}
			whileHover={{ y: -4 }}
			style={{
				background: 'var(--bg-surface)',
				borderRadius: 'var(--radius-md)',
				padding: '28px 20px',
				textAlign: 'center',
				border: '1px solid var(--border)',
				transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
				flex: '1 1 140px',
				minWidth: 140,
			}}
		>
			<div
				style={{
					fontSize: 'clamp(1.8rem, 3vw, 2.2rem)',
					fontWeight: 800,
					background: 'var(--accent-gradient)',
					WebkitBackgroundClip: 'text',
					WebkitTextFillColor: 'transparent',
					backgroundClip: 'text',
					marginBottom: 4,
				}}
			>
				{count}
				{suffix}
			</div>
			<div
				style={{
					color: 'var(--text-secondary)',
					fontSize: '0.8rem',
					fontWeight: 500,
				}}
			>
				{label}
			</div>
		</motion.div>
	)
}

export default function AboutBrief() {
	const { t } = useTranslation()

	return (
		<section className="section" style={{ background: 'var(--bg-secondary)' }}>
			<div className="container">
				<SectionHeader
					title={t('about_brief.title')}
					subtitle={t('about_brief.subtitle')}
				/>

				<div
					style={{
						display: 'grid',
						gridTemplateColumns: '1fr 1fr',
						gap: 48,
						alignItems: 'center',
					}}
					className="about-brief-grid"
				>
					{/* Code Editor Mockup */}
					<motion.div
						initial={{ opacity: 0, x: -30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.6 }}
						style={{
							background: 'var(--bg-primary)',
							borderRadius: 'var(--radius-md)',
							border: '1px solid var(--border)',
							overflow: 'hidden',
						}}
					>
						{/* Title bar */}
						<div
							style={{
								display: 'flex',
								alignItems: 'center',
								gap: 8,
								padding: '12px 16px',
								background: 'var(--bg-surface)',
								borderBottom: '1px solid var(--border)',
							}}
						>
							<div
								style={{
									width: 12,
									height: 12,
									borderRadius: '50%',
									background: '#ef4444',
								}}
							/>
							<div
								style={{
									width: 12,
									height: 12,
									borderRadius: '50%',
									background: '#f59e0b',
								}}
							/>
							<div
								style={{
									width: 12,
									height: 12,
									borderRadius: '50%',
									background: '#22c55e',
								}}
							/>
							<span
								style={{
									marginLeft: 12,
									fontSize: '0.75rem',
									color: 'var(--text-muted)',
									fontFamily: 'var(--font-mono)',
								}}
							>
								about.tsx
							</span>
						</div>
						{/* Code lines */}
						<div
							style={{
								padding: '20px',
								fontFamily: 'var(--font-mono)',
								fontSize: '0.8rem',
								lineHeight: 2,
							}}
						>
							{[
								{ indent: 0, text: 'const developer = {', color: 'var(--accent-primary)' },
								{ indent: 1, text: 'name: "DevCraft Studio",', color: 'var(--accent-secondary)' },
								{ indent: 1, text: 'role: "Full-Stack Developer",', color: 'var(--accent-secondary)' },
								{ indent: 1, text: 'experience: "8+ years",', color: 'var(--accent-secondary)' },
								{ indent: 1, text: 'passion: "Building things",', color: 'var(--accent-secondary)' },
								{ indent: 1, text: 'available: true,', color: 'var(--success)' },
								{ indent: 0, text: '};', color: 'var(--accent-primary)' },
							].map((line, i) => (
								<div key={i} style={{ paddingLeft: line.indent * 24 }}>
									<span style={{ color: 'var(--text-muted)', marginRight: 16 }}>
										{i + 1}
									</span>
									<span style={{ color: line.color }}>{line.text}</span>
								</div>
							))}
						</div>
					</motion.div>

					{/* Text Content */}
					<motion.div
						initial={{ opacity: 0, x: 30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true, amount: 0.3 }}
						transition={{ duration: 0.6, delay: 0.2 }}
					>
						<p
							style={{
								color: 'var(--text-secondary)',
								fontSize: '1rem',
								lineHeight: 1.8,
								marginBottom: 32,
							}}
						>
							{t('about_brief.description')}
						</p>

						{/* Tech Stack Icons */}
						<div
							style={{
								display: 'flex',
								flexWrap: 'wrap',
								gap: 16,
								marginBottom: 32,
							}}
						>
							{techStack.map((tech) => (
								<motion.div
									key={tech.label}
									whileHover={{ y: -4, scale: 1.1 }}
									title={tech.label}
									style={{
										width: 48,
										height: 48,
										borderRadius: 'var(--radius-sm)',
										background: 'var(--bg-surface)',
										border: '1px solid var(--border)',
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
										color: tech.color,
										fontSize: 22,
										cursor: 'default',
										transition: 'border-color 0.2s ease',
									}}
								>
									<tech.icon />
								</motion.div>
							))}
						</div>

						{/* Stats */}
						<div
							style={{
								display: 'flex',
								flexWrap: 'wrap',
								gap: 12,
								marginBottom: 24,
							}}
						>
							{stats.map((stat) => (
								<StatCard
									key={stat.key}
									value={stat.value}
									suffix={stat.suffix}
									label={t(stat.key)}
								/>
							))}
						</div>

						<Link
							to="/about"
							style={{
								display: 'inline-block',
								padding: '12px 28px',
								border: '2px solid var(--accent-primary)',
								borderRadius: 'var(--radius-full)',
								color: 'var(--accent-primary)',
								textDecoration: 'none',
								fontWeight: 600,
								fontSize: '0.9rem',
								transition: 'all 0.3s ease',
							}}
						>
							{t('about_brief.learn_more')}
						</Link>
					</motion.div>
				</div>
			</div>

			<style>{`
				@media (max-width: 768px) {
					.about-brief-grid {
						grid-template-columns: 1fr !important;
					}
				}
			`}</style>
		</section>
	)
}
