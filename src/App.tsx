import Nav from './components/Nav/Nav'
import Home from './sections/Home/Home'
import About from './sections/About/About'
import Experience from './sections/Experience/Experience'
import Projects from './sections/Projects/Projects'
import Involvement from './sections/Involvement/Involvement'
import Contact from './sections/Contact/Contact'
import './App.css'

export default function App() {
  return (
    <>
      <Nav />
      <Home />
      <About />
      <Experience />
      <Projects />
      <Involvement />
      <Contact />
    </>
  )
}
