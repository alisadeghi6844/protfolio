import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ExternalLink, Github, Code } from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  achievements: string[];
  githubUrl?: string;
  liveUrl?: string;
}

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: "Foulad Mobarakeh Employee Portal",
      description:
        "Comprehensive employee management system serving 20,000+ users",
      longDescription:
        "Led end-to-end development of a comprehensive employee management system for Foulad Mobarakeh Company. The portal handles employee profiles, time tracking, leave management, performance reviews, and internal communications. The system resulted in a 40% increase in employee engagement and a 25% reduction in HR administrative tasks.",
      image:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
      technologies: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Redux",
        "Socket.io",
      ],
      achievements: [
        "40% increase in employee engagement",
        "25% reduction in HR tasks",
        "Serving 20,000+ users",
      ],
    },
    {
      id: 2,
      title: "Irisa/Foulad Mobarakeh Call Center",
      description:
        "Scalable call center solution handling 10,000+ daily customer interactions",
      longDescription:
        "Architected and implemented a robust call center solution for Irisa Systems and Foulad Mobarakeh Company. The system includes call routing, customer information display, call recording, and analytics. This solution improved customer response times by 35% and increased first-call resolution rates by 28%.",
      image:
        "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=800&q=80",
      technologies: [
        "React",
        "Node.js",
        "WebRTC",
        "Redis",
        "PostgreSQL",
        "Docker",
      ],
      achievements: [
        "35% improvement in response times",
        "28% increase in first-call resolution",
        "Handling 10,000+ daily interactions",
      ],
    },
    {
      id: 3,
      title: "Gandom Company User Panel",
      description:
        "Intuitive admin panel increasing operational efficiency by 40%",
      longDescription:
        "Designed and developed an intuitive admin panel for Gandom Company that streamlines operations, inventory management, and customer data analysis. The panel features real-time analytics, customizable dashboards, and automated reporting. This solution increased operational efficiency by 40%.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      technologies: [
        "React",
        "TypeScript",
        "Next.js",
        "Chart.js",
        "Firebase",
        "Material UI",
      ],
      achievements: [
        "40% increase in operational efficiency",
        "Reduced training time by 60%",
        "Automated 75% of reporting tasks",
      ],
    },
    {
      id: 4,
      title: "Chitit Employment Website",
      description: "Dynamic job portal attracting 50,000+ monthly active users",
      longDescription:
        "Created a dynamic job portal for Chitit that connects job seekers with employers. The platform includes resume building tools, job matching algorithms, and employer dashboards. The site attracts over 50,000 monthly active users and has facilitated thousands of successful job placements.",
      image:
        "https://images.unsplash.com/photo-1568598035424-7070b67317d2?w=800&q=80",
      technologies: ["React", "Node.js", "Express", "MongoDB", "AWS", "Redux"],
      achievements: [
        "50,000+ monthly active users",
        "Thousands of successful job placements",
        "Reduced hiring time by 35%",
      ],
      githubUrl: "https://github.com/example/chitit",
      liveUrl: "https://example.com/chitit",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
    hover: {
      y: -10,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 10,
      },
    },
  };

  return (
    <section
      id="projects"
      className="py-20 px-4 md:px-8 lg:px-16 bg-background min-h-screen"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
            پروژه‌های برجسته
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            نمونه‌ای از پروژه‌های موفق که طراحی و توسعه داده‌ام، با تمرکز بر
            کارایی، مقیاس‌پذیری و تجربه کاربری عالی
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover="hover"
              className="h-full"
            >
              <Card className="h-full overflow-hidden border border-muted/20 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
                <div className="h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="bg-primary/10 hover:bg-primary/20"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <ul className="list-disc list-inside text-sm text-muted-foreground">
                    {project.achievements.map((achievement, index) => (
                      <li key={index}>{achievement}</li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Code className="mr-2 h-4 w-4" /> جزئیات بیشتر
                  </Button>
                  <div className="flex gap-2">
                    {project.githubUrl && (
                      <Button size="icon" variant="ghost" asChild>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    {project.liveUrl && (
                      <Button size="icon" variant="ghost" asChild>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Dialog
        open={!!selectedProject}
        onOpenChange={() => setSelectedProject(null)}
      >
        {selectedProject && (
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>{selectedProject.title}</DialogTitle>
              <DialogDescription>
                {selectedProject.description}
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4">
              <div className="mb-6 overflow-hidden rounded-md">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-2">توضیحات پروژه</h4>
                <p className="text-muted-foreground">
                  {selectedProject.longDescription}
                </p>
              </div>
              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-2">
                  تکنولوژی‌های استفاده شده
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, index) => (
                    <Badge key={index} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-2">دستاوردها</h4>
                <ul className="list-disc list-inside text-muted-foreground">
                  {selectedProject.achievements.map((achievement, index) => (
                    <li key={index}>{achievement}</li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-end gap-4">
                {selectedProject.githubUrl && (
                  <Button variant="outline" asChild>
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="mr-2 h-4 w-4" /> مشاهده کد
                    </a>
                  </Button>
                )}
                {selectedProject.liveUrl && (
                  <Button asChild>
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" /> مشاهده پروژه
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
};

export default ProjectsSection;
