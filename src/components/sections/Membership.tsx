"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Star, Check } from "lucide-react";

const tiers = [
  {
    name: "Silver",
    price: "$99/mo",
    color: "from-gray-300 to-gray-500",
    features: ["1 Haircut & Style per month", "1 Basic Manicure", "10% off retail products", "Priority booking"],
  },
  {
    name: "Gold",
    price: "$199/mo",
    color: "from-champagne to-yellow-600",
    features: ["Unlimited Blowouts", "1 Premium Facial per month", "20% off all services", "VIP Lounge access", "Free birthday service"],
    popular: true,
  },
  {
    name: "Platinum VIP",
    price: "$399/mo",
    color: "from-purple-300 to-burgundy",
    features: ["All Gold benefits", "Unlimited Hair & Nail services", "1 Advanced Skincare session", "Dedicated stylist", "Complimentary champagne"],
  },
];

export function Membership() {
  return (
    <section className="py-32 bg-ivory relative" id="membership">
      <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-serif font-bold text-burgundy mb-6"
        >
          Exclusive Memberships
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-warm-gray text-lg max-w-2xl mx-auto mb-20"
        >
          Elevate your beauty routine with our VIP memberships. Enjoy exclusive rewards, priority access, and unparalleled luxury.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <MembershipCard key={tier.name} tier={tier} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MembershipCard({ tier, index }: any) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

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
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.8 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative bg-white rounded-3xl p-8 border ${tier.popular ? 'border-champagne shadow-2xl scale-105 z-10' : 'border-gray-100 shadow-xl'} flex flex-col perspective-1000`}
    >
      {tier.popular && (
        <div style={{ transform: "translateZ(30px)" }} className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-champagne to-rose text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest flex items-center shadow-lg">
          <Star className="w-3 h-3 mr-1" /> Most Popular
        </div>
      )}
      
      <div style={{ transform: "translateZ(40px)" }} className={`w-20 h-20 mx-auto rounded-full mb-6 bg-gradient-to-br ${tier.color} flex items-center justify-center text-white shadow-lg`}>
        <CrownIcon tier={tier.name} />
      </div>
      
      <h3 style={{ transform: "translateZ(20px)" }} className="text-2xl font-serif font-bold text-charcoal mb-2">{tier.name}</h3>
      <div style={{ transform: "translateZ(20px)" }} className="text-3xl font-sans font-bold text-burgundy mb-8">{tier.price}</div>
      
      <ul style={{ transform: "translateZ(10px)" }} className="text-left space-y-4 mb-10 flex-grow">
        {tier.features.map((feature: string) => (
          <li key={feature} className="flex items-start text-warm-gray">
            <Check className="w-5 h-5 text-champagne shrink-0 mr-3 mt-0.5" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      
      <button style={{ transform: "translateZ(20px)" }} className={`w-full py-4 rounded-full font-medium tracking-wide transition-all ${tier.popular ? 'bg-burgundy text-white hover:bg-rose shadow-lg' : 'bg-gray-100 text-charcoal hover:bg-gray-200'}`}>
        Join {tier.name}
      </button>
    </motion.div>
  );
}

function CrownIcon({ tier }: { tier: string }) {
  // Simple icon selector based on tier
  return <Star className="w-8 h-8" />;
}
