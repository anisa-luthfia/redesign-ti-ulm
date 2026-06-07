import { BrowserRouter, Routes, Route } from "react-router-dom"

import ScrollToTop from "./components/ScrollToTop"

import Home from "./pages/Home"

import IndexBerita from "./pages/berita/IndexBerita"
import Penelitian from "./pages/berita/Penelitian"
import Kegiatan from "./pages/berita/Kegiatan"
import DetailBerita from "./pages/berita/DetailBerita"

import Kurikulum from "./pages/layanan/Kurikulum"
import CplObe from "./pages/layanan/CplObe"
import CplKkni from "./pages/layanan/CplKkni"
import CplObeCplKkni from "./pages/layanan/CplObeCplKkni"
import LaboratoriumKomputer from "./pages/layanan/LaboratoriumKomputer"
import JtiUlm from "./pages/layanan/JtiUlm"
import BahanBacaan from "./pages/layanan/BahanBacaan"
import Rps from "./pages/layanan/Rps"

import ProgramStudi from "./pages/profil/ProgramStudi"
import Staff from "./pages/profil/Staff"

import Unduhan from "./pages/Unduhan"
import Kontak from "./pages/Kontak"

function App() {
  return (
    <div className="w-full overflow-x-hidden">
      <BrowserRouter>

        <ScrollToTop />

        <Routes>

          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Berita */}
          <Route path="/berita" element={<IndexBerita />} />
          <Route path="/berita/penelitian" element={<Penelitian />} />
          <Route path="/berita/kegiatan" element={<Kegiatan />} />
          <Route path="/berita/detail/:id" element={<DetailBerita />} />

          {/* Layanan */}
          <Route path="/layanan/kurikulum" element={<Kurikulum />} />
          <Route path="/layanan/cpl-obe" element={<CplObe />} />
          <Route path="/layanan/cpl-kkni" element={<CplKkni />} />
          <Route
            path="/layanan/cpl-obe-cpl-kkni"
            element={<CplObeCplKkni />}
          />
          <Route
            path="/layanan/laboratorium-komputer"
            element={<LaboratoriumKomputer />}
          />
          <Route path="/layanan/jti-ulm" element={<JtiUlm />} />
          <Route
            path="/layanan/bahan-bacaan"
            element={<BahanBacaan />}
          />
          <Route path="/layanan/rps" element={<Rps />} />

          {/* Profil */}
          <Route
            path="/profil/program-studi"
            element={<ProgramStudi />}
          />
          <Route path="/profil/staff" element={<Staff />} />

          {/* Lainnya */}
          <Route path="/unduhan" element={<Unduhan />} />
          <Route path="/kontak" element={<Kontak />} />

        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App