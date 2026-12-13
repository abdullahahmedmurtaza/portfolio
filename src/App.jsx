import './App.css';
import Header from './sections/header/Header';
import Hero from './sections/hero/Hero';
import About from './sections/about/About';
import EducationExperience from './sections/education-experience/EducationExperience';
import SkillsTechnologies from './sections/skills-technologies/SkillsTechnologies';
import Projects from './sections/projects/Projects';
import Stats from './sections/stats/Stats';
import Footer from './sections/footer/Footer';
import Background from './components/Background';
function App() {

  return (
    <>
      <Background/>
      <Header/>
      <Hero/>
      <About/>
      <EducationExperience/>
      <SkillsTechnologies/>
      <Projects/>
      <Stats/>
      <Footer/>
    </>
  )
}

export default App
