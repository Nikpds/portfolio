import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { FaExternalLinkAlt, FaGithub, FaTimes } from 'react-icons/fa'
import SectionHeader from '../../components/SectionHeader'

interface ProjectData {
	key: string
	titleKey: string
	descKey: string
	catKey: string
	tags: string[]
	gradient: string
}

const allProjects: ProjectData[] = [
	{ key: 'ecommerce', titleKey: 'projects.items.ecommerce.title', descKey: 'projects.items.ecommerce.description', catKey: 'projects.items.ecommerce.category', tags: ['React', 'Node.js', 'Stripe', 'PostgreSQL'], gradient: 'linear-gradient(135deg, #6c63ff 0%, #00d4ff 100%)' },
	{ key: 'fitness', titleKey: 'projects.items.fitness.title', descKey: 'projects.items.fitness.description', catKey: 'projects.items.fitness.category', tags: ['React Native', 'Firebase', 'Redux'], gradient: 'linear-gradient(135deg, #22c55e 0%, #3b8cff 100%)' },
	{ key: 'analytics', titleKey: 'projects.items.analytics.title', descKey: 'projects.items.analytics.description', catKey: 'projects.items.analytics.category', tags: ['React', 'D3.js', 'TypeScript', 'GraphQL'], gradient: 'linear-gradient(135deg, #a399ff 0%, #6c63ff 100%)' },
	{ key: 'banking', titleKey: 'projects.items.banking.title', descKey: 'projects.items.banking.description', catKey: 'projects.items.banking.category', tags: ['C#', '.NET', 'OAuth2', 'Redis'], gradient: 'linear-gradient(135deg, #fc8c66 0%, #fc5245 100%)' },
	{ key: 'travel', titleKey: 'projects.items.travel.title', descKey: 'projects.items.travel.description', catKey: 'projects.items.travel.category', tags: ['Figma', 'React', 'Tailwind', 'Framer Motion'], gradient: 'linear-gradient(135deg, #00d4ff 0%, #6c63ff 100%)' },
	{ key: 'saas', titleKey: 'projects.items.saas.title', descKey: 'projects.items.saas.description', catKey: 'projects.items.saas.category', tags: ['Next.js', 'Prisma', 'AWS', 'TypeScript'], gradient: 'linear-gradient(135deg, #ffd991 0%, #fc8c66 100%)' },
	{ key: 'chatbot', titleKey: '_extra.chatbot.title', descKey: '_extra.chatbot.desc', catKey: '_extra.chatbot.cat', tags: ['Python', 'FastAPI', 'OpenAI', 'WebSocket'], gradient: 'linear-gradient(135deg, #a399ff 0%, #00d4ff 100%)' },
	{ key: 'cms', titleKey: '_extra.cms.title', descKey: '_extra.cms.desc', catKey: '_extra.cms.cat', tags: ['React', 'GraphQL', 'Strapi', 'Docker'], gradient: 'linear-gradient(135deg, #3b8cff 0%, #22c55e 100%)' },
	{ key: 'designsys', titleKey: '_extra.designsys.title', descKey: '_extra.designsys.desc', catKey: '_extra.designsys.cat', tags: ['Figma', 'Storybook', 'React', 'CSS'], gradient: 'linear-gradient(135deg, #fc5245 0%, #a399ff 100%)' },
]

const extraText: Record<string, Record<string, string>> = {
	chatbot: { title: 'AI Chatbot Platform', desc: 'Intelligent conversational AI platform with multi-model support, context awareness, and enterprise-grade deployment.', cat: 'api' },
	cms: { title: 'Headless CMS', desc: 'Content management system with a beautiful editing experience, real-time preview, and multi-channel publishing.', cat: 'web' },
	designsys: { title: 'Design System Library', desc: 'Comprehensive component library with accessibility-first patterns, theming support, and Figma integration.', cat: 'design' },
}

const filterKeys = ['all', 'web', 'mobile', 'design', 'api']

