import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaGithub, FaLinkedin, FaDribbble } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const languages = [
	{ code: 'en', label: 'EN', flag: '🇬🇧' },
	{ code: 'el', label: 'EL', flag: '🇬🇷' },
	{ code: 'es', label: 'ES', flag: '🇪🇸' },
	{ code: 'de', label: 'DE', flag: '🇩🇪' },
]

const quickLinks = [
	{ path: '/', key: 'nav.home' },
	{ path: '/about', key: 'nav.about' },
	{ path: '/projects', key: 'nav.projects' },
	{ path: '/contact', key: 'nav.contact' },
	{ path: '/blog', key: 'nav.blog' },
]

const socialLinks = [
	{ icon: FaGithub, href: '#', label: 'GitHub' },
	{ icon: FaLinkedin, href: '#', label: 'LinkedIn' },
	{ icon: FaXTwitter, href: '#', label: 'X' },
	{ icon: FaDribbble, href: '#', label: 'Dribbble' },
]

export default function Footer() {
	const { t, i18n } = useTranslation()

	const changeLang = (code: string) => {
		void i18n.changeLanguage(code)
	}

	return (
		<footer
			style={{
				background: 'var(--bg-surface)',
				borderTop: '1px solid var(--border)',
				padding: '64px 0 0',
				marginTop: 'auto',
			}}
		>
			<div className="container">
				{/* Footer Grid */}
				<div
					style={{
						display: 'grid',
						gridTemplateColumns: 'repeat(4, 1fr)',
						gap: 40,
					}}
					className="footer-grid"
				>
					{/* Logo + Tagline */}
					<div>
						<Link
							to="/"
							style={{
								fontFamily: 'var(--font-mono)',
								fontSize: '1.15rem',
								fontWeight: 700,
								background: 'var(--accent-gradient)',
								WebkitBackgroundClip: 'text',
								WebkitTextFillColor: 'transparent',
								backgroundClip: 'text',
								textDecoration: 'none',
								display: 'inline-block',
								marginBottom: 12,
							}}
						>
							{'< DevCraft />'}
						</Link>
						<p
							style={{
								color: 'var(--text-secondary)',
								fontSize: '0.9rem',
								lineHeight: 1.7,
							}}
						>
							{t('footer.tagline')}
						</p>
					</div>

					{/* Quick Links */}
					<div>
						<h4
							style={{
								color: 'var(--text-primary)',
								fontSize: '0.95rem',
								fontWeight: 600,
								marginBottom: 16,
							}}
						>
							{t('footer.quick_links')}
						</h4>
						<div
							style={{
								display: 'flex',
								flexDirection: 'column',
								gap: 10,
							}}
						>
							{quickLinks.map((link) => (
								<Link
									key={link.path}
									to={link.path}
									style={{
										color: 'var(--text-secondary)',
										textDecoration: 'none',
										fontSize: '0.85rem',
										transition: 'color 0.2s ease',
									}}
								>
									{t(link.key)}
								</Link>
							))}
						</div>
					</div>

					{/* Connect */}
					<div>
						<h4
							style={{
								color: 'var(--text-primary)',
								fontSize: '0.95rem',
								fontWeight: 600,
								marginBottom: 16,
							}}
						>
							{t('footer.connect')}
						</h4>
						<div
							style={{
								display: 'flex',
								gap: 12,
							}}
						>
							{socialLinks.map((social) => (
								<a
									key={social.label}
									href={social.href}
									aria-label={social.label}
									style={{
										width: 40,
										height: 40,
										borderRadius: 'var(--radius-sm)',
										background: 'var(--bg-secondary)',
										border: '1px solid var(--border)',
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
										color: 'var(--text-secondary)',
										textDecoration: 'none',
										transition: 'all 0.2s ease',
										fontSize: 18,
									}}
								>
									<social.icon />
								</a>
							))}
						</div>
					</div>

					{/* Language */}
					<div>
						<h4
							style={{
								color: 'var(--text-primary)',
								fontSize: '0.95rem',
								fontWeight: 600,
								marginBottom: 16,
							}}
						>
							Language
						</h4>
						<div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
							{languages.map((lang) => (
								<button
									key={lang.code}
									onClick={() => changeLang(lang.code)}
									style={{
										background:
											i18n.language === lang.code
												? 'var(--accent-primary)'
												: 'var(--bg-secondary)',
										border: '1px solid var(--border)',
										borderRadius: 'var(--radius-sm)',
										padding: '6px 12px',
										fontSize: '0.8rem',
										color:
											i18n.language === lang.code
												? '#fff'
												: 'var(--text-secondary)',
										cursor: 'pointer',
										transition: 'all 0.2s ease',
									}}
								>
									{lang.flag} {lang.label}
								</button>
							))}
						</div>
					</div>
				</div>

				{/* Copyright */}
				<div
					style={{
						borderTop: '1px solid var(--border)',
						marginTop: 48,
						padding: '24px 0',
						textAlign: 'center',
					}}
				>
					<p
						style={{
							color: 'var(--text-muted)',
							fontSize: '0.8rem',
						}}
					>
						{t('footer.copyright')}
					</p>
				</div>
			</div>

			<style>{`
				@media (max-width: 1024px) {
					.footer-grid { grid-template-columns: repeat(2, 1fr) !important; }
				}
				@media (max-width: 640px) {
					.footer-grid { grid-template-columns: 1fr !important; }
				}
			`}</style>
		</footer>
	)
}
