import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Footer from './components/Footer.jsx'
import Carousel from './components/Carousel'

function App() {
    return (
        <div className="bg-white">
            <Navbar />
            <Hero />
            <Carousel />
            <About />
            <Footer />
        </div>
    );
}

export default App;
