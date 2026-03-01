"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, CalendarCheck } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Services", href: "#services" },
    { name: "Dr. Kulkarni", href: "#doctor" },
    { name: "Location", href: "#location" },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500 ease-in-out",
        isScrolled 
          ? "bg-white/90 backdrop-blur-md border-b py-2 shadow-sm" 
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className={cn(
                "p-2 rounded-xl transition-colors duration-500",
                isScrolled ? "bg-primary text-white" : "bg-white text-primary"
              )}>
                <CalendarCheck className="h-6 w-6" />
              </div>
              <span className={cn(
                "font-headline text-xl font-black tracking-tighter transition-colors duration-500",
                isScrolled ? "text-primary" : "text-white"
              )}>
                Kulkarni Clinic
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "text-sm font-bold uppercase tracking-widest transition-colors hover:text-primary",
                    isScrolled ? "text-foreground" : "text-white/80 hover:text-white"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Button asChild variant={isScrolled ? "default" : "secondary"} className="font-black px-8 rounded-full shadow-lg hover:scale-105 transition-transform">
                <Link href="#appointment">
                  Book Now
                </Link>
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "p-2 rounded-full transition-colors",
                isScrolled ? "text-primary hover:bg-muted" : "text-white hover:bg-white/10"
              )}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={cn(
        "md:hidden transition-all duration-500 overflow-hidden bg-white border-b shadow-2xl",
        isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="px-4 pt-4 pb-8 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-4 rounded-2xl text-lg font-black text-foreground hover:bg-primary/5 hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-6">
            <Button asChild className="w-full h-16 rounded-2xl text-lg font-black" variant="default">
              <Link href="#appointment" onClick={() => setIsOpen(false)}>
                Book Appointment
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
