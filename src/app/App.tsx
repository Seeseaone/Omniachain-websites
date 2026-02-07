import { Hero } from "./components/Hero";
import { Products } from "./components/Products";
import { Footer } from "./components/Footer";
import { Navigation } from "./components/Navigation";
import "../i18n/config";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Products />
      <Footer />
    </div>
  );
}
