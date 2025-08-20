import React from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

interface HeroSectionProps {
  name?: string;
  title?: string;
  introduction?: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  name = "علی صادقی",
  title = "توسعه دهنده ارشد فول استک",
  introduction = "توسعه دهنده خلاق و نتیجه محور با بیش از ۴ سال تجربه در طراحی و پیاده سازی برنامه های وب پیشرفته. تخصص اثبات شده در React، Node.js و فناوری های مرتبط، با سابقه موفق در ارائه راه حل های مقیاس پذیر و با کارایی بالا برای شرکت های پیشرو در صنعت.",
}) => {
  // Particle animation configuration
  const particleCount = 50;
  const particles = Array.from({ length: particleCount });

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black text-white">
      {/* Particle background */}
      <div className="absolute inset-0 z-0">
        {particles.map((_, index) => (
          <motion.div
            key={index}
            className="absolute rounded-full bg-blue-500/20"
            style={{
              width: Math.random() * 6 + 2,
              height: Math.random() * 6 + 2,
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
            }}
            animate={{
              x: [Math.random() * 100 + "%", Math.random() * 100 + "%"],
              y: [Math.random() * 100 + "%", Math.random() * 100 + "%"],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: Math.random() * 10 + 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-blue-500/30 shadow-lg shadow-blue-500/20"
          >
            <img
              src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80"
              alt="علی صادقی"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center md:text-right max-w-xl"
            dir="rtl"
          >
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 text-transparent bg-clip-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              {name}
            </motion.h1>
            <motion.h2
              className="text-xl md:text-2xl text-blue-300 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              {title}
            </motion.h2>
            <motion.p
              className="text-gray-300 text-lg leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              {introduction}
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        onClick={() => {
          window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth",
          });
        }}
      >
        <ArrowDown className="w-8 h-8 text-blue-400" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
