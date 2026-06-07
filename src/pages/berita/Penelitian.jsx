import Navbar from "../../components/home/Navbar"
import Footer from "../../components/home/Footer"
import PenelitianList from "../../components/berita/PenelitianList"

function Penelitian() {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-white font-jakarta">
      <Navbar />
      <PenelitianList />
      <Footer />
    </div>
  )
}

export default Penelitian