"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, Sparkles, Lightformer } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";
import Link from "next/link";

function FloatingOrbs() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      // Base rotation
      group.current.rotation.y += 0.005;
      
      // Interactive mouse-based parallax rotation
      const targetX = (state.pointer.x * Math.PI) / 4;
      const targetY = (state.pointer.y * Math.PI) / 4;
      
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -targetY, 0.05);
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetX, 0.05);
    }
  });

  return (
    <group ref={group}>
      {/* Central big orb simulating a premium object */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[0, 0, -2]}>
          <sphereGeometry args={[2, 64, 64]} />
          <MeshDistortMaterial
            color="#E6BE8A"
            envMapIntensity={1.5}
            clearcoat={1}
            clearcoatRoughness={0.1}
            metalness={0.8}
            roughness={0.2}
            distort={0.4}
            speed={1.5}
          />
        </mesh>
      </Float>

      {/* Floating secondary objects */}
      <Float speed={3} rotationIntensity={2} floatIntensity={2}>
        <mesh position={[3, 2, -1]}>
          <octahedronGeometry args={[0.5]} />
          <meshStandardMaterial color="#B76E79" metalness={1} roughness={0.1} />
        </mesh>
      </Float>
      
      <Float speed={1.5} rotationIntensity={1} floatIntensity={3}>
        <mesh position={[-4, -1, 0]}>
          <torusGeometry args={[0.6, 0.2, 16, 32]} />
          <meshStandardMaterial color="#5B1E3A" metalness={0.8} roughness={0.3} />
        </mesh>
      </Float>
      
      {/* Luxury particles */}
      <Sparkles count={100} scale={12} size={2} speed={0.4} color="#E6BE8A" opacity={0.5} />
    </group>
  );
}

export function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-charcoal">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} color="#FAF7F2" />
          <directionalLight position={[-10, -10, -5]} intensity={1} color="#B76E79" />
          <FloatingOrbs />
          <Environment preset="city">
            <Lightformer intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={[10, 2, 1]} />
            <Lightformer intensity={2} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={[20, 2, 1]} />
          </Environment>
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 w-full h-full flex flex-col justify-center items-center text-center px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-ivory mb-6 leading-tight drop-shadow-2xl">
            Luxury Beauty <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-champagne via-rose to-champagne">
              Beyond Imagination
            </span>
          </h1>
          <p className="text-lg md:text-xl text-nude/90 font-light max-w-2xl mx-auto mb-10 drop-shadow-md">
            Experience world-class salon, spa, skincare, and bridal services tailored for the modern woman.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/book" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-burgundy to-rose text-ivory text-sm md:text-base font-medium tracking-wider uppercase rounded-full shadow-[0_0_20px_rgba(183,110,121,0.4)] hover:shadow-[0_0_30px_rgba(183,110,121,0.6)] transition-all duration-300 w-full"
              >
                Book Appointment
              </motion.button>
            </Link>
            <Link href="/#services" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent border border-champagne text-champagne text-sm md:text-base font-medium tracking-wider uppercase rounded-full hover:bg-champagne/10 transition-all duration-300 w-full backdrop-blur-sm"
              >
                Explore Services
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-champagne mb-3">Scroll</span>
          <div className="w-[1px] h-12 bg-champagne/30 relative overflow-hidden">
            <motion.div
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute inset-0 w-full h-1/2 bg-champagne"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
