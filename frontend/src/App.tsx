import CursorGlow from "./sections/CursorGlow";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import ProjectExperience from "./sections/ProjectExperience";
import FeaturedProjects from "./sections/FeaturedProjects";
import Features from "./sections/Features";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";


function App() {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <Hero />
      <About />
      <Skills/>
   
      <Features />
         <ProjectExperience />
      <FeaturedProjects />
      <Contact />
      <Footer />
    </>
    
  );
}

export default App;
