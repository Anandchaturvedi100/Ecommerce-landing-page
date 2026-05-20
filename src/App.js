import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCards from "./components/ProductCards";
import Brands from "./components/Brands";
import Features from "./components/Features";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <ProductCards />
      <Brands />
      <Features />
      <Footer />
    </div>
  );
}

export default App;