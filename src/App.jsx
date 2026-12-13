import "./App.css";
import Header from "./sections/header/Header";
import Hero from "./sections/hero/Hero";
import About from "./sections/about/About";
import EducationExperience from "./sections/education-experience/EducationExperience";
import SkillsTechnologies from "./sections/skills-technologies/SkillsTechnologies";
import Projects from "./sections/projects/Projects";
import Stats from "./sections/stats/Stats";
import Footer from "./sections/footer/Footer";
import Background from "./components/Background";
function App() {
  return (
    <>
      <div className="relative min-h-screen bg-neutral-950 text-white">
        <Background />
        <div className="pointer-events-none relative z-10 [&_a]:pointer-events-auto [&_button]:pointer-events-auto [&_input]:pointer-events-auto [&_textarea]:pointer-events-auto [&_select]:pointer-events-auto">
          <Header />
          <main>
            <Hero />
            <About />
            <EducationExperience />
            <SkillsTechnologies />
            <Projects />
            <Stats />
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
