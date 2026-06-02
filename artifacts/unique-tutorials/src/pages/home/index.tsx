import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Courses } from '@/components/sections/Courses';
import { WhyUs } from '@/components/sections/WhyUs';
import { Stats } from '@/components/sections/Stats';
import { Testimonials } from '@/components/sections/Testimonials';
import { Gallery } from '@/components/sections/Gallery';
import { Contact } from '@/components/sections/Contact';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';
import { MobileCallBanner } from '@/components/layout/MobileCallBanner';
import { CursorBubble } from '@/components/layout/CursorBubble';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <CursorBubble />
      <Navbar />
      <WhatsAppButton />
      <MobileCallBanner />
      <main className="flex-grow">
        <Hero />
        <About />
        <Courses />
        <WhyUs />
        <Stats />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
