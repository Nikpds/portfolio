import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { FaClock, FaSearch } from 'react-icons/fa'
import AnimatedSection from '../../components/AnimatedSection'

interface BlogItem {
	title: string
	excerpt: string
	category: string
	date: string
	readTime: string
}

export default function BlogPage() {
	const { t } = useTranslation()
	const items = t('blog_preview.items', { returnObjects: true }) as BlogItem[]

	return (
		<>
			{/* Hero */}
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
							marginBottom: 12,
						}}
					>
						{t('blog_preview.title')}
					</motion.h1>
					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						style={{
							color: 'var(--text-secondary)',
							fontSize: 'clamp(1rem, 2vw, 1.15rem)',
							marginBottom: 32,
						}}
					>
						{t('blog_preview.subtitle')}
					</motion.p>

					{/* Decorative Search Bar */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.4 }}
						style={{
							maxWidth: 480,
							margin: '0 auto',
							position: 'relative',
						}}
					>
						<FaSearch
							style={{
								position: 'absolute',
								left: 16,
								top: '50%',
								transform: 'translateY(-50%)',
								color: 'var(--text-muted)',
								fontSize: 16,
							}}
						/>
						<input
							type="text"
							placeholder="Search articles..."
							readOnly
							style={{
								width: '100%',
								padding: '14px 16px 14px 44px',
								background: 'var(--bg-surface)',
								border: '1px solid var(--border)',
								borderRadius: 'var(--radius-full)',
								color: 'var(--text-primary)',
								fontSize: '0.95rem',
								fontFamily: 'var(--font-sans)',
								outline: 'none',
							}}
						/>
					</motion.div>
				</div>
			</section>

			{/* Blog Cards */}
			<AnimatedSection>
				<section className="section" style={{ paddingTop: 40 }}>
					<div className="container">
						<div
							style={{
								display: 'grid',
								gridTemplateColumns: 'repeat(3, 1fr)',
								gap: 24,
								marginBottom: 64,
							}}
							className="blog-page-grid"
						>
							{items.map((item, i) => (
								<motion.article
									key={i}
									initial={{ opacity: 0, y: 30 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true }}
									transition={{ duration: 0.5, delay: i * 0.1 }}
									whileHover={{ y: -6, boxShadow: 'var(--shadow-glow)' }}
									style={{
										background: 'var(--bg-surface)',
										borderRadius: 'var(--radius-md)',
										padding: 28,
										border: '1px solid var(--border)',
										cursor: 'pointer',
										transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
									}}
								>
									<span
										style={{
											display: 'inline-block',
											padding: '4px 12px',
											borderRadius: 'var(--radius-full)',
											background: 'rgba(108, 99, 255, 0.1)',
											color: 'var(--accent-primary)',
											fontSize: '0.75rem',
											fontWeight: 500,
											marginBottom: 16,
										}}
									>
										{item.category}
									</span>
									<h3
										style={{
											fontSize: '1.1rem',
											fontWeight: 600,
											color: 'var(--text-primary)',
											marginBottom: 12,
											lineHeight: 1.4,
										}}
									>
										{item.title}
									</h3>
									<p
										style={{
											color: 'var(--text-secondary)',
											fontSize: '0.9rem',
											lineHeight: 1.7,
											marginBottom: 20,
										}}
									>
										{item.excerpt}
									</p>
									<div
										style={{
											display: 'flex',
											alignItems: 'center',
											justifyContent: 'space-between',
											color: 'var(--text-muted)',
											fontSize: '0.8rem',
										}}
									>
										<span>{item.date}</span>
										<span
											style={{
												display: 'flex',
												alignItems: 'center',
												gap: 4,
											}}
										>
											<FaClock style={{ fontSize: 12 }} />
											{item.readTime}
										</span>
									</div>
								</motion.article>
							))}
						</div>

						{/* Coming Soon Message */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							style={{
								textAlign: 'center',
								padding: '48px 24px',
								background: 'var(--bg-surface)',
								borderRadius: 'var(--radius-md)',
								border: '1px solid var(--border)',
							}}
						>
							<p
								style={{
									fontSize: '1.2rem',
									background: 'var(--accent-gradient)',
									WebkitBackgroundClip: 'text',
									WebkitTextFillColor: 'transparent',
									backgroundClip: 'text',
									fontWeight: 600,
									marginBottom: 8,
								}}
							>
								More articles coming soon
							</p>
							<p
								style={{
									color: 'var(--text-secondary)',
									fontSize: '0.9rem',
								}}
							>
								Stay tuned for in-depth technical articles, tutorials, and industry insights.
							</p>
						</motion.div>
					</div>
				</section>
			</AnimatedSection>

			<style>{`
				@media (max-width: 1024px) {
					.blog-page-grid { grid-template-columns: repeat(2, 1fr) !important; }
				}
				@media (max-width: 640px) {
					.blog-page-grid { grid-template-columns: 1fr !important; }
				}
			`}</style>
		</>
	)
}
