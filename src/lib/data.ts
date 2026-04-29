import { Scissors, Sparkles, Wand2, Palette, Flower2, Droplets } from "lucide-react";

export const servicesData: Record<string, any> = {
  hair: {
    title: "Hair Styling & Care",
    description: "Premium haircuts, color transformations, keratin treatments, and extensions.",
    icon: Scissors,
    color: "from-champagne to-rose",
    bannerImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1600",
    features: [
      { name: "Precision Haircuts", price: "From $85" },
      { name: "Balayage & Color", price: "From $150" },
      { name: "Keratin Smoothing", price: "From $250" },
      { name: "Luxury Extensions", price: "Consultation" },
      { name: "Bridal Styling", price: "From $120" },
    ],
    faqs: [
      { q: "How long does a balayage take?", a: "Typically 3 to 4 hours depending on your hair length and desired lightness." },
      { q: "Do you use organic color?", a: "Yes, we offer premium ammonia-free and organic hair color options." }
    ]
  },
  skin: {
    title: "Advanced Skincare",
    description: "HydraFacials, anti-aging therapies, and organic skin polishing.",
    icon: Sparkles,
    color: "from-rose to-burgundy",
    bannerImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1600",
    features: [
      { name: "Signature HydraFacial", price: "$199" },
      { name: "Anti-Aging Therapy", price: "$250" },
      { name: "Organic Skin Polishing", price: "$150" },
      { name: "Acne Clearing Treatment", price: "$180" },
    ],
    faqs: [
      { q: "Is the HydraFacial suitable for sensitive skin?", a: "Absolutely. It's gentle, non-invasive, and highly effective for all skin types." }
    ]
  },
  makeup: {
    title: "Professional Makeup",
    description: "HD, airbrush, bridal, and high-fashion editorial makeup.",
    icon: Wand2,
    color: "from-burgundy to-charcoal",
    bannerImage: "https://images.unsplash.com/photo-1512496015851-a1dc8a477d74?q=80&w=1600",
    features: [
      { name: "Bridal HD Makeup", price: "From $350" },
      { name: "Airbrush Finish", price: "From $400" },
      { name: "Party / Evening Look", price: "From $150" },
      { name: "Editorial & Fashion", price: "Consultation" },
    ],
    faqs: [
      { q: "Do you offer makeup trials?", a: "Yes, we highly recommend booking a trial for bridal makeup." }
    ]
  },
  nails: {
    title: "Luxury Nails",
    description: "Gel extensions, nail art, and therapeutic manicures/pedicures.",
    icon: Palette,
    color: "from-charcoal to-champagne",
    bannerImage: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1600",
    features: [
      { name: "Spa Manicure", price: "$45" },
      { name: "Luxury Pedicure", price: "$65" },
      { name: "Gel Extensions", price: "From $85" },
      { name: "Custom Nail Art", price: "From $20" },
    ],
    faqs: [
      { q: "How long do gel extensions last?", a: "With proper care, our gel extensions last 3-4 weeks." }
    ]
  },
  spa: {
    title: "Spa & Wellness",
    description: "Aromatherapy, deep tissue massage, and holistic body treatments.",
    icon: Flower2,
    color: "from-champagne to-burgundy",
    bannerImage: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1600",
    features: [
      { name: "Deep Tissue Massage", price: "$120 / hr" },
      { name: "Aromatherapy", price: "$110 / hr" },
      { name: "Hot Stone Therapy", price: "$140 / hr" },
      { name: "Body Detox Wrap", price: "$150" },
    ],
    faqs: [
      { q: "Do you have couple's rooms?", a: "Yes, we offer luxurious suites for couples massages." }
    ]
  },
  grooming: {
    title: "Essential Grooming",
    description: "Painless waxing, threading, and custom lash extensions.",
    icon: Droplets,
    color: "from-rose to-champagne",
    bannerImage: "https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?q=80&w=1600",
    features: [
      { name: "Full Body Waxing", price: "From $90" },
      { name: "Brow Shaping & Tint", price: "$45" },
      { name: "Lash Extensions", price: "From $120" },
      { name: "Lash Lift", price: "$85" },
    ],
    faqs: [
      { q: "What kind of wax do you use?", a: "We use premium hard wax formulated for sensitive skin." }
    ]
  }
};
