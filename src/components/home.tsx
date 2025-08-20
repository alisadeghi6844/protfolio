import React from "react";
import { motion } from "framer-motion";
import HeroSection from "./HeroSection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import ExperienceSection from "./ExperienceSection";
import ContactSection from "./ContactSection";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-xl font-bold"
          >
            علی صادقی
          </motion.div>
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, staggerChildren: 0.1 }}
            className="flex space-x-6"
          >
            {["خانه", "مهارت‌ها", "پروژه‌ها", "تجربیات", "تماس"].map(
              (item, index) => (
                <motion.li
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="cursor-pointer hover:text-purple-400 transition-colors"
                >
                  {item}
                </motion.li>
              ),
            )}
          </motion.ul>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <section id="hero">
          <HeroSection />
        </section>

        <section id="skills">
          <SkillsSection />
        </section>

        <section id="projects">
          <ProjectsSection />
        </section>

        <section id="experience">
          <ExperienceSection />
        </section>

        <section id="contact">
          <ContactSection />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 py-8 border-t border-gray-800">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} علی صادقی. تمامی حقوق محفوظ است.
          </p>
          <div className="flex justify-center mt-4 space-x-4">
            {["GitHub", "LinkedIn", "Twitter"].map((platform, index) => (
              <a
                key={index}
                href="#"
                className="text-gray-400 hover:text-purple-400 transition-colors"
              >
                {platform}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
