import Navbar from "../../components/home/Navbar"
import Footer from "../../components/home/Footer"
import IndexBeritaList from "../../components/berita/IndexBeritaList"

function IndexBerita() {
  return (
    <div className="min-h-screen w-full overflow-hidden bg-white font-jakarta">
      <Navbar />
      <IndexBeritaList />
      <Footer />
    </div>
  )
}

export default IndexBerita