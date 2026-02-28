
import Link from "next/link";
import { CalendarCheck, Phone, Mail, MapPin, Facebook, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-white p-1.5 rounded-lg">
                <CalendarCheck className="h-6 w-6 text-primary" />
              </div>
              <span className="font-headline text-2xl font-bold tracking-tight">Kulkarni Clinic</span>
            </Link>
            <p className="text-primary-foreground/80 leading-relaxed">
              Leading healthcare provider in Pune, dedicated to providing ethical, transparent, and patient-centric medical services since 2002.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-primary-foreground/80">
              <li><Link href="#" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="#services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="#doctor" className="hover:text-white transition-colors">About Dr. Kulkarni</Link></li>
              <li><Link href="#appointment" className="hover:text-white transition-colors">Book Appointment</Link></li>
              <li><Link href="#location" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6">Our Services</h4>
            <ul className="space-y-4 text-primary-foreground/80">
              <li><Link href="#" className="hover:text-white transition-colors">General Checkups</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Pediatric Care</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Heart Health</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Vaccinations</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Diabetes Management</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-6">Connect With Us</h4>
            <ul className="space-y-4 text-primary-foreground/80">
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span>info@kulkarniclinic.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-1" />
                <span>Silver Heights, Deccan, Pune, 411004</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/10 text-center text-primary-foreground/60 text-sm">
          <p>© {new Date().getFullYear()} Kulkarni Clinic Online. All Rights Reserved. Built with trust.</p>
        </div>
      </div>
    </footer>
  );
}
