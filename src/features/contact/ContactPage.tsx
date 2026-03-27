import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import {
	FaEnvelope,
	FaPhone,
	FaMapMarkerAlt,
	FaGithub,
	FaLinkedin,
	FaDribbble,
} from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import AnimatedSection from '../../components/AnimatedSection'

interface FormData {
	name: string
	email: string
	subject: string
	message: string
}

interface FormErrors {
	name?: string
	email?: string
	subject?: string
	message?: string
}

const socialIcons = [
	{ icon: FaGithub, href: '#', label: 'GitHub' },
	{ icon: FaLinkedin, href: '#', label: 'LinkedIn' },
	{ icon: FaXTwitter, href: '#', label: 'X' },
	{ icon: FaDribbble, href: '#', label: 'Dribbble' },
]

function FloatingInput({
	label,
	name,
	type = 'text',
	value,
	onChange,
	error,
	multiline = false,
}: {
	label: string
	name: string
	type?: string
	value: string
	onChange: (v: string) => void
	error?: string
	multiline?: boolean
}) {
	const [focused, setFocused] = useState(false)
	const isActive = focused || value.length > 0

	const sharedStyle: React.CSSProperties = {
		width: '100%',
		padding: '20px 16px 8px',
		background: 'var(--bg-primary)',
		border: `1px solid ${error ? 'var(--error)' : focused ? 'var(--accent-primary)' : 'var(--border)'}`,
		borderRadius: 'var(--radius-sm)',
		color: 'var(--text-primary)',
		fontSize: '0.95rem',
		fontFamily: 'var(--font-sans)',
		outline: 'none',
		transition: 'border-color 0.2s ease',
	}

	return (
		<div style={{ position: 'relative', marginBottom: 20 }}>
			<motion.label
				animate={{
					top: isActive ? 6 : 16,
					fontSize: isActive ? '0.7rem' : '0.95rem',
					color: error
						? 'var(--error)'
						: isActive
							? 'var(--accent-primary)'
							: 'var(--text-muted)',
				}}
				transition={{ duration: 0.2 }}
				style={{
					position: 'absolute',
					left: 16,
					pointerEvents: 'none',
					zIndex: 1,
				}}
			>
				{label}
			</motion.label>
			{multiline ? (
				<textarea
					name={name}
					value={value}
					onChange={(e) => onChange(e.target.value)}
					onFocus={() => setFocused(true)}
					onBlur={() => setFocused(false)}
					rows={5}
					style={{ ...sharedStyle, resize: 'vertical' }}
				/>
			) : (
				<input
					type={type}
					name={name}
					value={value}
					onChange={(e) => onChange(e.target.value)}
					onFocus={() => setFocused(true)}
					onBlur={() => setFocused(false)}
					style={sharedStyle}
				/>
			)}
			{error && (
				<span
					style={{
						color: 'var(--error)',
						fontSize: '0.75rem',
						marginTop: 4,
						display: 'block',
					}}
				>
					{error}
				</span>
			)}
		</div>
	)
}

function SuccessCheckmark() {
	return (
		<motion.div
			initial={{ opacity: 0, scale: 0.5 }}
			animate={{ opacity: 1, scale: 1 }}
			style={{
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				gap: 16,
				padding: 32,
			}}
		>
			<svg width="64" height="64" viewBox="0 0 64 64">
				<motion.circle
					cx="32"
					cy="32"
					r="28"
					fill="none"
					stroke="var(--success)"
					strokeWidth="3"
					initial={{ pathLength: 0 }}
					animate={{ pathLength: 1 }}
					transition={{ duration: 0.5 }}
				/>
				<motion.path
					d="M20 32 L28 40 L44 24"
					fill="none"
					stroke="var(--success)"
					strokeWidth="3"
					strokeLinecap="round"
					strokeLinejoin="round"
					initial={{ pathLength: 0 }}
					animate={{ pathLength: 1 }}
					transition={{ duration: 0.4, delay: 0.5 }}
				/>
			</svg>
		</motion.div>
	)
}

