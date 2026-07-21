import { EnquiryProvider } from "./lib/enquiry";
import { Navbar } from "./components/Navbar";
import { TemperLine } from "./components/TemperLine";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Products } from "./components/Products";
import { Facilities } from "./components/Facilities";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <EnquiryProvider>
      <TemperLine />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <Facilities />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
    </EnquiryProvider>
  );
}

export default App;
