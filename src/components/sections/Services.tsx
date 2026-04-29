"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { Scissors, Sparkles, Wand2, Palette, Flower2, Droplets } from "lucide-react";

const services = [
  {
    id: "hair",
    title: "Hair Styling & Care",
    description: "Premium haircuts, color transformations, keratin treatments, and extensions.",
    icon: Scissors,
    color: "from-champagne to-rose",
  },
  {
    id: "skin",
    title: "Advanced Skincare",
    description: "HydraFacials, anti-aging therapies, and organic skin polishing.",
    icon: Sparkles,
    color: "from-rose to-burgundy",
  },
  {
    id: "makeup",
    title: "Professional Makeup",
    description: "HD, airbrush, bridal, and high-fashion editorial makeup.",
    icon: Wand2,
    color: "from-burgundy to-charcoal",
  },
  {
    id: "nails",
    title: "Luxury Nails",
    description: "Gel extensions, nail art, and therapeutic manicures/pedicures.",
    icon: Palette,
    color: "from-charcoal to-champagne",
  },
  {
    id: "spa",
    title: "Spa & Wellness",
    description: "Aromatherapy, deep tissue massage, and holistic body treatments.",
    icon: Flower2,
    color: "from-champagne to-burgundy",
  },
  {
    id: "grooming",
    title: "Essential Grooming",
    description: "Painless waxing, threading, and custom lash extensions.",
    icon: Droplets,
    color: "from-rose to-champagne",
  },
];

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <section className="py-32 bg-ivory relative overflow-hidden" id="services">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-b from-champagne/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-gradient-to-t from-rose/10 to-transparent blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-serif font-bold text-burgundy mb-6"
          >
            Curated Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-warm-gray text-lg"
          >
            Indulge in our comprehensive range of premium beauty treatments designed to enhance your natural radiance.
          </motion.p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} variants={cardVariants} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCard({ service, variants }: any) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      variants={variants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ scale: 1.05 }}
      className="group relative bg-white rounded-2xl p-8 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_-15px_rgba(183,110,121,0.2)] transition-all duration-500 overflow-hidden border border-champagne/10 perspective-1000"
    >
      {/* Card Hover Gradient */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 bg-gradient-to-br ${service.color}`} style={{ transform: "translateZ(0px)" }} />
      
      <div className="relative z-10" style={{ transform: "translateZ(50px)" }}>
        <div className={`w-16 h-16 rounded-full mb-6 flex items-center justify-center bg-gradient-to-br ${service.color} text-white shadow-lg transform group-hover:rotate-12 transition-transform duration-500`}>
          <service.icon className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-serif font-semibold text-charcoal mb-4 group-hover:text-burgundy transition-colors">
          {service.title}
        </h3>
        <p className="text-warm-gray leading-relaxed mb-6">
          {service.description}
        </p>
        <Link href={`/services/${service.id}`} className="flex items-center text-sm font-medium text-champagne uppercase tracking-wider group-hover:text-rose transition-colors cursor-pointer w-fit mt-auto">
          Explore <span className="ml-2 transition-transform group-hover:translate-x-2">→</span>
        </Link>
      </div>
    </motion.div>
  );
}
