import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import {
	FaCode,
	FaMobileAlt,
	FaPalette,
	FaCloud,
	FaServer,
	FaBrain,
} from 'react-icons/fa'
import SectionHeader from '../../components/SectionHeader'

const serviceIcons: Record<string, { icon: typeof FaCode; color: string }> = {
	web: { icon: FaCode, color: '#6c63ff' },
	mobile: { icon: FaMobileAlt, color: '#00d4ff' },
	design: { icon: FaPalette, color: '#fc8c66' },
	cloud: { icon: FaCloud, color: '#22c55e' },
	api: { icon: FaServer, color: '#3b8cff' },
	ai: { icon: FaBrain, color: '#a399ff' },
}

const serviceKeys = ['web', 'mobile', 'design', 'cloud', 'api', 'ai']

const containerVariants = {
	hidden: {},
	visible: {
		transition: {
			staggerChildren: 0.1,
		},
	},
}

const cardVariants = {
	hidden: { opacity: 0, y: 30 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.5, ease: 'easeOut' as const },
	},
}

export default function Services() {
	const { t } = useTranslation()

	return (
		<section className="section">
			<div className="container">
				<SectionHeader
					title={t('services.title')}
					subtitle={t('services.subtitle')}
				/>

				<motion.div
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.2 }}
					style={{
						display: 'grid',
						gridTemplateColumns: 'repeat(3, 1fr)',
						gap: 24,
					}}
					className="services-grid"
				>
					{serviceKeys.map((key) => {
						const { icon: Icon, color } = serviceIcons[key]
						return (
							<motion.div
								key={key}
								variants={cardVariants}
								whileHover={{
									y: -8,
									boxShadow: `0 8px 30px ${color}20`,
									borderColor: `${color}40`,
								}}
								style={{
									background: 'var(--bg-surface)',
									borderRadius: 'var(--radius-md)',
									padding: 32,
									border: '1px solid var(--border)',
									transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
									cursor: 'default',
								}}
							>
								<div
									style={{
										width: 56,
										height: 56,
										borderRadius: 'var(--radius-md)',
										background: `${color}15`,
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
										marginBottom: 20,
										fontSize: 26,
										color,
									}}
								>
									<Icon />
								</div>
								<h3
									style={{
										fontSize: '1.15rem',
										fontWeight: 600,
										color: 'var(--text-primary)',
										marginBottom: 10,
									}}
								>
									{t(`services.items.${key}.title`)}
								</h3>
								<p
									style={{
										color: 'var(--text-secondary)',
										fontSize: '0.9rem',
										lineHeight: 1.7,
									}}
								>
									{t(`services.items.${key}.description`)}
								</p>
							</motion.div>
						)
					})}
				</motion.div>
			</div>

			<style>{`
				@media (max-width: 1024px) {
					.services-grid { grid-template-columns: repeat(2, 1fr) !important; }
				}
				@media (max-width: 640px) {
					.services-grid { grid-template-columns: 1fr !important; }
				}
			`}</style>
		</section>
	)
}
