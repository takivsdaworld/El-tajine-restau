import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
