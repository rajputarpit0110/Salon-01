"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory relative overflow-hidden pt-20 pb-10">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-burgundy/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <h2 className="text-3xl font-serif font-bold text-champagne tracking-wider uppercase">
                Aura
                <span className="block text-xs font-sans font-light tracking-[0.3em] text-ivory mt-1">
                  Luxury Salon
                </span>
              </h2>
            </Link>
            <p className="text-warm-gray text-sm leading-relaxed max-w-xs">
              Experience world-class salon, spa, skincare, and bridal services tailored for the modern woman. Elevate your beauty in an environment of pure luxury.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-warm-gray/30 flex items-center justify-center text-warm-gray hover:text-champagne hover:border-champagne transition-all duration-300">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-warm-gray/30 flex items-center justify-center text-warm-gray hover:text-champagne hover:border-champagne transition-all duration-300">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.325V1.325C24 .597 23.403 0 22.675 0z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-warm-gray/30 flex items-center justify-center text-warm-gray hover:text-champagne hover:border-champagne transition-all duration-300">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif tracking-wide mb-6 text-champagne">Quick Links</h3>
            <ul className="space-y-3">
              {["About Us", "Our Services", "Bridal Experience", "Membership VIP", "Gallery", "Contact"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-warm-gray hover:text-ivory transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-serif tracking-wide mb-6 text-champagne">Services</h3>
            <ul className="space-y-3">
              {["Hair Styling & Color", "Advanced Skincare", "Professional Makeup", "Luxury Nail Art", "Spa & Wellness", "Grooming"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-warm-gray hover:text-ivory transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-serif tracking-wide mb-6 text-champagne">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-warm-gray">
                <MapPin className="w-5 h-5 text-burgundy shrink-0" />
                <span>123 Luxury Avenue, Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-warm-gray">
                <Phone className="w-5 h-5 text-burgundy shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-warm-gray">
                <Mail className="w-5 h-5 text-burgundy shrink-0" />
                <span>hello@aurasalon.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-warm-gray/20 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-xs text-warm-gray mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Aura Luxury Salon. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link href="#" className="text-xs text-warm-gray hover:text-champagne transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-xs text-warm-gray hover:text-champagne transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
