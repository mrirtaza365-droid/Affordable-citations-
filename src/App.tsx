/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Pricing from './components/Pricing';
import WhyChooseUs from './components/WhyChooseUs';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-navy text-white flex flex-col selection:bg-gold/30">
      <Navbar />
      <main className="flex-1 w-full max-w-[1280px] mx-auto p-4 md:p-5 pt-20 md:pt-24 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 auto-rows-min">
          {/* Main Top Grid */}
          <div className="col-span-1 lg:col-span-8 flex flex-col gap-4">
            <Hero />
            <Services />
            <FAQ />
          </div>
          
          <div className="col-span-1 lg:col-span-4 flex flex-col gap-4">
            <About />
            <Pricing />
          </div>

          <div className="col-span-1 lg:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
            <div className="col-span-1 lg:col-span-1">
              <WhyChooseUs />
            </div>
            <div className="col-span-1 lg:col-span-2">
              <HowItWorks />
            </div>
          </div>
          
          <div className="col-span-1 lg:col-span-12 mt-2">
            <Testimonials />
          </div>
          
          <div className="col-span-1 lg:col-span-12 mt-2">
            <Contact />
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
