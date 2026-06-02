import { Instagram, Facebook, Youtube, Phone as WhatsApp } from 'lucide-react';

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-background pt-16 pb-8 border-t border-border" data-testid="footer">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <h3 className="text-2xl font-heading font-bold text-primary">Unique Tutorials</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Excellence in Education for Classes IX–XII. The premier coaching destination serious Delhi students trust for board exam excellence.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary hover:bg-primary hover:text-primary-foreground transition-colors" data-testid="link-social-instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary hover:bg-primary hover:text-primary-foreground transition-colors" data-testid="link-social-facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary hover:bg-primary hover:text-primary-foreground transition-colors" data-testid="link-social-youtube">
                <Youtube size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary hover:bg-primary hover:text-primary-foreground transition-colors" data-testid="link-social-whatsapp">
                <WhatsApp size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }} className="hover:text-primary transition-colors" data-testid="link-footer-home">Home</a>
              </li>
              <li>
                <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="hover:text-primary transition-colors" data-testid="link-footer-about">About Us</a>
              </li>
              <li>
                <a href="#courses" onClick={(e) => { e.preventDefault(); scrollToSection('courses'); }} className="hover:text-primary transition-colors" data-testid="link-footer-courses">Courses</a>
              </li>
              <li>
                <a href="#why-us" onClick={(e) => { e.preventDefault(); scrollToSection('why-us'); }} className="hover:text-primary transition-colors" data-testid="link-footer-why-us">Why Choose Us</a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="hover:text-primary transition-colors" data-testid="link-footer-contact">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold mb-6">Courses Offered</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>Class IX (All Subjects)</li>
              <li>Class X (All Subjects)</li>
              <li>Class XI (Science & Commerce)</li>
              <li>Class XII (Science & Commerce)</li>
              <li>Board Exam Crash Courses</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                <span>B-2, 80, West, Above Mangla Electronics, Opp. Chaayos, Janakpuri, Delhi – 110058</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                <span>083682 09926</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                <span>info@uniquetutorials.com</span>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Unique Tutorials. All rights reserved.</p>
          <p>
            Designed &amp; developed by{" "}
            <span className="text-primary font-medium">Armaan Prakash Ray</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
