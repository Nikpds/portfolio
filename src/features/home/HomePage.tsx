import AnimatedSection from '../../components/AnimatedSection'
import Hero from './Hero'
import AboutBrief from './AboutBrief'
import Services from './Services'
import FeaturedProjects from './FeaturedProjects'
import Skills from './Skills'
import Testimonials from './Testimonials'
import BlogPreview from './BlogPreview'
import CTABanner from './CTABanner'

export default function HomePage() {
	return (
		<>
			<Hero />
			<AnimatedSection>
				<AboutBrief />
			</AnimatedSection>
			<AnimatedSection delay={0.1}>
				<Services />
			</AnimatedSection>
			<AnimatedSection>
				<FeaturedProjects />
			</AnimatedSection>
			<AnimatedSection delay={0.1}>
				<Skills />
			</AnimatedSection>
			<AnimatedSection>
				<Testimonials />
			</AnimatedSection>
			<AnimatedSection delay={0.1}>
				<BlogPreview />
			</AnimatedSection>
			<AnimatedSection>
				<CTABanner />
			</AnimatedSection>
		</>
	)
}
