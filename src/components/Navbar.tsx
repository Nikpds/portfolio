import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

const languages = [
	{ code: 'en', label: 'EN', flag: '🇬🇧' },
	{ code: 'el', label: 'EL', flag: '🇬🇷' },
	{ code: 'es', label: 'ES', flag: '🇪🇸' },
	{ code: 'de', label: 'DE', flag: '🇩🇪' },
]

const navLinks = [
	{ path: '/', key: 'nav.home' },
	{ path: '/about', key: 'nav.about' },
	{ path: '/projects', key: 'nav.projects' },
	{ path: '/contact', key: 'nav.contact' },
	{ path: '/blog', key: 'nav.blog' },
]

export default function Navbar() {
	const { t, i18n } = useTranslation()
	const location = useLocation()
	const [scrolled, setScrolled] = useState(false)
	const [mobileOpen, setMobileOpen] = useState(false)

	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 20)
		window.addEventListener('scroll', handleScroll)
		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	useEffect(() => {
		setMobileOpen(false)
	}, [location.pathname])

	useEffect(() => {
		document.body.style.overflow = mobileOpen ? 'hidden' : ''
		return () => {
			document.body.style.overflow = ''
		}
	}, [mobileOpen])

	const changeLang = (code: string) => {
		void i18n.changeLanguage(code)
	}

	return (
		<>
			<motion.nav
				initial={{ y: -100 }}
				animate={{ y: 0 }}
				transition={{ duration: 0.5, ease: 'easeOut' }}
				style={{
					position: 'fixed',
					top: 0,
					left: 0,
					right: 0,
					height: 'var(--nav-height)',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					zIndex: 100,
					backdropFilter: scrolled ? 'blur(12px)' : 'none',
					background: scrolled
						? 'rgba(10, 10, 15, 0.9)'
						: 'transparent',
					borderBottom: scrolled
						? '1px solid var(--border)'
						: '1px solid transparent',
					transition: 'background 0.3s ease, border-bottom 0.3s ease, backdrop-filter 0.3s ease',
				}}
			>
				<div
					style={{
						width: '100%',
						maxWidth: 'var(--max-width)',
						padding: '0 24px',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'space-between',
					}}
				>
					{/* Logo */}
					<Link
						to="/"
						style={{
							textDecoration: 'none',
							fontFamily: 'var(--font-mono)',
							fontSize: '1.25rem',
							fontWeight: 700,
							background: 'var(--accent-gradient)',
							WebkitBackgroundClip: 'text',
							WebkitTextFillColor: 'transparent',
							backgroundClip: 'text',
						}}
					>
						{'< DevCraft />'}
					</Link>

					{/* Desktop Nav Links */}
					<div
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: 32,
						}}
						className="desktop-nav"
					>
						{navLinks.map((link) => {
							const isActive = location.pathname === link.path
							return (
								<Link
									key={link.path}
									to={link.path}
									style={{
										position: 'relative',
										color: isActive
											? 'var(--text-primary)'
											: 'var(--text-secondary)',
										textDecoration: 'none',
										fontSize: '0.9rem',
										fontWeight: 500,
										letterSpacing: '0.02em',
										transition: 'color 0.2s ease',
										paddingBottom: 4,
									}}
								>
									{t(link.key)}
									{isActive && (
										<motion.div
											layoutId="nav-underline"
											style={{
												position: 'absolute',
												bottom: 0,
												left: 0,
												right: 0,
												height: 2,
												background: 'var(--accent-gradient)',
												borderRadius: 'var(--radius-full)',
											}}
										/>
									)}
								</Link>
							)
						})}
					</div>

					{/* Desktop Right Section */}
					<div
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: 12,
						}}
						className="desktop-nav"
					>
						{/* Language Switcher */}
						<div style={{ display: 'flex', gap: 4 }}>
							{languages.map((lang) => (
								<button
									key={lang.code}
									onClick={() => changeLang(lang.code)}
									style={{
										background:
											i18n.language === lang.code
												? 'var(--bg-surface)'
												: 'transparent',
										border:
											i18n.language === lang.code
												? '1px solid var(--border-hover)'
												: '1px solid transparent',
										borderRadius: 'var(--radius-sm)',
										padding: '4px 8px',
										fontSize: '0.75rem',
										color: 'var(--text-secondary)',
										cursor: 'pointer',
										transition: 'all 0.2s ease',
									}}
									title={lang.label}
								>
									{lang.flag}
								</button>
							))}
						</div>

						{/* Resume CTA */}
						<Link
							to="#"
							style={{
								padding: '8px 20px',
								background: 'var(--accent-gradient)',
								color: '#fff',
								borderRadius: 'var(--radius-full)',
								fontSize: '0.85rem',
								fontWeight: 600,
								textDecoration: 'none',
								transition: 'opacity 0.2s ease',
							}}
						>
							{t('nav.resume')}
						</Link>
					</div>

					{/* Mobile Hamburger */}
					<button
						onClick={() => setMobileOpen(!mobileOpen)}
						className="mobile-menu-btn"
						aria-label="Toggle menu"
						style={{
							display: 'none',
							background: 'none',
							border: 'none',
							color: 'var(--text-primary)',
							fontSize: 28,
							cursor: 'pointer',
							padding: 4,
							zIndex: 110,
						}}
					>
						{mobileOpen ? <HiX /> : <HiMenuAlt3 />}
					</button>
				</div>
			</motion.nav>

			{/* Mobile Overlay Menu */}
			<AnimatePresence>
				{mobileOpen && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.3 }}
						style={{
							position: 'fixed',
							inset: 0,
							background: 'rgba(10, 10, 15, 0.97)',
							zIndex: 99,
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
							gap: 32,
						}}
					>
						{navLinks.map((link, i) => (
							<motion.div
								key={link.path}
								initial={{ opacity: 0, y: 30 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: 20 }}
								transition={{ delay: i * 0.1, duration: 0.4 }}
							>
								<Link
									to={link.path}
									onClick={() => setMobileOpen(false)}
									style={{
										color:
											location.pathname === link.path
												? 'var(--accent-primary)'
												: 'var(--text-primary)',
										textDecoration: 'none',
										fontSize: '1.5rem',
										fontWeight: 600,
										letterSpacing: '0.02em',
									}}
								>
									{t(link.key)}
								</Link>
							</motion.div>
						))}

						{/* Mobile Language Switcher */}
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: 20 }}
							transition={{
								delay: navLinks.length * 0.1,
								duration: 0.4,
							}}
							style={{ display: 'flex', gap: 12, marginTop: 16 }}
						>
							{languages.map((lang) => (
								<button
									key={lang.code}
									onClick={() => changeLang(lang.code)}
									style={{
										background:
											i18n.language === lang.code
												? 'var(--bg-surface)'
												: 'transparent',
										border: '1px solid var(--border)',
										borderRadius: 'var(--radius-sm)',
										padding: '8px 14px',
										fontSize: '0.9rem',
										color: 'var(--text-primary)',
										cursor: 'pointer',
									}}
								>
									{lang.flag} {lang.label}
								</button>
							))}
						</motion.div>

						{/* Mobile Resume CTA */}
						<motion.div
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: 20 }}
							transition={{
								delay: (navLinks.length + 1) * 0.1,
								duration: 0.4,
							}}
						>
							<Link
								to="#"
								onClick={() => setMobileOpen(false)}
								style={{
									padding: '12px 32px',
									background: 'var(--accent-gradient)',
									color: '#fff',
									borderRadius: 'var(--radius-full)',
									fontSize: '1rem',
									fontWeight: 600,
									textDecoration: 'none',
								}}
							>
								{t('nav.resume')}
							</Link>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>

			{/* Responsive styles injected via style tag */}
			<style>{`
				@media (max-width: 768px) {
					.desktop-nav { display: none !important; }
					.mobile-menu-btn { display: flex !important; }
				}
			`}</style>
		</>
	)
}
