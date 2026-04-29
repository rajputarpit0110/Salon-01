"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, Environment } from "@react-three/drei";
import { Calendar as CalendarIcon, Clock, User, Sparkles as SparklesIcon, CheckCircle2, ChevronRight, ShieldCheck, MapPin, CreditCard, ArrowLeft } from "lucide-react";
import * as THREE from "three";
import Link from "next/link";

// Dummy Data for dropdowns
const categories = ["Hair Styling & Care", "Advanced Skincare", "Professional Makeup", "Luxury Nails", "Spa & Wellness", "Essential Grooming"];
const servicesMap: Record<string, { name: string, price: number, duration: string }[]> = {
  "Hair Styling & Care": [
    { name: "Signature Haircut", price: 85, duration: "60 min" },
    { name: "Balayage", price: 150, duration: "180 min" },
    { name: "Keratin Treatment", price: 250, duration: "120 min" },
  ],
  "Advanced Skincare": [
    { name: "HydraFacial", price: 199, duration: "45 min" },
    { name: "Anti-Aging Therapy", price: 250, duration: "60 min" },
  ],
  "Professional Makeup": [
    { name: "Bridal HD Makeup", price: 350, duration: "120 min" },
    { name: "Airbrush Finish", price: 400, duration: "120 min" },
  ],
  "Luxury Nails": [
    { name: "Gel Extensions", price: 85, duration: "90 min" },
    { name: "Luxury Pedicure", price: 65, duration: "60 min" },
  ],
  "Spa & Wellness": [
    { name: "Deep Tissue Massage", price: 120, duration: "60 min" },
    { name: "Aromatherapy", price: 110, duration: "60 min" },
  ],
  "Essential Grooming": [
    { name: "Full Body Waxing", price: 90, duration: "60 min" },
    { name: "Lash Extensions", price: 120, duration: "90 min" },
  ]
};
const stylists = ["No Preference", "Aria (Master Stylist)", "Elena (Skincare Specialist)", "Sophia (Bridal Expert)"];
const timeSlots = ["10:00 AM", "11:30 AM", "01:00 PM", "02:30 PM", "04:00 PM", "05:30 PM"];

function BookingHeroScene() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.005;
    }
  });

  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#FAF7F2" />
      <directionalLight position={[-10, -10, -5]} intensity={1} color="#B76E79" />
      <group ref={group}>
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <mesh position={[4, 2, -2]}>
            <octahedronGeometry args={[1]} />
            <MeshDistortMaterial color="#E6BE8A" envMapIntensity={2} metalness={1} roughness={0.1} distort={0.2} speed={2} />
          </mesh>
        </Float>
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
          <mesh position={[-5, 0, -3]}>
            <sphereGeometry args={[1.5, 32, 32]} />
            <MeshDistortMaterial color="#B76E79" envMapIntensity={1.5} metalness={0.8} roughness={0.2} distort={0.5} speed={1} />
          </mesh>
        </Float>
        <Sparkles count={50} scale={15} size={2} color="#E6BE8A" opacity={0.5} />
      </group>
      <Environment preset="city" />
    </>
  );
}

