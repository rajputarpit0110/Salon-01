"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { Crown, Sparkles } from "lucide-react";

export function Bridal() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scrollY1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const scrollY2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  // Mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const mouseXSpring = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const mouseYSpring = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const pX1 = useTransform(mouseXSpring, [-0.5, 0.5], [20, -20]);
  const pY1 = useTransform(mouseYSpring, [-0.5, 0.5], [20, -20]);
  
  const pX2 = useTransform(mouseXSpring, [-0.5, 0.5], [-30, 30]);
  const pY2 = useTransform(mouseYSpring, [-0.5, 0.5], [-30, 30]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    }
  };

  return (
    <section 
      ref={containerRef} 
      onMouseMove={handleMouseMove}
      className="py-32 bg-charcoal text-ivory relative overflow-hidden" 
      id="bridal"
    >
      {/* Dynamic Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-burgundy/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Content */}
          <div className="lg:w-1/2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 text-champagne mb-4">
                <Crown className="w-5 h-5" />
                <span className="text-sm font-bold tracking-[0.2em] uppercase">The Royal Treatment</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-6">
                Your Perfect <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-champagne to-rose">
                  Bridal Journey
                </span>
              </h2>
              <p className="text-warm-gray text-lg leading-relaxed max-w-xl mb-8">
                From pre-bridal preparations to your walk down the aisle, our expert team ensures you look and feel like royalty. Choose from our exclusive packages or let us customize your dream experience.
              </p>
              
              <ul className="space-y-4 mb-10">
                {["Gold Package", "Platinum VIP", "Royal Bridal", "Destination Bridal"].map((item, index) => (
                  <li key={item} className="flex items-center space-x-3 text-lg">
                    <span className="w-2 h-2 rounded-full bg-champagne" />
                    <span className="font-serif tracking-wide">{item}</span>
                  </li>
                ))}
              </ul>

              <button className="px-8 py-4 bg-gradient-to-r from-champagne to-rose text-charcoal font-medium tracking-wider uppercase rounded-full shadow-[0_0_20px_rgba(230,190,138,0.2)] hover:shadow-[0_0_30px_rgba(230,190,138,0.4)] transition-all duration-300 transform hover:-translate-y-1">
                Consult an Expert
              </button>
            </motion.div>
          </div>

          {/* Parallax Image Placeholders */}
          <div className="lg:w-1/2 relative h-[600px] w-full flex items-center justify-center">
            {/* Primary Image Placeholder */}
            <motion.div 
              style={{ y: scrollY1, x: pX1 }}
              className="absolute right-0 w-3/4 h-[500px] bg-gradient-to-br from-burgundy to-charcoal rounded-t-full border border-champagne/30 overflow-hidden shadow-2xl flex items-center justify-center z-10"
            >
               <motion.div style={{ y: pY1 }} className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1595055000551-87ab50882d41?q=80&w=800')] bg-cover bg-center opacity-40 mix-blend-overlay" />
               <Crown className="w-16 h-16 text-champagne/50" />
            </motion.div>
            
            {/* Secondary Image Placeholder */}
            <motion.div 
              style={{ y: scrollY2, x: pX2 }}
              className="absolute left-0 bottom-10 w-1/2 h-[300px] bg-gradient-to-tr from-rose to-burgundy rounded-b-full border border-champagne/30 overflow-hidden shadow-2xl flex items-center justify-center z-20"
            >
              <motion.div style={{ y: pY2 }} className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=800')] bg-cover bg-center opacity-40 mix-blend-overlay" />
              <Sparkles className="w-12 h-12 text-champagne/50" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
