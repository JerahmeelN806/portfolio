import CursorGlow from "./sections/CursorGlow";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import ProjectExperience from "./sections/ProjectExperience";
import Features from "./sections/Features";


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
    </>
    
  );
}

export default App;
