"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, User, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#about" },
  { name: "Services", href: "/#services" },
  { name: "Bridal", href: "/#bridal" },
  { name: "Spa", href: "/#spa" },
  { name: "Membership", href: "/#membership" },
  { name: "Gallery", href: "/#gallery" },
];

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname === "/book") {
    return null;
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
        isScrolled
          ? "py-3 bg-ivory/80 backdrop-blur-md border-b border-champagne/20 shadow-sm"
          : "py-6 bg-transparent"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="relative z-50 group">
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-burgundy tracking-wider uppercase">
            Aura
            <span className="block text-[10px] md:text-xs font-sans font-light tracking-[0.3em] text-champagne mt-1">
              Luxury Salon
            </span>
          </h1>
          <div className="absolute inset-0 bg-gradient-to-r from-champagne to-rose opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium tracking-wide text-charcoal hover:text-burgundy transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-champagne transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center space-x-6">
          <Link href="/search" className="text-charcoal hover:text-burgundy transition-colors">
            <Search className="w-5 h-5" />
          </Link>
          <Link href="/login" className="text-charcoal hover:text-burgundy transition-colors">
            <User className="w-5 h-5" />
          </Link>
          <Link
            href="/book"
            className="px-6 py-2.5 bg-burgundy text-ivory text-sm font-medium tracking-wide rounded-full hover:bg-rose transition-all duration-300 shadow-[0_0_15px_rgba(91,30,58,0.3)] hover:shadow-[0_0_25px_rgba(183,110,121,0.5)] transform hover:-translate-y-0.5"
          >
            Book Appointment
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden relative z-50 text-charcoal"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          opacity: mobileMenuOpen ? 1 : 0,
          pointerEvents: mobileMenuOpen ? "auto" : "none",
        }}
        className="fixed inset-0 bg-ivory/95 backdrop-blur-lg z-40 flex flex-col items-center justify-center space-y-8"
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl font-serif text-charcoal hover:text-burgundy transition-colors"
          >
            {link.name}
          </Link>
        ))}
        <Link
          href="/book"
          onClick={() => setMobileMenuOpen(false)}
          className="mt-8 px-8 py-3 bg-burgundy text-ivory text-lg font-medium rounded-full"
        >
          Book Appointment
        </Link>
      </motion.div>
    </motion.header>
  );
}
