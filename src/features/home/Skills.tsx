import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useInView } from 'framer-motion'
import {
	FaReact,
	FaNodeJs,
	FaPython,
	FaAws,
	FaDocker,
	FaGitAlt,
	FaFigma,
	FaDatabase,
	FaLaptopCode,
} from 'react-icons/fa'
import {
	SiTypescript,
	SiCss,
	SiNextdotjs,
	SiSharp,
	SiDotnet,
	SiPostgresql,
	SiMongodb,
} from 'react-icons/si'
import { VscAzure } from 'react-icons/vsc'
import type { IconType } from 'react-icons'
import SectionHeader from '../../components/SectionHeader'

interface Skill {
	name: string
	level: number
	icon: IconType
	color: string
}

interface SkillCategory {
	key: string
	skills: Skill[]
}

const skillData: SkillCategory[] = [
	{
		key: 'frontend',
		skills: [
			{ name: 'React', level: 95, icon: FaReact, color: '#61dafb' },
			{ name: 'TypeScript', level: 90, icon: SiTypescript, color: '#3178c6' },
			{ name: 'CSS/HTML', level: 92, icon: SiCss, color: '#1572b6' },
			{ name: 'Next.js', level: 85, icon: SiNextdotjs, color: '#ffffff' },
		],
	},
	{
		key: 'backend',
		skills: [
			{ name: 'C#', level: 90, icon: SiSharp, color: '#68217a' },
			{ name: '.NET', level: 88, icon: SiDotnet, color: '#512bd4' },
			{ name: 'Node.js', level: 85, icon: FaNodeJs, color: '#339933' },
			{ name: 'Python', level: 80, icon: FaPython, color: '#3776ab' },
		],
	},
	{
		key: 'database',
		skills: [
			{ name: 'SQL Server', level: 88, icon: FaDatabase, color: '#cc2927' },
			{ name: 'PostgreSQL', level: 85, icon: SiPostgresql, color: '#336791' },
			{ name: 'MongoDB', level: 78, icon: SiMongodb, color: '#47a248' },
		],
	},
	{
		key: 'cloud',
		skills: [
			{ name: 'AWS', level: 85, icon: FaAws, color: '#ff9900' },
			{ name: 'Azure', level: 80, icon: VscAzure, color: '#0078d4' },
			{ name: 'Docker', level: 82, icon: FaDocker, color: '#2496ed' },
		],
	},
	{
		key: 'tools',
		skills: [
			{ name: 'Git', level: 95, icon: FaGitAlt, color: '#f05032' },
			{ name: 'Figma', level: 75, icon: FaFigma, color: '#f24e1e' },
			{ name: 'VS Code', level: 90, icon: FaLaptopCode, color: '#007acc' },
		],
	},
]

function SkillBar({ skill, inView }: { skill: Skill; inView: boolean }) {
	return (
		<div style={{ marginBottom: 16 }}>
			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
					marginBottom: 6,
				}}
			>
				<div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
					<skill.icon style={{ color: skill.color, fontSize: 16 }} />
					<span
						style={{
							color: 'var(--text-primary)',
							fontSize: '0.85rem',
							fontWeight: 500,
						}}
					>
						{skill.name}
					</span>
				</div>
				<span
					style={{
						color: 'var(--text-secondary)',
						fontSize: '0.8rem',
						fontFamily: 'var(--font-mono)',
					}}
				>
					{skill.level}%
				</span>
			</div>
			<div
				style={{
					height: 6,
					background: 'var(--bg-primary)',
					borderRadius: 'var(--radius-full)',
					overflow: 'hidden',
				}}
			>
				<motion.div
					initial={{ width: 0 }}
					animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
					transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
					style={{
						height: '100%',
						background: 'var(--accent-gradient)',
						borderRadius: 'var(--radius-full)',
					}}
				/>
			</div>
		</div>
	)
}

function SkillCategoryCard({ category }: { category: SkillCategory }) {
	const { t } = useTranslation()
	const ref = useRef<HTMLDivElement>(null)
	const isInView = useInView(ref, { once: true, amount: 0.3 })

	return (
		<motion.div
			ref={ref}
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.3 }}
			transition={{ duration: 0.5 }}
			style={{
				background: 'var(--bg-surface)',
				borderRadius: 'var(--radius-md)',
				padding: 28,
				border: '1px solid var(--border)',
			}}
		>
			<h3
				style={{
					fontSize: '1.05rem',
					fontWeight: 600,
					color: 'var(--text-primary)',
					marginBottom: 20,
					paddingBottom: 12,
					borderBottom: '1px solid var(--border)',
				}}
			>
				{t(`skills.categories.${category.key}`)}
			</h3>
			{category.skills.map((skill) => (
				<SkillBar key={skill.name} skill={skill} inView={isInView} />
			))}
		</motion.div>
	)
}

export default function Skills() {
	const { t } = useTranslation()

	return (
		<section className="section">
			<div className="container">
				<SectionHeader
					title={t('skills.title')}
					subtitle={t('skills.subtitle')}
				/>

				<div
					style={{
						display: 'grid',
						gridTemplateColumns: 'repeat(3, 1fr)',
						gap: 24,
					}}
					className="skills-grid"
				>
					{skillData.slice(0, 3).map((cat) => (
						<SkillCategoryCard key={cat.key} category={cat} />
					))}
				</div>
				<div
					style={{
						display: 'grid',
						gridTemplateColumns: 'repeat(2, 1fr)',
						gap: 24,
						marginTop: 24,
						maxWidth: 800,
						marginLeft: 'auto',
						marginRight: 'auto',
					}}
					className="skills-grid-bottom"
				>
					{skillData.slice(3).map((cat) => (
						<SkillCategoryCard key={cat.key} category={cat} />
					))}
				</div>
			</div>

			<style>{`
				@media (max-width: 1024px) {
					.skills-grid { grid-template-columns: repeat(2, 1fr) !important; }
					.skills-grid-bottom { grid-template-columns: 1fr !important; max-width: 100% !important; }
				}
				@media (max-width: 640px) {
					.skills-grid { grid-template-columns: 1fr !important; }
				}
			`}</style>
		</section>
	)
}
