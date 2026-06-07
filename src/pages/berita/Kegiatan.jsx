import Navbar from "../../components/home/Navbar"
import Footer from "../../components/home/Footer"
import KegiatanList from "../../components/berita/KegiatanList"

function Kegiatan() {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-white font-jakarta">
      <Navbar />
      <KegiatanList />
      <Footer />
    </div>
  )
}

export default Kegiatan