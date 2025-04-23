"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import Particles from "./componant/Particles";
import { FiGithub, FiExternalLink, FiMail, FiPhone } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef(null);
  const projectCardsRef = useRef([]);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Hero section animations
    gsap.from(heroRef.current.children, {
      duration: 1.5,
      y: 80,
      opacity: 0,
      stagger: 0.3,
      ease: "elastic.out(1, 0.5)",
    });

    // Floating animation for hero image
    gsap.to(".hero-image", {
      duration: 3,
      y: 20,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Project cards animation
    projectCardsRef.current.forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        duration: 0.8,
        y: 50,
        opacity: 0,
        delay: i * 0.15,
        ease: "back.out(1.7)",
      });
    });

    // Background elements animation
    gsap.to(".bg-shape-1", {
      duration: 20,
      rotation: 360,
      repeat: -1,
      ease: "none",
    });

    gsap.to(".bg-shape-2", {
      duration: 25,
      rotation: -360,
      repeat: -1,
      ease: "none",
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      <Head>
        <title>Satyam | Full-Stack Developer</title>
        <meta name="description" content="Satyam is a Full-Stack Developer specializing in React, Next.js, and building scalable, performant web applications." />
        <meta name="keywords" content="Full-Stack Developer, React, Next.js, Tailwind CSS, MongoDB, Vercel, Web Developer" />
        <meta name="author" content="Satyam" />
        <meta property="og:title" content="Satyam | Full-Stack Developer" />
        <meta property="og:description" content="Satyam is a Full-Stack Developer with expertise in React, Next.js, and building scalable web apps." />
        <meta property="og:url" content="https://inventory-amber-iota.vercel.app" />
      </Head>

      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl opacity-20 bg-shape-1"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-500 rounded-full filter blur-3xl opacity-20 bg-shape-2"></div>
      </div>

      {/* Particles background */}
      <Particles />


      {/* Hero Section */}
      <section
        ref={heroRef}
        className="h-screen flex flex-col md:flex-row items-center justify-center md:justify-between px-4 md:px-20 relative z-10"
      >
        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400 text-transparent bg-clip-text drop-shadow-2xl mb-4">
              <TypeAnimation
                sequence={[
                  "Hi, I'm SATYAM",
                  1500,
                  "A Full-Stack Developer",
                  1500,
                  "I Love Building Scalable Apps",
                  1500,
                  "Let's Create Something Amazing!",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                style={{ display: "inline-block" }}
                repeat={Infinity}
              />
            </h1>
          </motion.div>

          <motion.p
            className="text-lg md:text-xl text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Crafting digital experiences with modern web technologies and
            cutting-edge design.
          </motion.p>

          <motion.div
            className="flex gap-4 justify-center md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <Link
              href="#contact"
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Contact Me
            </Link>
            <Link
              href="#projects"
              className="px-6 py-3 border border-purple-400 text-purple-400 rounded-lg font-medium hover:bg-purple-900/30 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              My Work
            </Link>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div
          className="md:w-1/2 flex justify-center relative hero-image"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="relative">
            <Image
              src="/hero-image.png"
              alt="Developer working"
              width={500}
              height={500}
              className="rounded-lg shadow-2xl z-10 relative border-2 border-purple-400/20"
              priority
            />
            <div className="absolute inset-0 bg-purple-500/10 rounded-lg blur-xl -z-10"></div>
            <div className="absolute -inset-4 border-2 border-purple-500/30 rounded-lg animate-pulse"></div>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 md:px-8 relative z-10" id="about">
        <motion.h2
          className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-transparent bg-clip-text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <div className="flex justify-center">
          <motion.div
            ref={(el) => (projectCardsRef.current[0] = el)}
            className="p-8 max-w-3xl mx-auto bg-gray-900/70 backdrop-blur-lg rounded-xl shadow-2xl space-y-6 hover:shadow-purple-500/20 transition-all duration-500 border border-gray-800 hover:border-purple-500/50 relative overflow-hidden"
            whileHover={{ y: -5 }}
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/20 rounded-full filter blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/20 rounded-full filter blur-3xl"></div>

            <motion.h1
              className="text-3xl font-bold text-white"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              viewport={{ once: true }}
            >
              Hey there! 👋
            </motion.h1>

            <motion.p
              className="text-gray-300 text-lg leading-relaxed"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              viewport={{ once: true }}
            >
              I'm a <span className="text-purple-400 font-semibold">FullStack Website Developer</span> with a passion for building fast, scalable, and modern web applications. I specialize in <span className="text-blue-400 font-semibold">React, Next.js, Tailwind CSS,</span> and API integrations, crafting seamless user experiences with optimized performance.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-semibold text-white mb-3">💡 What I Do:</h2>
              <ul className="space-y-3">
                {[
                  "Develop dynamic and server-rendered applications with Next.js",
                  "Create responsive & visually appealing UI using Tailwind CSS",
                  "Optimize performance with SSR & SSG",
                  "Work with APIs, databases, and authentication systems",
                  "Deploy and manage applications on Vercel"
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start text-gray-300"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <span className="text-green-400 mr-2">✓</span> {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl font-semibold text-white mb-3">🚀 Tech Stack:</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "Frontend", tech: "Next.js, React, Tailwind CSS" },
                  { title: "Backend", tech: "Node.js, Express" },
                  { title: "Database", tech: "MongoDB" },
                  { title: "Tools & DevOps", tech: "Git, Vercel" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 hover:border-purple-500 transition-colors"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + index * 0.1, duration: 0.3 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <h3 className="text-purple-400 font-medium">{item.title}:</h3>
                    <p className="text-gray-300">{item.tech}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 md:px-8 relative z-10" id="contact">
        <motion.h2
          className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Get In Touch
        </motion.h2>

        <div className="flex justify-center">
          <motion.div
            ref={(el) => (projectCardsRef.current[1] = el)}
            className="p-8 max-w-3xl mx-auto bg-gray-900/70 backdrop-blur-lg rounded-xl shadow-2xl space-y-6 hover:shadow-blue-500/20 transition-all duration-500 border border-gray-800 hover:border-blue-500/50 relative overflow-hidden"
            whileHover={{ y: -5 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="bg-blue-500/20 p-4 rounded-full mb-4">
                  <FiMail className="text-blue-400 text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Email Me</h3>
                <Link 
                  href="https://mail.google.com/mail/u/0/#inbox?compose=GTvVlcSHxjdJDRzXBpFlkTsFskLbvPqkGKbfvQRSBQgnTwKClDDHWtfMZNfNjCGMCWcsQjSzQqlSJ" 
                  target="_blank"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Satymaguptasg1234asd@gmail.com
                </Link>
              </motion.div>

              <motion.div
                className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 hover:border-purple-500 transition-colors flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="bg-purple-500/20 p-4 rounded-full mb-4">
                  <FiPhone className="text-purple-400 text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Call Me</h3>
                <Link 
                  href="tel:+919584156893" 
                  target="_blank"
                  className="text-purple-400 hover:text-purple-300 transition-colors"
                >
                  +91 9584156893
                </Link>
              </motion.div>
            </div>

            <motion.div
              className="text-center mt-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-400 mb-4">Or connect with me on social media</p>
              <div className="flex justify-center gap-4">
                <Link
                  href="https://github.com/styamgupta"
                  target="_blank"
                  className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors hover:scale-110"
                  aria-label="GitHub"
                >
                  <FiGithub className="text-xl" />
                </Link>
                <Link
                  href="https://text-changer-sigma.vercel.app"
                  target="_blank"
                  className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors hover:scale-110"
                  aria-label="Portfolio"
                >
                  <FiExternalLink className="text-xl" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 text-sm relative z-10 border-t border-gray-800/50">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          © {new Date().getFullYear()} Satyam. All rights reserved.
        </motion.p>
      </footer>
    </div>
  );
}