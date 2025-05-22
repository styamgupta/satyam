"use client";
import { useEffect, useRef } from "react";
import dynamic from 'next/dynamic';
import Image from "next/image";
import Head from "next/head";
import Link from "next/link";
import { FiGithub, FiExternalLink, FiMail, FiPhone } from "react-icons/fi";

// Dynamically import heavy components
const Particles = dynamic(() => import('./componant/Particles'), {
  ssr: false,
  loading: () => <div className="min-h-screen bg-gray-900" />
});

const TypeAnimation = dynamic(
  () => import('react-type-animation').then((mod) => mod.TypeAnimation),
  { ssr: false }
);

const Footer = dynamic(() => import('./componant/Footer'), {
  ssr: false
});

export default function Home() {
  const heroRef = useRef(null);
  const projectCardsRef = useRef([]);

  useEffect(() => {
    // Simple fade-in animation for hero section
    if (heroRef.current) {
      heroRef.current.style.opacity = '1';
      heroRef.current.style.transform = 'translateY(0)';
    }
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
        <link rel="preload" href="/hero-image.png" as="image" />
      </Head>

      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-spin-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-spin-slow-reverse"></div>
      </div>

      {/* Particles background */}
      <Particles />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="h-screen flex flex-col md:flex-row items-center justify-center md:justify-between px-4 md:px-20 relative z-10 opacity-0 translate-y-10 transition-all duration-500 ease-out"
      >
        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left space-y-6 relative z-10">
          <div>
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
          </div>

          <p className="text-lg md:text-xl text-gray-300 animate-fade-in delay-100">
            Crafting digital experiences with modern web technologies and
            cutting-edge design.
          </p>

          <div className="flex gap-4 justify-center md:justify-start animate-fade-in delay-200">
            <Link
              href="#contact"
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              Contact Me  
            </Link>
            <Link
              href="/project"
              className="px-6 py-3 border border-purple-400 text-purple-400 rounded-lg font-medium hover:bg-purple-900/30 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              My Work
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="md:w-1/2 flex justify-center relative animate-float">
          <div className="relative">
            <Image
              src="/hero-image.png"
              alt="Developer working"
              width={500}
              height={500}
              className="rounded-lg shadow-2xl z-10 relative border-2 border-purple-400/20"
              priority
              quality={75}
              loading="eager"
            />
            <div className="absolute inset-0 bg-purple-500/10 rounded-lg blur-xl -z-10"></div>
            <div className="absolute -inset-4 border-2 border-purple-500/30 rounded-lg animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 md:px-8 relative z-10" id="about">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-transparent bg-clip-text animate-fade-in">
          About Me
        </h2>

        <div className="flex justify-center">
          <div
            ref={(el) => (projectCardsRef.current[0] = el)}
            className="p-8 max-w-3xl mx-auto bg-gray-900/70 backdrop-blur-lg rounded-xl shadow-2xl space-y-6 hover:shadow-purple-500/20 transition-all duration-500 border border-gray-800 hover:border-purple-500/50 relative overflow-hidden animate-fade-up"
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/20 rounded-full filter blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/20 rounded-full filter blur-3xl"></div>

            <h1 className="text-3xl font-bold text-white">
              Hey there! 👋
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a <span className="text-purple-400 font-semibold">FullStack Website Developer</span> with a passion for building fast, scalable, and modern web applications. I specialize in <span className="text-blue-400 font-semibold">React, Next.js, Tailwind CSS,</span> and API integrations, crafting seamless user experiences with optimized performance.
            </p>

            <div>
              <h2 className="text-2xl font-semibold text-white mb-3">💡 What I Do:</h2>
              <ul className="space-y-3">
                {[
                  "Develop dynamic and server-rendered applications with Next.js",
                  "Create responsive & visually appealing UI using Tailwind CSS",
                  "Optimize performance with SSR & SSG",
                  "Work with APIs, databases, and authentication systems",
                  "Deploy and manage applications on Vercel"
                ].map((item, index) => (
                  <li 
                    key={index}
                    className="flex items-start text-gray-300 animate-fade-in"
                    style={{ animationDelay: `${100 + index * 50}ms` }}
                  >
                    <span className="text-green-400 mr-2">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-white mb-3">🚀 Tech Stack:</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: "Frontend", tech: "Next.js, React, Tailwind CSS" },
                  { title: "Backend", tech: "Node.js, Express" },
                  { title: "Database", tech: "MongoDB" },
                  { title: "Tools & DevOps", tech: "Git, Vercel" }
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 hover:border-purple-500 transition-colors animate-fade-in"
                    style={{ animationDelay: `${300 + index * 50}ms` }}
                  >
                    <h3 className="text-purple-400 font-medium">{item.title}:</h3>
                    <p className="text-gray-300">{item.tech}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 md:px-8 relative z-10" id="contact">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-transparent bg-clip-text animate-fade-in">
          Get In Touch
        </h2>

        <div className="flex justify-center">
          <div
            ref={(el) => (projectCardsRef.current[1] = el)}
            className="p-8 max-w-3xl mx-auto bg-gray-900/70 backdrop-blur-lg rounded-xl shadow-2xl space-y-6 hover:shadow-blue-500/20 transition-all duration-500 border border-gray-800 hover:border-blue-500/50 relative overflow-hidden animate-fade-up"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors flex flex-col items-center text-center animate-fade-in delay-100">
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
              </div>

              <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 hover:border-purple-500 transition-colors flex flex-col items-center text-center animate-fade-in delay-200">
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
              </div>
            </div>

            <div className="text-center mt-8 animate-fade-in delay-300">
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
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      <style jsx global>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(20px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.7; }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        .animate-spin-slow-reverse {
          animation: spin-slow-reverse 25s linear infinite;
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        .animate-fade-up {
          animation: fade-up 0.6s ease-out forwards;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-pulse {
          animation: pulse 2s ease-in-out infinite;
        }
        .delay-100 {
          animation-delay: 100ms;
        }
        .delay-200 {
          animation-delay: 200ms;
        }
        .delay-300 {
          animation-delay: 300ms;
        }
      `}</style>
    </div>
  );
}