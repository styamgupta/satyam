"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import Head from "next/head";
import { useSearchParams } from "next/navigation"; // Next.js ke liye
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef(null);
  const projectCardsRef = useRef([]);

  const searchParams = useSearchParams();

  useEffect(() => {
    // Check karein ki search params mein 'msg' hai ya nahi
    const msg = searchParams.get("msg");

    if (msg) {
      toast.warn("Already Logged In");
    }
    // Aur bhi messages ke liye conditions add kar sakte hain
  }, [searchParams]);


  useEffect(() => {
    // Hero section animation
    gsap.from(heroRef.current.children, {
      duration: 1,
      y: 50,
      opacity: 0,
      stagger: 0.2,
      ease: "power2.out",
    });

    // Project cards animation
    projectCardsRef.current.forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 70%",
        },
        duration: 1,
        y: 30,
        opacity: 0,
        delay: i * 0.2,
        ease: "power2.out",
      });
    });
  }, []);

  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <Head>
        <title>Satyam | Full-Stack Developer</title>
        <meta name="description" content="Satyam is a Full-Stack Developer specializing in React, Next.js, and building scalable, performant web applications." />
        <meta name="keywords" content="Full-Stack Developer, React, Next.js, Tailwind CSS, MongoDB, Vercel, Web Developer" />
        <meta name="author" content="Satyam" />
        <meta property="og:title" content="Satyam | Full-Stack Developer" />
        <meta property="og:description" content="Satyam is a Full-Stack Developer with expertise in React, Next.js, and building scalable web apps." />
        <meta property="og:url" content="https://inventory-amber-iota.vercel.app" />
      </Head>
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="h-screen flex flex-col md:flex-row items-center justify-center md:justify-between px-10"
      >
        {/* Text Content */}
        <div className="md:w-1/2 text-center md:text-left space-y-6">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text drop-shadow-lg">
            <TypeAnimation
              sequence={[
                "Hi, I'm SATYAM", // First text
                1500, // Delay
                "A Full-Stack Developer", // Second text
                1500,
                "I Love Building Scalable Apps", // Third text
                1500,
              ]}
              wrapper="span"
              speed={50} // Typing speed
              repeat={Infinity} // Infinite loop
            />
          </h1>
        </div>

        {/* Hero Image */}
        <div className="md:w-1/2 flex justify-center">
          <Image
            src="/hero-image.png" // Replace with your image path
            alt="Developer working"
            width={400}
            height={400}
            priority
            className="rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
          />
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
          About
        </h2>
        <div className="flex justify-center">
          <div
            ref={(el) => (projectCardsRef.current[0] = el)}
            className="p-6 max-w-2xl mx-auto bg-gray-900 rounded-xl shadow-md space-y-4 hover:shadow-xl transition-shadow duration-300 border border-gray-800 hover:border-purple-500/60 transform hover:scale-105"
          >
            <h1 className="text-2xl font-bold text-white">Hey there! 👋</h1>
            <p className="text-gray-400">
              I'm a <strong>FullStack Website Developer</strong> with a passion
              for building fast, scalable, and modern web applications. I
              specialize in <strong>React, Next.js, Tailwind CSS,</strong> and
              API integrations, crafting seamless user experiences with
              optimized performance.
            </p>

            <div>
              <h2 className="text-xl font-semibold text-white">💡 What I Do:</h2>
              <ul className="list-disc pl-5 text-gray-400 space-y-2">
                <li>✅ Develop dynamic and server-rendered applications with Next.js</li>
                <li>✅ Create responsive & visually appealing UI using Tailwind CSS</li>
                <li>✅ Optimize performance with SSR & SSG</li>
                <li>✅ Work with APIs, databases, and authentication systems</li>
                <li>✅ Deploy and manage applications on Vercel</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white">🚀 Tech Stack:</h2>
              <ul className="list-disc pl-5 text-gray-400 space-y-2">
                <li>🔹 <strong>Frontend:</strong> Next.js, React, Tailwind CSS</li>
                <li>🔹 <strong>Backend:</strong> Node.js, Express</li>
                <li>🔹 <strong>Database:</strong> MongoDB</li>
                <li>🔹 <strong>Tools & DevOps:</strong> Git, Vercel</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
