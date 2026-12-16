import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Facebook, Twitter } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: footerRef.current,
      start: 'top 90%',
      onEnter: () => {
        const items = contentRef.current?.querySelectorAll('.animate-item');
        if (items && items.length > 0) {
          gsap.fromTo(
            items,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }
          );
        }
      },
      once: true,
    });

    return () => trigger.kill();
  }, []);

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-footer-bg pt-20 lg:pt-32 pb-8"
    >
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-light-rose" />

      <div
        ref={contentRef}
        className="w-full px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10"
      >
        {/* Main Footer Content */}
        <div className="mb-16">
          {/* Brand Column */}
          <div>
            {/* Social Links */}
            <div className="animate-item flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xs hover:shadow-soft hover:bg-coral group transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4 text-muted-taupe group-hover:text-white transition-colors duration-300" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="animate-item pt-8 border-t border-light-rose">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-taupe text-sm">
              © 2026 j'suis Aida. Tous droits réservés.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-muted-taupe hover:text-coral text-sm transition-colors duration-300"
              >
                Politique de confidentialité
              </a>
              <a
                href="#"
                className="text-muted-taupe hover:text-coral text-sm transition-colors duration-300"
              >
                Conditions générales de service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
