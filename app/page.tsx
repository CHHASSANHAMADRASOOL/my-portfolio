'use client';
import React, { useEffect, useState } from 'react';

const HomePage: React.FC = () => {
  const skills = [
    { name: 'Next.js', level: 90 },
    { name: 'AI Automation', level: 95 },
    { name: 'TypeScript', level: 85 },
    { name: 'Tailwind CSS', level: 90 },
  ];

  const sections = ['home', 'about', 'skills', 'contact'];
  const [activeSection, setActiveSection] = useState('home');

  // Active section highlight while scrolling
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2;
      for (const sec of sections) {
        const element = document.getElementById(sec);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sec);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="scroll-smooth font-sans">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-black/50 backdrop-blur-md shadow-md">
        <ul className="flex justify-center gap-8 py-4 text-white font-bold text-lg">
          {sections.map((item) => (
            <li
              key={item}
              className={`cursor-pointer relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-gradient-to-r after:from-red-500 after:via-green-500 after:to-blue-500 after:animate-gradient-x
                ${activeSection === item ? 'text-white' : 'text-gray-300'}`}
            >
              <a href={`#${item}`} className="hover:text-white capitalize">{item}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="h-screen flex flex-col justify-center items-center text-center bg-gray-900 text-white px-4">
        <h1 className="text-6xl font-bold mb-4 animate-fadeIn">Hi, I'm CH HASSAN HAMAD RASOOL </h1>
        <p className="text-2xl max-w-xl animate-fadeIn delay-500">
          AI Automation Expert & Next.js Developer. Welcome to my  portfolio!
        </p>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex flex-col justify-center items-center bg-gray-800 text-white px-4">
        <h2 className="text-5xl font-bold mb-6 animate-slideUp">About Me</h2>
        <p className="max-w-2xl text-center text-lg animate-slideUp delay-500">
          I am an AI automation expert with strong skills in Next.js and building modern, fast, and responsive web applications using TypeScript and Tailwind CSS. I love turning ideas into intelligent solutions.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex flex-col justify-center items-center bg-gray-700 text-white px-4">
        <h2 className="text-5xl font-bold mb-6 animate-slideUp">My Skills</h2>
        <div className="w-full max-w-2xl space-y-6">
          {skills.map((skill) => (
            <div key={skill.name} className="animate-slideUp delay-200">
              <div className="flex justify-between mb-1 font-semibold">{skill.name}<span>{skill.level}%</span></div>
              <div className="w-full bg-gray-900 rounded-full h-4">
                <div
                  className="bg-gradient-to-r from-red-500 via-green-500 to-blue-500 h-4 rounded-full"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex flex-col justify-center items-center bg-gray-600 text-white px-4">
        <h2 className="text-5xl font-bold mb-6 animate-slideUp">Contact Me</h2>
        <form className="flex flex-col gap-4 w-full max-w-md animate-slideUp delay-500">
          <input type="text" name="name" placeholder="Name" className="p-3 rounded bg-gray-800 text-white focus:ring-2 focus:ring-blue-500"/>
          <input type="email" name="email" placeholder="Email" className="p-3 rounded bg-gray-800 text-white focus:ring-2 focus:ring-blue-500"/>
          <textarea name="message" placeholder="Message" className="p-3 rounded bg-gray-800 text-white focus:ring-2 focus:ring-blue-500"/>
          <button
            type="submit"
            className="bg-gradient-to-r from-red-500 via-green-500 to-blue-500 py-3 rounded font-bold hover:scale-105 transition-transform"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* Tailwind RGB animation + section animations */}
      <style>
        {`
          @keyframes gradient-x {
            0%,100% {background-position: 0%}
            50% {background-position: 100%}
          }
          .animate-gradient-x {
            background-size: 200% 100%;
            animation: gradient-x 3s linear infinite;
          }
          @keyframes fadeIn { from {opacity:0} to {opacity:1} }
          .animate-fadeIn { animation: fadeIn 1.5s ease forwards }
          @keyframes slideUp { from {opacity:0; transform:translateY(20px);} to {opacity:1; transform:translateY(0);} }
          .animate-slideUp { animation: slideUp 1s ease forwards }
          .delay-500 { animation-delay: 0.5s; }
          .delay-200 { animation-delay: 0.2s; }
        `}
      </style>
    </div>
  );
};

export default HomePage;
