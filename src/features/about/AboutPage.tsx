import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { FaUserAlt, FaGem, FaBook, FaDownload } from 'react-icons/fa'
import AnimatedSection from '../../components/AnimatedSection'

const philosophyIcons = [FaUserAlt, FaGem, FaBook]

interface TimelineItem {
	year: string
	title: string
	description: string
}

export default function AboutPage() {
	const { t } = useTranslation()
	const bio = t('about_page.bio', { returnObjects: true }) as string[]
	const philosophy = t('about_page.philosophy.items', { returnObjects: true }) as {
		title: string
		description: string
	}[]
	const timeline = t('about_page.timeline.items', { returnObjects: true }) as TimelineItem[]

	return (
		<>
			{/* Hero */}
			<section
				style={{
					padding: '80px 0 60px',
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
						{t('about_page.title')}
					</motion.h1>
					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						style={{
							color: 'var(--text-secondary)',
							fontSize: 'clamp(1rem, 2vw, 1.15rem)',
						}}
					>
						{t('about_page.subtitle')}
					</motion.p>
				</div>
			</section>

			{/* Bio */}
			<AnimatedSection>
				<section className="section">
					<div
						className="container"
						style={{ maxWidth: 760, margin: '0 auto' }}
					>
						{bio.map((paragraph, i) => (
							<motion.p
								key={i}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.5, delay: i * 0.15 }}
								style={{
									color: 'var(--text-secondary)',
									fontSize: '1.05rem',
									lineHeight: 1.8,
									marginBottom: 20,
								}}
							>
								{paragraph}
							</motion.p>
						))}
					</div>
				</section>
			</AnimatedSection>

			{/* Philosophy */}
			<AnimatedSection>
				<section
					className="section"
					style={{ background: 'var(--bg-secondary)' }}
				>
					<div className="container">
						<motion.h2
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5 }}
							style={{
								textAlign: 'center',
								fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
								fontWeight: 700,
								background: 'var(--accent-gradient)',
								WebkitBackgroundClip: 'text',
								WebkitTextFillColor: 'transparent',
								backgroundClip: 'text',
								marginBottom: 48,
							}}
						>
							{t('about_page.philosophy.title')}
						</motion.h2>

						<div
							style={{
								display: 'grid',
								gridTemplateColumns: 'repeat(3, 1fr)',
								gap: 24,
							}}
							className="philosophy-grid"
						>
							{philosophy.map((item, i) => {
								const Icon = philosophyIcons[i]
								return (
									<motion.div
										key={i}
										initial={{ opacity: 0, y: 30 }}
										whileInView={{ opacity: 1, y: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.5, delay: i * 0.15 }}
										style={{
											background: 'var(--bg-surface)',
											borderRadius: 'var(--radius-md)',
											padding: 32,
											border: '1px solid var(--border)',
											textAlign: 'center',
										}}
									>
										<div
											style={{
												width: 56,
												height: 56,
												borderRadius: '50%',
												background:
													'rgba(108, 99, 255, 0.1)',
												display: 'flex',
												alignItems: 'center',
												justifyContent: 'center',
												margin: '0 auto 20px',
												color: 'var(--accent-primary)',
												fontSize: 22,
											}}
										>
											<Icon />
										</div>
										<h3
											style={{
												fontSize: '1.1rem',
												fontWeight: 600,
												color: 'var(--text-primary)',
												marginBottom: 10,
											}}
										>
											{item.title}
										</h3>
										<p
											style={{
												color: 'var(--text-secondary)',
												fontSize: '0.9rem',
												lineHeight: 1.7,
											}}
										>
											{item.description}
										</p>
									</motion.div>
								)
							})}
						</div>
					</div>
				</section>
			</AnimatedSection>

			{/* Timeline */}
			<AnimatedSection>
				<section className="section">
					<div className="container">
						<motion.h2
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5 }}
							style={{
								textAlign: 'center',
								fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
								fontWeight: 700,
								background: 'var(--accent-gradient)',
								WebkitBackgroundClip: 'text',
								WebkitTextFillColor: 'transparent',
								backgroundClip: 'text',
								marginBottom: 64,
							}}
						>
							{t('about_page.timeline.title')}
						</motion.h2>

						<div
							style={{
								position: 'relative',
								maxWidth: 800,
								margin: '0 auto',
							}}
						>
							{/* Center line */}
							<div
								className="timeline-line"
								style={{
									position: 'absolute',
									left: '50%',
									top: 0,
									bottom: 0,
									width: 2,
									background: 'var(--border)',
									transform: 'translateX(-50%)',
								}}
							/>

							{timeline.map((item, i) => {
								const isLeft = i % 2 === 0
								return (
									<motion.div
										key={i}
										initial={{
											opacity: 0,
											x: isLeft ? -50 : 50,
										}}
										whileInView={{ opacity: 1, x: 0 }}
										viewport={{ once: true, amount: 0.5 }}
										transition={{
											duration: 0.5,
											delay: i * 0.1,
										}}
										className="timeline-item"
										style={{
											display: 'flex',
											justifyContent: isLeft
												? 'flex-start'
												: 'flex-end',
											paddingBottom: 48,
											position: 'relative',
										}}
									>
										{/* Dot on line */}
										<div
											className="timeline-dot"
											style={{
												position: 'absolute',
												left: '50%',
												top: 8,
												width: 14,
												height: 14,
												borderRadius: '50%',
												background:
													'var(--accent-primary)',
												border: '3px solid var(--bg-primary)',
												transform: 'translateX(-50%)',
												zIndex: 2,
											}}
										/>

										{/* Card */}
										<div
											className="timeline-card"
											style={{
												width: 'calc(50% - 40px)',
												background: 'var(--bg-surface)',
												borderRadius:
													'var(--radius-md)',
												padding: 24,
												border: '1px solid var(--border)',
											}}
										>
											<span
												style={{
													display: 'inline-block',
													padding: '4px 12px',
													borderRadius:
														'var(--radius-full)',
													background:
														'rgba(108, 99, 255, 0.15)',
													color: 'var(--accent-primary)',
													fontSize: '0.8rem',
													fontWeight: 700,
													fontFamily:
														'var(--font-mono)',
													marginBottom: 10,
												}}
											>
												{item.year}
											</span>
											<h3
												style={{
													fontSize: '1rem',
													fontWeight: 600,
													color: 'var(--text-primary)',
													marginBottom: 6,
												}}
											>
												{item.title}
											</h3>
											<p
												style={{
													color: 'var(--text-secondary)',
													fontSize: '0.85rem',
													lineHeight: 1.6,
												}}
											>
												{item.description}
											</p>
										</div>
									</motion.div>
								)
							})}
						</div>

						{/* Download CV */}
						<div style={{ textAlign: 'center', marginTop: 32 }}>
							<motion.a
								href="#"
								whileHover={{ scale: 1.05 }}
								whileTap={{ scale: 0.95 }}
								style={{
									display: 'inline-flex',
									alignItems: 'center',
									gap: 8,
									padding: '14px 32px',
									background: 'var(--accent-gradient)',
									borderRadius: 'var(--radius-full)',
									color: '#fff',
									textDecoration: 'none',
									fontWeight: 600,
									fontSize: '0.95rem',
								}}
							>
								<FaDownload />
								{t('about_page.download_cv')}
							</motion.a>
						</div>
					</div>
				</section>
			</AnimatedSection>

			<style>{`
				@media (max-width: 1024px) {
					.philosophy-grid { grid-template-columns: 1fr !important; max-width: 500px; margin: 0 auto; }
				}
				@media (max-width: 640px) {
					.timeline-line { left: 20px !important; }
					.timeline-dot { left: 20px !important; }
					.timeline-item { justify-content: flex-end !important; padding-left: 48px !important; }
					.timeline-card { width: 100% !important; }
				}
			`}</style>
		</>
	)
}
