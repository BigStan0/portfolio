import React from "react";
import { motion } from "framer-motion";

// Types
export type Project = {
  title: string;
  description: string;
  tech: string[];
  link: string;
};

// Data
const projects: Project[] = [
  {
    title: "Interview Quiz Generator",
    description: 
      "This full-stack web application was built as part of Chingu Voyage 59, a collaborative remote development program. The goal of the project was to design and implement a structured interview preparation experience that allows users to practice technical and non-technical interview questions in a session-based format.The application enables users to select a role, complete a question session, receive feedback, and review their overall performance.",
    tech: ["React","Tailwind CSS", "Node.js", "Express", "MongoDB"],
    link: "https://interviewquestiongame.netlify.app/",
  },
  {
    title: "FudKing Mobile App",
    description:
      " This a full React Native app was built for an e-commerce market for food product.",
    tech: ["React Native", "Reducx", "Expo"],
    link: "https://github.com/BigStan0/fudking",
  },
  {
    title: "Web-Based Tutoring Application",
    description:
      "Productivity app with CRUD features, authentication, and responsive UI. Built to improve the academic performance of students in word processing",
    tech: ["React", "MongoDB", "Express", "CSS"],
    link: "https://stoic-bohr-b46227.netlify.app/",
  },
];

// Component
const App: React.FC = () => {
  return (
    <div className="bg-gray-950 text-white min-h-screen">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h1 className="text-xl font-bold">Stanley_eis</h1>
        <div className="space-x-6 hidden md:block">
          <a href="#about" className="hover:text-gray-400">About</a>
          <a href="#projects" className="hover:text-gray-400">Projects</a>
          <a href="#contact" className="hover:text-gray-400">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center py-20 px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Hi, I’m Stanley Eze 👋
        </motion.h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Full-Stack Software Engineer building scalable web applications and Mobile Apps.
        </p>
      </section>

      {/* About */}
      <section id="about" className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold mb-4">About Me</h2>
        <p className="text-gray-400">
          Full Stack Software Engineer with experience building scalable web and mobile applications using React, TypeScript, React Native, and modern RESTful architectures. Strong foundation in cloud deployment, CI/CD automation, and database integration. Experienced working in Agile teams to deliver responsive, production-ready applications.
        </p>
      </section>

      {/* Skills */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold mb-4">Tech Stack</h2>
        <div className="flex flex-wrap gap-3">
          {[
            "React",
            "Tailwind CSS",
            "Node.js",
            "Express",
            "MongoDB",
            "PostgreSQL",
            "Docker",
            "Git",
          ].map((skill: string) => (
            <span
              key={skill}
              className="bg-gray-800 px-4 py-2 rounded-full text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold mb-8">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project: Project, index: number) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-900 p-6 rounded-2xl shadow-lg"
            >
              <h3 className="text-lg font-bold mb-2">{project.title}</h3>
              <p className="text-gray-400 text-sm mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t: string) => (
                  <span
                    key={t}
                    className="bg-gray-800 px-2 py-1 rounded text-xs"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                className="text-blue-400 text-sm hover:underline"
              >
                View Project →
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="text-center px-6 py-16 border-t border-gray-800"
      >
        <h2 className="text-2xl font-semibold mb-4">Contact</h2>
        <p className="text-gray-400 mb-4">
          Let’s build something great together.
        </p>
        <a
          href="mailto:stanley.ezeifeanyi@gmail.com"
          className="bg-white text-black px-6 py-3 rounded-xl font-medium"
        >
          Get in Touch
        </a>
      </section>
    </div>
  );
  
};

export default App;