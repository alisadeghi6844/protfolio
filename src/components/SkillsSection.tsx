import React from "react";
import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Skill {
  name: string;
  proficiency: number;
  years: number;
  icon: string;
}

interface SkillCategory {
  name: string;
  skills: Skill[];
}

const SkillsSection = () => {
  const skillCategories: SkillCategory[] = [
    {
      name: "Frontend",
      skills: [
        { name: "React", proficiency: 95, years: 4, icon: "⚛️" },
        { name: "TypeScript", proficiency: 90, years: 3, icon: "📘" },
        { name: "Next.js", proficiency: 85, years: 2, icon: "▲" },
        { name: "Redux", proficiency: 90, years: 3, icon: "🔄" },
        { name: "React Native", proficiency: 80, years: 2, icon: "📱" },
        { name: "HTML/CSS", proficiency: 95, years: 4, icon: "🎨" },
      ],
    },
    {
      name: "Backend",
      skills: [
        { name: "Node.js", proficiency: 90, years: 4, icon: "🟢" },
        { name: "Express.js", proficiency: 85, years: 3, icon: "🚂" },
        { name: "RESTful APIs", proficiency: 95, years: 4, icon: "🔌" },
        { name: "SQL", proficiency: 80, years: 3, icon: "🗄️" },
        { name: "NoSQL", proficiency: 85, years: 3, icon: "📊" },
        { name: "Socket.io", proficiency: 75, years: 2, icon: "🔄" },
      ],
    },
    {
      name: "Tools",
      skills: [
        { name: "Git", proficiency: 90, years: 4, icon: "🔀" },
        { name: "CI/CD", proficiency: 80, years: 2, icon: "🔄" },
        { name: "Docker", proficiency: 75, years: 2, icon: "🐳" },
        { name: "Agile/Scrum", proficiency: 85, years: 3, icon: "📋" },
        { name: "Jest", proficiency: 80, years: 2, icon: "🧪" },
        { name: "Webpack", proficiency: 75, years: 2, icon: "📦" },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const iconVariants = {
    hover: {
      scale: 1.2,
      rotate: 360,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      id="skills"
      className="py-20 bg-background text-foreground min-h-screen flex flex-col justify-center"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">مهارت‌های تخصصی</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            بیش از ۴ سال تجربه در توسعه وب با تمرکز بر فناوری‌های مدرن و کارآمد
          </p>
        </motion.div>

        <Tabs defaultValue="Frontend" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="grid grid-cols-3 w-full max-w-md">
              {skillCategories.map((category) => (
                <TabsTrigger key={category.name} value={category.name}>
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {skillCategories.map((category) => (
            <TabsContent key={category.name} value={category.name}>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {category.skills.map((skill) => (
                  <motion.div key={skill.name} variants={itemVariants}>
                    <Card className="overflow-hidden border border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center">
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <motion.div
                                    className="text-3xl mr-3 bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center"
                                    variants={iconVariants}
                                    whileHover="hover"
                                  >
                                    {skill.icon}
                                  </motion.div>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>{skill.years} سال تجربه</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                            <div>
                              <h3 className="text-lg font-semibold">
                                {skill.name}
                              </h3>
                              <Badge variant="secondary" className="mt-1">
                                {skill.years} سال تجربه
                              </Badge>
                            </div>
                          </div>
                          <span className="text-lg font-bold">
                            {skill.proficiency}%
                          </span>
                        </div>
                        <Progress value={skill.proficiency} className="h-2" />
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <h3 className="text-2xl font-bold mb-6">تخصص‌های کلیدی</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "توسعه Full-Stack",
              "React & React Native",
              "Node.js",
              "RESTful API",
              "Redux",
              "TypeScript",
              "Next.js",
              "Socket.io",
              "طراحی پایگاه داده",
              "CI/CD",
              "متدولوژی Agile/Scrum",
              "بهینه‌سازی عملکرد",
            ].map((specialty, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Badge className="text-sm py-2 px-4 bg-primary/20 hover:bg-primary/30 text-primary-foreground border border-primary/10">
                  {specialty}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