function BookingHero3D() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <Canvas camera={{ position: [0, 0, 8] }}>
        <BookingHeroScene />
      </Canvas>
      {/* Dark gradient overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/20 to-charcoal"></div>
    </div>
  );
}

export default function BookAppointmentPage() {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState(categories[0]);
  const [service, setService] = useState<{name: string, price: number, duration: string} | null>(null);
  const [stylist, setStylist] = useState(stylists[0]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", notes: "" });
  const [isSuccess, setIsSuccess] = useState(false);

  const availableServices = servicesMap[category] || [];

  const handleNext = () => setStep(s => Math.min(s + 1, 3));
  const handlePrev = () => setStep(s => Math.max(s - 1, 1));
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  const tax = service ? service.price * 0.1 : 0;
  const total = service ? service.price + tax : 0;

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center pt-20 px-4 relative overflow-hidden">
        <BookingHero3D />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 md:p-16 rounded-3xl shadow-2xl max-w-2xl text-center relative z-10 border border-champagne/20"
        >
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}
            className="w-24 h-24 bg-gradient-to-br from-champagne to-rose rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg"
          >
            <CheckCircle2 className="w-12 h-12 text-white" />
          </motion.div>
          <h2 className="text-4xl font-serif font-bold text-burgundy mb-4">Booking Confirmed!</h2>
          <p className="text-warm-gray text-lg mb-8">
            Thank you, {formData.name || "Beautiful"}. Your luxury experience at Aura is reserved. We've sent a confirmation and calendar sync link to your email.
          </p>
          <div className="bg-ivory rounded-2xl p-6 text-left mb-8 border border-gray-100">
            <h3 className="font-semibold text-charcoal mb-4 border-b border-gray-200 pb-2">Appointment Details</h3>
            <p className="flex justify-between mb-2"><span className="text-warm-gray">Service:</span> <span className="font-medium text-charcoal">{service?.name}</span></p>
            <p className="flex justify-between mb-2"><span className="text-warm-gray">Date & Time:</span> <span className="font-medium text-charcoal">{date} at {time}</span></p>
            <p className="flex justify-between"><span className="text-warm-gray">Stylist:</span> <span className="font-medium text-charcoal">{stylist}</span></p>
          </div>
          <button onClick={() => window.location.href = "/"} className="px-8 py-4 bg-charcoal text-white rounded-full font-medium tracking-wide hover:bg-burgundy transition-colors shadow-lg">
            Return to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory pb-20 relative">
      {/* Hero Section */}
      <div className="relative w-full h-[500px] md:h-[600px] bg-charcoal text-white overflow-hidden z-0 rounded-b-[3rem] md:rounded-b-[4rem] shadow-2xl">
        <BookingHero3D />
        
        {/* Back Button */}
        <div className="absolute top-6 left-6 md:top-10 md:left-12 z-50">
          <Link href="/" className="inline-flex items-center text-sm md:text-base font-medium text-white hover:text-champagne transition-colors bg-black/30 hover:bg-black/50 px-5 py-2.5 rounded-full backdrop-blur-md border border-white/20 shadow-lg">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
          </Link>
        </div>

        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6 z-10 mt-10">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4 drop-shadow-2xl">
            Reserve Your Luxury Experience
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-base md:text-lg text-nude/90 max-w-2xl drop-shadow-md px-4">
            Book personalized salon, spa, skincare, or bridal services with our certified beauty experts.
          </motion.p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 md:px-12 relative z-20 -mt-16 md:-mt-24">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Main Form Area */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-champagne/20">
              
              {/* Progress Steps */}
              <div className="flex items-center justify-between mb-12 relative">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-100 -z-10 rounded-full"></div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-champagne to-rose -z-10 rounded-full transition-all duration-500" style={{ width: `${(step - 1) * 50}%` }}></div>
                
                {[1, 2, 3].map(i => (
                  <div key={i} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${step >= i ? 'bg-burgundy text-white shadow-lg' : 'bg-white border-2 border-gray-200 text-gray-400'}`}>
                    {i}
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                    <h2 className="text-2xl font-serif font-bold text-burgundy mb-6 flex items-center"><SparklesIcon className="w-6 h-6 mr-3 text-champagne" /> Choose Your Treatment</h2>
                    
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-warm-gray mb-2">Category</label>
                      <select 
                        className="w-full p-4 rounded-xl border border-gray-200 focus:border-champagne focus:ring-2 focus:ring-champagne/20 outline-none transition-all appearance-none bg-white text-charcoal font-medium"
                        value={category} onChange={(e) => { setCategory(e.target.value); setService(null); }}
                      >
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>

                    <div className="mb-8">
                      <label className="block text-sm font-medium text-warm-gray mb-4">Specific Service</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {availableServices.map((s) => (
                          <div 
                            key={s.name} 
                            onClick={() => setService(s)}
                            className={`p-5 rounded-xl border-2 cursor-pointer transition-all duration-300 ${service?.name === s.name ? 'border-rose bg-rose/5 shadow-md' : 'border-gray-100 hover:border-champagne/50 hover:shadow-sm'}`}
                          >
                            <h4 className="font-semibold text-charcoal">{s.name}</h4>
                            <div className="flex justify-between items-center mt-2 text-sm text-warm-gray">
                              <span>{s.duration}</span>
                              <span className="font-bold text-burgundy">${s.price}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button 
                      disabled={!service} 
                      onClick={handleNext} 
                      className="w-full py-4 bg-charcoal text-white rounded-full font-medium flex items-center justify-center hover:bg-burgundy transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                      Continue to Date & Time <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                    <h2 className="text-2xl font-serif font-bold text-burgundy mb-6 flex items-center"><CalendarIcon className="w-6 h-6 mr-3 text-champagne" /> Schedule Appointment</h2>
                    
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-warm-gray mb-2">Preferred Stylist / Beautician</label>
                      <select 
                        className="w-full p-4 rounded-xl border border-gray-200 focus:border-champagne outline-none text-charcoal font-medium bg-white"
                        value={stylist} onChange={(e) => setStylist(e.target.value)}
                      >
                        {stylists.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div>
                        <label className="block text-sm font-medium text-warm-gray mb-2">Select Date</label>
                        <input 
                          type="date" 
                          className="w-full p-4 rounded-xl border border-gray-200 focus:border-champagne outline-none text-charcoal font-medium"
                          value={date} onChange={(e) => setDate(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-warm-gray mb-2">Select Time</label>
                        <select 
                          className="w-full p-4 rounded-xl border border-gray-200 focus:border-champagne outline-none text-charcoal font-medium bg-white"
                          value={time} onChange={(e) => setTime(e.target.value)}
                        >
                          <option value="" disabled>Choose a time slot</option>
                          {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <button onClick={handlePrev} className="w-full sm:w-1/3 py-4 border border-gray-200 text-charcoal rounded-full font-medium hover:bg-gray-50 transition-all">Back</button>
                      <button 
                        disabled={!date || !time} 
                        onClick={handleNext} 
                        className="w-full sm:w-2/3 py-4 bg-charcoal text-white rounded-full font-medium flex items-center justify-center hover:bg-burgundy transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                      >
                        Continue to Details <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="step3" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                    <h2 className="text-2xl font-serif font-bold text-burgundy mb-6 flex items-center"><User className="w-6 h-6 mr-3 text-champagne" /> Your Details & Payment</h2>
                    
                    <form onSubmit={handleSubmit}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <input type="text" placeholder="Full Name" required className="p-4 rounded-xl border border-gray-200 focus:border-champagne outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                        <input type="tel" placeholder="Phone Number" required className="p-4 rounded-xl border border-gray-200 focus:border-champagne outline-none" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                      </div>
                      <input type="email" placeholder="Email Address" required className="w-full p-4 rounded-xl border border-gray-200 focus:border-champagne outline-none mb-4" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                      <textarea placeholder="Special Requests / Notes" rows={3} className="w-full p-4 rounded-xl border border-gray-200 focus:border-champagne outline-none mb-8 resize-none" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />

                      <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-8">
                        <div className="flex items-center text-charcoal font-semibold mb-4"><CreditCard className="w-5 h-5 mr-3 text-warm-gray" /> Secure Payment (Deposit)</div>
                        <p className="text-sm text-warm-gray mb-4">A 20% deposit is required to secure your appointment. The rest is paid at the salon.</p>
                        {/* Dummy Credit Card UI */}
                        <div className="space-y-4 opacity-70 pointer-events-none">
                          <input type="text" placeholder="Card Number" className="w-full p-3 rounded-lg border border-gray-300" readOnly />
                          <div className="flex gap-4">
                            <input type="text" placeholder="MM/YY" className="w-1/2 p-3 rounded-lg border border-gray-300" readOnly />
                            <input type="text" placeholder="CVC" className="w-1/2 p-3 rounded-lg border border-gray-300" readOnly />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 mt-8">
                        <button type="button" onClick={handlePrev} className="w-full sm:w-1/3 py-4 border border-gray-200 text-charcoal rounded-full font-medium hover:bg-gray-50 transition-all">Back</button>
                        <button type="submit" className="w-full sm:w-2/3 py-4 bg-gradient-to-r from-burgundy to-rose text-white rounded-full font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all flex items-center justify-center">
                          Confirm & Pay <span className="font-bold ml-2">${(total * 0.2).toFixed(2)}</span>
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Sidebar / Summary */}
          <div className="w-full lg:w-1/3 space-y-6">
            {/* Booking Summary */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-champagne/20 sticky top-32">
              <h3 className="text-xl font-serif font-bold text-charcoal mb-6 pb-4 border-b border-gray-100">Booking Summary</h3>
              
              {!service ? (
                <p className="text-warm-gray text-center py-10">Select a service to view details.</p>
              ) : (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-charcoal">{service.name}</h4>
                    <p className="text-sm text-warm-gray">{category}</p>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm py-2 border-t border-gray-50">
                    <span className="text-warm-gray flex items-center"><Clock className="w-4 h-4 mr-2" /> Duration</span>
                    <span className="font-medium text-charcoal">{service.duration}</span>
                  </div>
                  
                  {(date && time) && (
                    <div className="flex justify-between items-center text-sm py-2 border-t border-gray-50">
                      <span className="text-warm-gray flex items-center"><CalendarIcon className="w-4 h-4 mr-2" /> Date</span>
                      <span className="font-medium text-charcoal text-right">{date}<br/>{time}</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-sm py-2 border-t border-gray-50">
                    <span className="text-warm-gray flex items-center"><User className="w-4 h-4 mr-2" /> Stylist</span>
                    <span className="font-medium text-charcoal truncate ml-4">{stylist}</span>
                  </div>

                  <div className="pt-4 mt-4 border-t border-gray-100 space-y-2">
                    <div className="flex justify-between text-warm-gray">
                      <span>Subtotal</span>
                      <span>${service.price.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-warm-gray">
                      <span>Taxes & Fees</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold text-burgundy pt-2 mt-2 border-t border-gray-200">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Trust Elements */}
            <div className="bg-gradient-to-br from-champagne/10 to-rose/5 rounded-3xl p-6 border border-champagne/20">
               <ul className="space-y-4">
                 <li className="flex items-center text-sm text-charcoal font-medium">
                   <ShieldCheck className="w-5 h-5 mr-3 text-rose" /> Secure Booking Guarantee
                 </li>
                 <li className="flex items-center text-sm text-charcoal font-medium">
                   <SparklesIcon className="w-5 h-5 mr-3 text-champagne" /> Certified Beauty Experts
                 </li>
                 <li className="flex items-center text-sm text-charcoal font-medium">
                   <MapPin className="w-5 h-5 mr-3 text-burgundy" /> Prime Luxury Location
                 </li>
               </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
