import HomeHero from '../components/home/HomeHero.jsx'
import HomeIntroduction from '../components/home/HomeIntroduction.jsx'
import Featured from '../components/home/FeaturedRecipies.jsx'
import HowItWorks from '../components/home/HowItWorks.jsx'
import ClosingSection from '../components/home/ClosingSection.jsx'
import Footer from '../components/home/Footer.jsx'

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