export default function ContactPage() {
	const { t } = useTranslation()
	const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' })
	const [errors, setErrors] = useState<FormErrors>({})
	const [sending, setSending] = useState(false)
	const [sent, setSent] = useState(false)

	const validate = (): boolean => {
		const newErrors: FormErrors = {}
		if (!form.name.trim()) newErrors.name = 'Required'
		if (!form.email.trim()) newErrors.email = 'Required'
		else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email'
		if (!form.subject.trim()) newErrors.subject = 'Required'
		if (!form.message.trim()) newErrors.message = 'Required'
		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = (e: FormEvent) => {
		e.preventDefault()
		if (!validate()) return
		setSending(true)
		setTimeout(() => {
			setSending(false)
			setSent(true)
		}, 1500)
	}

	const updateField = (field: keyof FormData, value: string) => {
		setForm((prev) => ({ ...prev, [field]: value }))
		if (errors[field]) {
			setErrors((prev) => ({ ...prev, [field]: undefined }))
		}
	}

	const contactInfo = [
		{ icon: FaEnvelope, label: t('contact_page.info.email'), color: '#6c63ff' },
		{ icon: FaPhone, label: t('contact_page.info.phone'), color: '#00d4ff' },
		{ icon: FaMapMarkerAlt, label: t('contact_page.info.location'), color: '#22c55e' },
	]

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
						{t('contact_page.title')}
					</motion.h1>
					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						style={{ color: 'var(--text-secondary)', fontSize: 'clamp(1rem, 2vw, 1.15rem)' }}
					>
						{t('contact_page.subtitle')}
					</motion.p>
				</div>
			</section>

			<AnimatedSection>
				<section className="section" style={{ paddingTop: 40 }}>
					<div className="container">
						<div
							style={{
								display: 'grid',
								gridTemplateColumns: '1fr 1.3fr',
								gap: 48,
								alignItems: 'start',
							}}
							className="contact-grid"
						>
							{/* Left - Info */}
							<div>
								{contactInfo.map((info, i) => (
									<motion.div
										key={i}
										initial={{ opacity: 0, x: -20 }}
										whileInView={{ opacity: 1, x: 0 }}
										viewport={{ once: true }}
										transition={{ duration: 0.4, delay: i * 0.1 }}
										style={{
											display: 'flex',
											alignItems: 'center',
											gap: 16,
											padding: 20,
											background: 'var(--bg-surface)',
											borderRadius: 'var(--radius-md)',
											border: '1px solid var(--border)',
											marginBottom: 16,
										}}
									>
										<div
											style={{
												width: 48,
												height: 48,
												borderRadius: 'var(--radius-sm)',
												background: `${info.color}15`,
												display: 'flex',
												alignItems: 'center',
												justifyContent: 'center',
												color: info.color,
												fontSize: 20,
												flexShrink: 0,
											}}
										>
											<info.icon />
										</div>
										<span
											style={{
												color: 'var(--text-primary)',
												fontSize: '0.95rem',
											}}
										>
											{info.label}
										</span>
									</motion.div>
								))}

								{/* Availability Badge */}
								<motion.div
									initial={{ opacity: 0, x: -20 }}
									whileInView={{ opacity: 1, x: 0 }}
									viewport={{ once: true }}
									transition={{ duration: 0.4, delay: 0.3 }}
									style={{
										display: 'flex',
										alignItems: 'center',
										gap: 10,
										padding: '16px 20px',
										background: 'rgba(34, 197, 94, 0.08)',
										borderRadius: 'var(--radius-md)',
										border: '1px solid rgba(34, 197, 94, 0.2)',
										marginBottom: 24,
									}}
								>
									<motion.div
										animate={{ scale: [1, 1.3, 1] }}
										transition={{ duration: 2, repeat: Infinity }}
										style={{
											width: 10,
											height: 10,
											borderRadius: '50%',
											background: 'var(--success)',
										}}
									/>
									<span
										style={{
											color: 'var(--success)',
											fontSize: '0.9rem',
											fontWeight: 500,
										}}
									>
										{t('contact_page.info.availability')}
									</span>
								</motion.div>

								{/* Social Icons */}
								<div style={{ display: 'flex', gap: 12 }}>
									{socialIcons.map((social) => (
										<a
											key={social.label}
											href={social.href}
											aria-label={social.label}
											style={{
												width: 44,
												height: 44,
												borderRadius: 'var(--radius-sm)',
												background: 'var(--bg-surface)',
												border: '1px solid var(--border)',
												display: 'flex',
												alignItems: 'center',
												justifyContent: 'center',
												color: 'var(--text-secondary)',
												fontSize: 18,
												textDecoration: 'none',
												transition: 'all 0.2s ease',
											}}
										>
											<social.icon />
										</a>
									))}
								</div>
							</div>

							{/* Right - Form */}
							<motion.div
								initial={{ opacity: 0, x: 30 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.5 }}
								style={{
									background: 'var(--bg-surface)',
									borderRadius: 'var(--radius-md)',
									padding: 36,
									border: '1px solid var(--border)',
								}}
							>
								<AnimatePresence mode="wait">
									{sent ? (
										<motion.div
											key="success"
											initial={{ opacity: 0 }}
											animate={{ opacity: 1 }}
											style={{ textAlign: 'center' }}
										>
											<SuccessCheckmark />
											<p
												style={{
													color: 'var(--success)',
													fontSize: '1rem',
													fontWeight: 500,
												}}
											>
												{t('contact_page.form.success')}
											</p>
										</motion.div>
									) : (
										<motion.form
											key="form"
											onSubmit={handleSubmit}
											initial={{ opacity: 1 }}
											exit={{ opacity: 0 }}
										>
											<FloatingInput
												label={t('contact_page.form.name')}
												name="name"
												value={form.name}
												onChange={(v) => updateField('name', v)}
												error={errors.name}
											/>
											<FloatingInput
												label={t('contact_page.form.email')}
												name="email"
												type="email"
												value={form.email}
												onChange={(v) => updateField('email', v)}
												error={errors.email}
											/>
											<FloatingInput
												label={t('contact_page.form.subject')}
												name="subject"
												value={form.subject}
												onChange={(v) => updateField('subject', v)}
												error={errors.subject}
											/>
											<FloatingInput
												label={t('contact_page.form.message')}
												name="message"
												value={form.message}
												onChange={(v) => updateField('message', v)}
												error={errors.message}
												multiline
											/>
											<motion.button
												type="submit"
												disabled={sending}
												whileHover={{ scale: sending ? 1 : 1.02 }}
												whileTap={{ scale: 0.98 }}
												style={{
													width: '100%',
													padding: '14px 24px',
													background: sending
														? 'var(--bg-surface-hover)'
														: 'var(--accent-gradient)',
													border: 'none',
													borderRadius: 'var(--radius-sm)',
													color: '#fff',
													fontSize: '1rem',
													fontWeight: 600,
													cursor: sending ? 'not-allowed' : 'pointer',
													transition: 'background 0.3s ease',
												}}
											>
												{sending
													? t('contact_page.form.sending')
													: t('contact_page.form.submit')}
											</motion.button>
										</motion.form>
									)}
								</AnimatePresence>
							</motion.div>
						</div>
					</div>
				</section>
			</AnimatedSection>

			<style>{`
				@media (max-width: 768px) {
					.contact-grid { grid-template-columns: 1fr !important; }
				}
			`}</style>
		</>
	)
}
