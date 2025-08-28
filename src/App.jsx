import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ButtonShowcase from "./components/ButtonShowcase";
import StyledList from "./components/StyledList";
import FeaturesGrid from "./components/FeaturesGrid";
import DataTable from "./components/DataTable";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto p-6 space-y-12">
        <Hero />
        <ButtonShowcase />
        <StyledList />
        <FeaturesGrid />
        <DataTable />
        <ContactForm />
      </div>
      <Footer />
    </div>
  );
}

export default App;
