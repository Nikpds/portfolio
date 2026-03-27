import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './features/home/HomePage'
import AboutPage from './features/about/AboutPage'
import ProjectsPage from './features/projects/ProjectsPage'
import ContactPage from './features/contact/ContactPage'
import BlogPage from './features/blog/BlogPage'

const pageTransition = {
	initial: { opacity: 0, y: 12 },
	animate: { opacity: 1, y: 0 },
	exit: { opacity: 0, y: -12 },
	transition: { duration: 0.3, ease: 'easeInOut' as const },
}

export default function App() {
	const location = useLocation()

	return (
		<>
			<ScrollToTop />
			<Navbar />
			<main style={{ flex: 1, paddingTop: 'var(--nav-height)' }}>
				<AnimatePresence mode="wait">
					<Routes location={location} key={location.pathname}>
						<Route
							path="/"
							element={
								<motion.div {...pageTransition}>
									<HomePage />
								</motion.div>
							}
						/>
						<Route
							path="/about"
							element={
								<motion.div {...pageTransition}>
									<AboutPage />
								</motion.div>
							}
						/>
						<Route
							path="/projects"
							element={
								<motion.div {...pageTransition}>
									<ProjectsPage />
								</motion.div>
							}
						/>
						<Route
							path="/contact"
							element={
								<motion.div {...pageTransition}>
									<ContactPage />
								</motion.div>
							}
						/>
						<Route
							path="/blog"
							element={
								<motion.div {...pageTransition}>
									<BlogPage />
								</motion.div>
							}
						/>
					</Routes>
				</AnimatePresence>
			</main>
			<Footer />
		</>
	)
}
