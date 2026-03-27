import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronUp } from 'react-icons/fa'

export default function ScrollToTop() {
	const { pathname } = useLocation()
	const [showButton, setShowButton] = useState(false)

	useEffect(() => {
		window.scrollTo(0, 0)
	}, [pathname])

	useEffect(() => {
		const handleScroll = () => {
			setShowButton(window.scrollY > 400)
		}
		window.addEventListener('scroll', handleScroll)
		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	return (
		<AnimatePresence>
			{showButton && (
				<motion.button
					initial={{ opacity: 0, scale: 0.8 }}
					animate={{ opacity: 1, scale: 1 }}
					exit={{ opacity: 0, scale: 0.8 }}
					whileHover={{ scale: 1.1 }}
					whileTap={{ scale: 0.9 }}
					onClick={scrollToTop}
					aria-label="Back to top"
					style={{
						position: 'fixed',
						bottom: 32,
						right: 32,
						width: 48,
						height: 48,
						borderRadius: 'var(--radius-full)',
						background: 'var(--accent-gradient)',
						border: 'none',
						color: '#fff',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						cursor: 'pointer',
						zIndex: 1000,
						boxShadow: 'var(--shadow-glow)',
						fontSize: 18,
					}}
				>
					<FaChevronUp />
				</motion.button>
			)}
		</AnimatePresence>
	)
}
