import HomeHero from '../components/HomeHero.jsx'
import HomeIntroduction from '../components/HomeIntroduction.jsx'
import Featured from '../components/FeaturedRecipies.jsx'
import HowItWorks from '../components/HowItWorks.jsx'
import ClosingSection from '../components/ClosingSection.jsx'
import Footer from '../components/Footer.jsx'

function Home() {
    return (
        <main>
            <HomeHero />
            <HomeIntroduction />
            <Featured />
            <HowItWorks />
            <ClosingSection />
            <Footer />
        </main>
    )
}

export default Home
