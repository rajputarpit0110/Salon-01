"use client";

import { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/lib/data";
import { notFound } from "next/navigation";

export default function ServiceDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const service = servicesData[resolvedParams.id];

  if (!service) {
    notFound();
  }

  const Icon = service.icon;

  return (
    <div className="bg-ivory min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        {/* Breadcrumb & Back */}
        <div className="mb-8">
          <Link href="/#services" className="inline-flex items-center text-sm font-medium text-warm-gray hover:text-burgundy transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Services
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column: Visuals */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-champagne/20">
              <div 
                className="absolute inset-0 bg-cover bg-center" 
                style={{ backgroundImage: `url(${service.bannerImage})` }} 
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-40 mix-blend-multiply`} />
              
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-32 h-32 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                  <Icon className="w-16 h-16 text-white drop-shadow-lg" />
                </div>
              </div>
            </div>
            
            {/* Gallery Placeholder */}
            <div className="grid grid-cols-2 gap-4">
               <div className="h-32 rounded-2xl bg-gray-200 bg-[url('https://images.unsplash.com/photo-1521590832167-7bfc1748b565?q=80&w=600')] bg-cover bg-center shadow-md"></div>
               <div className="h-32 rounded-2xl bg-gray-200 bg-[url('https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600')] bg-cover bg-center shadow-md"></div>
            </div>
          </motion.div>

          {/* Right Column: Content & Pricing */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-6">
              {service.title}
            </h1>
            <p className="text-warm-gray text-lg leading-relaxed mb-10">
              {service.description} Elevate your experience with our premium, personalized treatments carefully curated to ensure you look and feel your absolute best.
            </p>

            <h3 className="text-2xl font-serif text-burgundy mb-6">Packages & Pricing</h3>
            <ul className="space-y-4 mb-10">
              {service.features.map((feature: any, idx: number) => (
                <li key={idx} className="flex items-center justify-between p-4 rounded-xl bg-white shadow-sm border border-champagne/10 hover:border-champagne/40 transition-colors">
                  <div className="flex items-center text-charcoal font-medium">
                    <CheckCircle2 className="w-5 h-5 text-champagne mr-3" />
                    {feature.name}
                  </div>
                  <span className="font-sans font-semibold text-rose">{feature.price}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-2xl font-serif text-burgundy mb-6">Frequently Asked Questions</h3>
            <div className="space-y-4 mb-12">
              {service.faqs.map((faq: any, idx: number) => (
                <div key={idx} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                  <h4 className="font-medium text-charcoal mb-2">{faq.q}</h4>
                  <p className="text-sm text-warm-gray">{faq.a}</p>
                </div>
              ))}
            </div>

            <Link href="/book" className="block w-full text-center px-8 py-5 bg-gradient-to-r from-burgundy to-rose text-white text-lg font-medium uppercase tracking-widest rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              Book Your Appointment
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
