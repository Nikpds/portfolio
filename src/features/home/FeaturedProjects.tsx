import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionHeader from '../../components/SectionHeader'

const projectKeys = ['ecommerce', 'fitness', 'analytics', 'banking', 'travel', 'saas']
const filterKeys = ['all', 'web', 'mobile', 'design', 'api']

const techTags: Record<string, string[]> = {
	ecommerce: ['React', 'Node.js', 'Stripe', 'PostgreSQL'],
	fitness: ['React Native', 'Firebase', 'Redux'],
	analytics: ['React', 'D3.js', 'TypeScript', 'GraphQL'],
	banking: ['C#', '.NET', 'OAuth2', 'Redis'],
	travel: ['Figma', 'React', 'Tailwind', 'Framer Motion'],
	saas: ['Next.js', 'Prisma', 'AWS', 'TypeScript'],
}

const gradientColors: Record<string, string> = {
	ecommerce: 'linear-gradient(135deg, #6c63ff 0%, #00d4ff 100%)',
	fitness: 'linear-gradient(135deg, #22c55e 0%, #3b8cff 100%)',
	analytics: 'linear-gradient(135deg, #a399ff 0%, #6c63ff 100%)',
	banking: 'linear-gradient(135deg, #fc8c66 0%, #fc5245 100%)',
	travel: 'linear-gradient(135deg, #00d4ff 0%, #6c63ff 100%)',
	saas: 'linear-gradient(135deg, #ffd991 0%, #fc8c66 100%)',
}

export default function FeaturedProjects() {
	const { t } = useTranslation()
	const [activeFilter, setActiveFilter] = useState('all')

	const filtered = useMemo(() => {
		if (activeFilter === 'all') return projectKeys
		return projectKeys.filter(
			(key) => t(`projects.items.${key}.category`) === activeFilter,
		)
	}, [activeFilter, t])

	return (
		<section className="section" style={{ background: 'var(--bg-secondary)' }}>
			<div className="container">
				<SectionHeader
					title={t('projects.title')}
					subtitle={t('projects.subtitle')}
				/>

				{/* Filter Tabs */}
				<div
					style={{
						display: 'flex',
						justifyContent: 'center',
						gap: 8,
						marginBottom: 48,
						flexWrap: 'wrap',
					}}
				>
					{filterKeys.map((key) => (
						<button
							key={key}
							onClick={() => setActiveFilter(key)}
							style={{
								padding: '8px 20px',
								borderRadius: 'var(--radius-full)',
								border: 'none',
								background:
									activeFilter === key
										? 'var(--accent-primary)'
										: 'var(--bg-surface)',
								color:
									activeFilter === key
										? '#fff'
										: 'var(--text-secondary)',
								fontSize: '0.85rem',
								fontWeight: 500,
								cursor: 'pointer',
								transition: 'all 0.2s ease',
								position: 'relative',
							}}
						>
							{t(`projects.filters.${key}`)}
							{activeFilter === key && (
								<motion.div
									layoutId="filter-underline"
									style={{
										position: 'absolute',
										bottom: -2,
										left: '20%',
										right: '20%',
										height: 2,
										background: 'var(--accent-gradient)',
										borderRadius: 'var(--radius-full)',
									}}
								/>
							)}
						</button>
					))}
				</div>

				{/* Project Cards */}
				<motion.div
					layout
					style={{
						display: 'grid',
						gridTemplateColumns: 'repeat(3, 1fr)',
						gap: 24,
					}}
					className="projects-grid"
				>
					<AnimatePresence mode="popLayout">
						{filtered.map((key) => (
							<motion.div
								key={key}
								layout
								initial={{ opacity: 0, scale: 0.9 }}
								animate={{ opacity: 1, scale: 1 }}
								exit={{ opacity: 0, scale: 0.9 }}
								transition={{ duration: 0.3 }}
								whileHover={{ scale: 1.02, y: -4 }}
								style={{
									background: 'var(--bg-surface)',
									borderRadius: 'var(--radius-md)',
									border: '1px solid var(--border)',
									overflow: 'hidden',
									cursor: 'pointer',
									transition: 'box-shadow 0.3s ease',
								}}
							>
								{/* Gradient Image Placeholder */}
								<div
									style={{
										height: 180,
										background: gradientColors[key],
										position: 'relative',
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
									}}
								>
									<span
										style={{
											color: 'rgba(255,255,255,0.3)',
											fontSize: '2.5rem',
											fontWeight: 800,
											textTransform: 'uppercase',
											letterSpacing: '0.1em',
										}}
									>
										{key.substring(0, 2).toUpperCase()}
									</span>
								</div>

								<div style={{ padding: 24 }}>
									{/* Tech Tags */}
									<div
										style={{
											display: 'flex',
											flexWrap: 'wrap',
											gap: 6,
											marginBottom: 12,
										}}
									>
										{techTags[key].map((tag) => (
											<span
												key={tag}
												style={{
													padding: '3px 10px',
													borderRadius: 'var(--radius-full)',
													background: 'rgba(108, 99, 255, 0.1)',
													color: 'var(--accent-primary)',
													fontSize: '0.7rem',
													fontWeight: 500,
												}}
											>
												{tag}
											</span>
										))}
									</div>

									<h3
										style={{
											fontSize: '1.05rem',
											fontWeight: 600,
											color: 'var(--text-primary)',
											marginBottom: 8,
										}}
									>
										{t(`projects.items.${key}.title`)}
									</h3>
									<p
										style={{
											color: 'var(--text-secondary)',
											fontSize: '0.85rem',
											lineHeight: 1.6,
											marginBottom: 16,
										}}
									>
										{t(`projects.items.${key}.description`)}
									</p>

									<span
										style={{
											color: 'var(--accent-primary)',
											fontSize: '0.85rem',
											fontWeight: 500,
										}}
									>
										{t('projects.view_details')} →
									</span>
								</div>
							</motion.div>
						))}
					</AnimatePresence>
				</motion.div>

				{/* View All Link */}
				<div style={{ textAlign: 'center', marginTop: 48 }}>
					<Link
						to="/projects"
						style={{
							padding: '12px 32px',
							background: 'var(--accent-gradient)',
							borderRadius: 'var(--radius-full)',
							color: '#fff',
							textDecoration: 'none',
							fontWeight: 600,
							fontSize: '0.9rem',
							display: 'inline-block',
						}}
					>
						{t('projects.view_all')}
					</Link>
				</div>
			</div>

			<style>{`
				@media (max-width: 1024px) {
					.projects-grid { grid-template-columns: repeat(2, 1fr) !important; }
				}
				@media (max-width: 640px) {
					.projects-grid { grid-template-columns: 1fr !important; }
				}
			`}</style>
		</section>
	)
}
