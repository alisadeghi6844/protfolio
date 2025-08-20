import React from "react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, Calendar, ChevronRight } from "lucide-react";

interface Experience {
  id: number;
  company: string;
  position: string;
  duration: string;
  location: string;
  logo: string;
  achievements: string[];
  technologies: string[];
}

const experiences: Experience[] = [
  {
    id: 1,
    company: "IRISA Systems Engineering and Automation International",
    position: "Senior Full-Stack Developer",
    duration: "October 2022 - Present",
    location: "Isfahan, Iran",
    logo: "https://api.dicebear.com/7.x/avataaars/svg?seed=irisa",
    achievements: [
      "Spearheaded the development of a high-traffic employee portal for Foulad Mobarakeh Company, resulting in a 40% increase in employee engagement and a 25% reduction in HR administrative tasks.",
      "Architected and implemented a robust call center solution, improving customer response times by 35% and increasing first-call resolution rates by 28%.",
      "Led a team of 5 developers, implementing Agile methodologies that increased project delivery efficiency by 30%.",
      "Optimized application performance, achieving a 50% reduction in load times and a 99.9% uptime for critical systems.",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.io",
      "Redux",
    ],
  },
  {
    id: 2,
    company: "Arad Holding",
    position: "Senior React Developer",
    duration: "August 2021 - September 2022",
    location: "Isfahan, Iran",
    logo: "https://api.dicebear.com/7.x/avataaars/svg?seed=arad",
    achievements: [
      "Redesigned and developed the company's commercial website, resulting in a 60% increase in user engagement and a 45% improvement in conversion rates.",
      "Implemented advanced React patterns and best practices, reducing codebase complexity by 40% and improving maintainability.",
      "Integrated RESTful APIs and implemented real-time features using Socket.io, enhancing user experience and data accuracy.",
    ],
    technologies: ["React", "TypeScript", "RESTful API", "Socket.io", "CSS3"],
  },
  {
    id: 3,
    company: "Saiman Digital Co.",
    position: "React Developer",
    duration: "July 2021 - February 2022",
    location: "Tabriz, East Azerbaijan, Iran",
    logo: "https://api.dicebear.com/7.x/avataaars/svg?seed=saiman",
    achievements: [
      "Designed and developed the frontend for Saiman Digital's online store from scratch, resulting in a 75% increase in online sales within the first quarter post-launch.",
      "Implemented responsive design principles, ensuring seamless user experience across all devices and increasing mobile traffic by 50%.",
      "Collaborated with UX/UI designers to create intuitive user interfaces, reducing bounce rates by 30% and increasing average session duration by 2 minutes.",
    ],
    technologies: ["React", "JavaScript", "HTML5", "CSS3", "Responsive Design"],
  },
];

const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-20 bg-black text-white min-h-screen flex flex-col justify-center"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
            تجربیات حرفه‌ای
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            سابقه کاری و دستاوردهای من در شرکت‌های مختلف
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full"></div>

          {/* Experience items */}
          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-6 h-6 rounded-full bg-blue-500 border-4 border-black z-10"></div>

                {/* Content */}
                <div className="w-full md:w-1/2 px-4 md:px-12">
                  <Card className="overflow-hidden border-none bg-gray-900/50 backdrop-blur-sm hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-800 flex items-center justify-center mr-4">
                          <img
                            src={exp.logo}
                            alt={exp.company}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">
                            {exp.position}
                          </h3>
                          <p className="text-blue-400">{exp.company}</p>
                        </div>
                      </div>

                      <div className="flex items-center mb-4 text-sm text-gray-400">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>{exp.duration}</span>
                        <span className="mx-2">•</span>
                        <Briefcase className="w-4 h-4 mr-2" />
                        <span>{exp.location}</span>
                      </div>

                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-300 mb-2">
                          دستاوردها:
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, i) => (
                            <motion.li
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.3, delay: i * 0.1 }}
                              viewport={{ once: true }}
                              className="flex items-start text-sm text-gray-400"
                            >
                              <ChevronRight className="w-4 h-4 text-blue-500 mt-1 mr-2 flex-shrink-0" />
                              <span>{achievement}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, i) => (
                          <Badge
                            key={i}
                            variant="outline"
                            className="bg-gray-800 text-blue-400 border-blue-500/30"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Empty space for the other side */}
                <div className="w-full md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
