import Navbar from "../components/home/Navbar"
import Hero from "../components/home/Hero"
import ProfileSection from "../components/home/ProfileSection"
import ServicesSection from "../components/home/ServicesSection"
import Footer from "../components/home/Footer"

function Home() {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-white font-jakarta">
      <Navbar />
      <Hero />
      <ProfileSection />
      <ServicesSection />
      <Footer />
    </div>
  )
}

export default Home