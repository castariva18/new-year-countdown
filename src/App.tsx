import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine } from "@tsparticles/engine";
import HomePage from "./pages/HomePage";
import Footer from "./components/Footer";

const initParticles = async (engine: Engine) => {
  await loadSlim(engine);
};

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ParticlesProvider init={initParticles}>
        <div className="min-h-screen bg-[#020305]">
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
            <Footer />
          </BrowserRouter>
        </div>
      </ParticlesProvider>
    </MotionConfig>
  );
}

export default App;
