import { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import HeroSection from './components/HeroSection';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import { Helmet } from 'react-helmet-async';
import './App.css';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="app">
      <Helmet>
        <title>R A Interior & Renovation Experts Dubai | Luxury Interior Design & Home Renovation UAE</title>
        <meta name="description" content="Transform your space with Dubai's premier interior design and renovation experts. Specializing in luxury residential, commercial, and hospitality projects across UAE. Call +971 55 923 6455 for a free consultation." />
        <meta name="keywords" content="interior design Dubai, renovation Dubai, luxury interior design UAE, home renovation Dubai, villa renovation Dubai" />
        <meta property="og:title" content="R A Interior & Renovation Experts Dubai | Luxury Interior Design & Home Renovation" />
        <meta property="og:description" content="Dubai's premier interior design and renovation company. Transforming spaces with luxury and precision." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://rainteriorexperts.com/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="R A Interior & Renovation Experts Dubai" />
        <meta name="twitter:description" content="Transform your space with Dubai's premier interior design and renovation experts." />
        <link rel="canonical" href="https://rainteriorexperts.com/" />
      </Helmet>
      <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <HeroSection />
      <AboutUs />
      <Services />
      <Projects />
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  );
}

export default App;