export default function ProjectsPage() {
	const { t } = useTranslation()
	const [activeFilter, setActiveFilter] = useState('all')
	const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null)

	const getTitle = (p: ProjectData) => {
		if (p.key in extraText) return extraText[p.key].title
		return t(p.titleKey)
	}

	const getDesc = (p: ProjectData) => {
		if (p.key in extraText) return extraText[p.key].desc
		return t(p.descKey)
	}

	const getCat = (p: ProjectData) => {
		if (p.key in extraText) return extraText[p.key].cat
		return t(p.catKey)
	}

	const filtered = useMemo(() => {
		if (activeFilter === 'all') return allProjects
		return allProjects.filter((p) => getCat(p) === activeFilter)
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [activeFilter, t])

	return (
		<>
			{/* Hero Header */}
			<section
				style={{
					padding: '80px 0 40px',
					textAlign: 'center',
					background:
						'radial-gradient(ellipse at 50% 0%, rgba(108,99,255,0.08) 0%, transparent 60%), var(--bg-primary)',
				}}
			>
				<div className="container">
					<motion.h1
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						style={{
							fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
							fontWeight: 800,
							background: 'var(--accent-gradient)',
							WebkitBackgroundClip: 'text',
							WebkitTextFillColor: 'transparent',
							backgroundClip: 'text',
						}}
					>
						{t('projects.title')}
					</motion.h1>
				</div>
			</section>

			<section className="section" style={{ paddingTop: 40 }}>
				<div className="container">
					{/* Filters */}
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
									background: activeFilter === key ? 'var(--accent-primary)' : 'var(--bg-surface)',
									color: activeFilter === key ? '#fff' : 'var(--text-secondary)',
									fontSize: '0.85rem',
									fontWeight: 500,
									cursor: 'pointer',
									transition: 'all 0.2s ease',
								}}
							>
								{t(`projects.filters.${key}`)}
							</button>
						))}
					</div>

					{/* Masonry-style Grid */}
					<motion.div
						layout
						style={{
							display: 'grid',
							gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
							gap: 24,
						}}
					>
						<AnimatePresence mode="popLayout">
							{filtered.map((project, i) => (
								<motion.div
									key={project.key}
									layout
									initial={{ opacity: 0, scale: 0.9 }}
									animate={{ opacity: 1, scale: 1 }}
									exit={{ opacity: 0, scale: 0.9 }}
									transition={{ duration: 0.3, delay: i * 0.05 }}
									whileHover={{ scale: 1.02, y: -4 }}
									onClick={() => setSelectedProject(project)}
									style={{
										background: 'var(--bg-surface)',
										borderRadius: 'var(--radius-md)',
										border: '1px solid var(--border)',
										overflow: 'hidden',
										cursor: 'pointer',
										transition: 'box-shadow 0.3s ease',
										minHeight: i % 3 === 0 ? 380 : 340,
									}}
								>
									<div
										style={{
											height: i % 3 === 0 ? 200 : 160,
											background: project.gradient,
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
											}}
										>
											{project.key.substring(0, 2).toUpperCase()}
										</span>
									</div>
									<div style={{ padding: 24 }}>
										<div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
											{project.tags.map((tag) => (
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
										<h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>
											{getTitle(project)}
										</h3>
										<p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>
											{getDesc(project)}
										</p>
									</div>
								</motion.div>
							))}
						</AnimatePresence>
					</motion.div>
				</div>
			</section>

			{/* Detail Modal */}
			<AnimatePresence>
				{selectedProject && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={() => setSelectedProject(null)}
						style={{
							position: 'fixed',
							inset: 0,
							background: 'rgba(0,0,0,0.7)',
							zIndex: 200,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							padding: 24,
						}}
					>
						<motion.div
							initial={{ opacity: 0, scale: 0.9, y: 30 }}
							animate={{ opacity: 1, scale: 1, y: 0 }}
							exit={{ opacity: 0, scale: 0.9, y: 30 }}
							transition={{ duration: 0.3 }}
							onClick={(e) => e.stopPropagation()}
							style={{
								background: 'var(--bg-surface)',
								borderRadius: 'var(--radius-lg)',
								maxWidth: 600,
								width: '100%',
								maxHeight: '80vh',
								overflow: 'auto',
								border: '1px solid var(--border)',
							}}
						>
							{/* Modal header gradient */}
							<div
								style={{
									height: 180,
									background: selectedProject.gradient,
									position: 'relative',
									borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
								}}
							>
								<span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '3rem', fontWeight: 800 }}>
									{selectedProject.key.substring(0, 2).toUpperCase()}
								</span>
								<button
									onClick={() => setSelectedProject(null)}
									style={{
										position: 'absolute',
										top: 16,
										right: 16,
										background: 'rgba(0,0,0,0.4)',
										border: 'none',
										borderRadius: '50%',
										width: 36,
										height: 36,
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
										color: '#fff',
										cursor: 'pointer',
										fontSize: 16,
									}}
								>
									<FaTimes />
								</button>
							</div>
							<div style={{ padding: 32 }}>
								<h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>
									{getTitle(selectedProject)}
								</h2>
								<p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: 24 }}>
									{getDesc(selectedProject)}
								</p>

								<SectionHeader title="Tech Stack" subtitle="" />

								<div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
									{selectedProject.tags.map((tag) => (
										<span
											key={tag}
											style={{
												padding: '6px 16px',
												borderRadius: 'var(--radius-full)',
												background: 'rgba(108, 99, 255, 0.1)',
												color: 'var(--accent-primary)',
												fontSize: '0.85rem',
												fontWeight: 500,
											}}
										>
											{tag}
										</span>
									))}
								</div>

								<div style={{ display: 'flex', gap: 12 }}>
									<a
										href="#"
										style={{
											display: 'inline-flex',
											alignItems: 'center',
											gap: 8,
											padding: '10px 24px',
											background: 'var(--accent-gradient)',
											borderRadius: 'var(--radius-full)',
											color: '#fff',
											textDecoration: 'none',
											fontWeight: 600,
											fontSize: '0.85rem',
										}}
									>
										<FaExternalLinkAlt /> Live Site
									</a>
									<a
										href="#"
										style={{
											display: 'inline-flex',
											alignItems: 'center',
											gap: 8,
											padding: '10px 24px',
											border: '2px solid var(--accent-primary)',
											borderRadius: 'var(--radius-full)',
											color: 'var(--accent-primary)',
											textDecoration: 'none',
											fontWeight: 600,
											fontSize: '0.85rem',
											background: 'transparent',
										}}
									>
										<FaGithub /> GitHub
									</a>
								</div>
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	)
}
