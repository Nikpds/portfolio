import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaClock } from 'react-icons/fa'
import SectionHeader from '../../components/SectionHeader'

interface BlogItem {
	title: string
	excerpt: string
	category: string
	date: string
	readTime: string
}

export default function BlogPreview() {
	const { t } = useTranslation()
	const items = t('blog_preview.items', { returnObjects: true }) as BlogItem[]

	return (
		<section className="section">
			<div className="container">
				<SectionHeader
					title={t('blog_preview.title')}
					subtitle={t('blog_preview.subtitle')}
				/>

				<div
					style={{
						display: 'grid',
						gridTemplateColumns: 'repeat(3, 1fr)',
						gap: 24,
					}}
					className="blog-grid"
				>
					{items.map((item, i) => (
						<motion.article
							key={i}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.3 }}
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
							{/* Category Badge */}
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
									fontSize: '1.05rem',
									fontWeight: 600,
									color: 'var(--text-primary)',
									marginBottom: 10,
									lineHeight: 1.4,
								}}
							>
								{item.title}
							</h3>

							<p
								style={{
									color: 'var(--text-secondary)',
									fontSize: '0.85rem',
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

				{/* View All */}
				<div style={{ textAlign: 'center', marginTop: 48 }}>
					<Link
						to="/blog"
						style={{
							color: 'var(--accent-primary)',
							textDecoration: 'none',
							fontWeight: 600,
							fontSize: '0.95rem',
							transition: 'color 0.2s ease',
						}}
					>
						{t('blog_preview.view_all')} →
					</Link>
				</div>
			</div>

			<style>{`
				@media (max-width: 1024px) {
					.blog-grid { grid-template-columns: repeat(2, 1fr) !important; }
				}
				@media (max-width: 640px) {
					.blog-grid { grid-template-columns: 1fr !important; }
				}
			`}</style>
		</section>
	)
}
