import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import News from "./pages/News";
import Contact from "./pages/Contact";

import Overview from "./pages/about/Overview";
import Leadership from "./pages/about/Leadership";
import VisionMission from "./pages/about/VisionMission";
import Structure from "./pages/about/Structure";

import Primary from "./pages/programmes/Primary";
import JuniorSecondary from "./pages/programmes/JuniorSecondary";
import ICT from "./pages/programmes/ICT";
import Activities from "./pages/programmes/Activities";

import Process from "./pages/admissions/Process";
import Requirements from "./pages/admissions/Requirements";
import Fees from "./pages/admissions/Fees";
import DownloadForm from "./pages/admissions/DownloadForm";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about/overview" element={<Overview />} />
        <Route path="/about/leadership" element={<Leadership />} />
        <Route path="/about/vision-mission" element={<VisionMission />} />
        <Route path="/about/structure" element={<Structure />} />

        <Route path="/programmes/primary" element={<Primary />} />
        <Route
          path="/programmes/junior-secondary"
          element={<JuniorSecondary />}
        />
        <Route path="/programmes/ict" element={<ICT />} />
        <Route path="/programmes/activities" element={<Activities />} />

        <Route path="/admissions/process" element={<Process />} />
        <Route path="/admissions/requirements" element={<Requirements />} />
        <Route path="/admissions/fees" element={<Fees />} />
        <Route path="/admissions/download-form" element={<DownloadForm />} />

        <Route path="/news" element={<News />} />
        <Route path="/contact" element={<Contact />} />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;