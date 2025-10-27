import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/about.jsx'
import Footer from './components/Footer'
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
