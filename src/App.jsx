import MainLayout from "./components/layout/MainLayout";
import Hero from "./sections/Hero/Hero";
import UniverseSelector from "./sections/UniverseSelector/UniverseSelector";
import useLenis from "./hooks/useLenis";
import Journey from "./sections/Journey/Journey";
import ExperienceMap from "./sections/ExperienceMap/ExperienceMap";
import Projects from "./sections/Projects/Projects";
import UniverseBackground from "./components/universe/UniverseBackground";
import CinematicIntro from "./components/universe/CinematicIntro";
import BeyondWork from "./sections/BeyondWork/BeyondWork";
import Vision from "./sections/Vision/Vision";
import Navbar from "./components/Navbar/navbar";
import Contact from "./sections/Contact/Contact";
import Abilities from "./sections/abilities/Abilities";
import Events from "./sections/events/Events";
import { useUniverse } from "./context/UniverseContext";
import LeaderUniverse from "./components/leader/LeaderUniverse";
import { Route, Routes } from "react-router-dom";
import EventsDashboard from "./sections/events/EventsDashboard";

function Website() {
  useLenis();
  const { activeMode } = useUniverse();

  return (
    <>
      <CinematicIntro />
      <Navbar />
      <UniverseBackground />

      <MainLayout>
        <Hero />
        <UniverseSelector />
        <Abilities />
        {activeMode.id === "operator" && <Events />}
        {activeMode.id === "leader" && <LeaderUniverse />}
        <Journey />
        <ExperienceMap />
        <Projects />
        <BeyondWork />
        <Vision />
        <Contact />
      </MainLayout>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/admin" element={<EventsDashboard />} />
      <Route path="*" element={<Website />} />
    </Routes>
  );
}

export default App;
