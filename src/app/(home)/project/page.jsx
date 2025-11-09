"use client";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { motion } from "framer-motion";
import Image from "next/image";
import Head from "next/head";

const projects = [
  {
    title: "Salon Booking",
    description: "Book Your Local Salon or Register as a Salon Owner.",
    tech: ["Next.js", "Tailwind", "Mongodb", "TypeScript"],
    github: "https://github.com/styamgupta/Booking",
    live: "https://booking-beta-three.vercel.app/",
    image: "/projectimg/salonbooking.jpg"
  },
  {
    title: "Udhari Managment",
    description: "Udhari web for management of Udhari",
    tech: ["Next.js", "Tailwind", "Mongodb"],
    github: "https://github.com/styamgupta/inventory",
    live: "https://satyam-amber-iota.vercel.app/udhari",
    image: "/projectimg/udhari.jpg"
  },
  {
    title: "Lottery Luck",
    description: "Buy Lottery",
    tech: ["Next.js", "Tailwind", "Mongodb", 'Shadcn', "TypeScript"],
    github: "https://github.com/styamgupta/ticket",
    live: "https://lottery-mauve.vercel.app/",
    image: "/projectimg/lottery.jpg"
  },
  {
    title: "Jay Rehkola Mata",
    description: "Mandir WebSite",
    tech: ["Next.js", "Tailwind"],
    github: "https://github.com/styamgupta/mandir",
    live: "https://rehkolamata.vercel.app/",
    image: "/projectimg/mata.jpg"
  },
  {
    title: "Hindavi learning center",
    description: "Hindavi a coaching center website.",
    tech: ["Next.js", "Tailwind"],
    github: "https://github.com/styamgupta/hindavi",
    live: "https://hindavi-sepia.vercel.app",
    image: "/projectimg/hindavi.jpg"
  }, {
    title: "Text change",
    description: "A text change web which showing how we update text in a one click",
    tech: ["React.js", "Tailwind CSS"],
    github: "https://github.com/styamgupta/text-changer",
    live: "https://text-changer-sigma.vercel.app",
    image: "/projectimg/textchanger.jpg"
  },

];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-gray-900/70 backdrop-blur-lg rounded-xl overflow-hidden border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
    >
      <div className="relative h-52 w-full rounded-xl shadow-2xl overflow-hidden transition-all duration-300 transform hover:scale-[1.02] hover:shadow-primary cursor-pointer"
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          quality={85}
          priority={index < 2}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/95 via-gray-900/40 to-transparent" />
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
          {project.title}
        </h3>
        <p className="text-gray-300 mb-4">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-gray-800/50 text-sm rounded-full border border-gray-700 text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-gray-300 hover:text-white"
          >
            <FiGithub /> Code
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-lg transition-all text-white"
          >
            <FiExternalLink /> Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <Head>
        <title>Satyam | Projects</title>
        <meta name="description" content="Explore my portfolio of web development projects" />
      </Head>

      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-spin-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-spin-slow-reverse"></div>
      </div>

      <main className="container mx-auto px-4 py-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400 text-transparent bg-clip-text">
            My Projects
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Here are some of my recent works.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <h2 className="text-2xl text-gray-400 mb-6">Want to see more?</h2>
          <a
            href="https://github.com/styamgupta"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-gray-300 hover:text-white text-lg"
          >
            <FiGithub className="text-xl" /> Visit My GitHub
          </a>
        </motion.div>
      </main>

      <style jsx global>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 25s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default ProjectsPage;