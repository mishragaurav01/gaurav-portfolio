'use client'

import { motion } from 'framer-motion'

export default function About() {
  const skills = [
    'JavaScript (ES6+)',
    'TypeScript',
    'React / Next.js',
    'Node.js / Express',
    'Python / Django',
    'Swift / SwiftUI',
    'MongoDB / Firebase',
    'PyTorch / TensorFlow',
    'LangChain / LLMs',
    'Tailwind CSS',
  ]

  return (
    <section id="about" className="min-h-screen flex items-center px-6 md:px-20 lg:px-32 py-20">
      <div className="max-w-5xl w-full">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-lightest-slate mb-12 flex items-center">
            <span className="text-teal font-mono text-2xl mr-4">01.</span>
            About Me
            <span className="ml-8 h-px bg-lightest-navy flex-grow max-w-xs"></span>
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-4 text-slate text-lg">
              <p>
                I'm a full-stack developer and AI/ML specialist passionate about building products that create meaningful impact.
              </p>

              <p>
                My journey started in my first semester when I built my first web project and immediately fell in love with the creative problem-solving aspect of development. Since then, I've solved{' '}
                <span className="text-teal font-semibold">215+ DSA problems</span> on LeetCode, published research on AI-powered acne detection achieving{' '}
                <span className="text-teal font-semibold">92.4% accuracy</span>, and was selected from{' '}
                <span className="text-teal font-semibold">2,200 applicants</span> to join Apple's exclusive iOS Developer Program.
              </p>

              <p>
                During the program, I led a team of 4 to build <span className="text-teal font-semibold">AlzyCare</span> - an iOS app for Alzheimer's caregivers that integrates SAGE cognitive assessments (95% accuracy), personalized activity planning, and reminiscence therapy. This project earned me an internship at Infosys, where I worked on EduBridge, a learning management system that reduced development time by 25% through reusable Swift modules.
              </p>

              <p>
                Currently, I'm a Software Developer at <span className="text-teal font-semibold">Energetic IT Solutions</span>, where I manage 5 concurrent client projects. I've built MyDigitalClerk - a complete MERN stack legal tech platform with role-based access and payment integration, managed Next.js + Django systems, and delivered pixel-perfect frontend implementations while handling direct client communication.
              </p>

              <p>
                I've worked across the full stack - React, Next.js, Node.js, Django, Swift, Python - but I'm most excited about opportunities that combine software engineering with AI/ML applications. I'm currently exploring LangChain and LLMs while looking for roles where I can build innovative AI-powered products.
              </p>

              <p>
                When I'm not coding, you'll find me experimenting with Hugging Face models, playing cricket, or brainstorming startup ideas.
              </p>
            </div>

            <div className="md:col-span-1">
              <p className="text-lightest-slate mb-4 font-mono text-sm">Technologies I work with:</p>
              <ul className="grid grid-cols-2 gap-2 text-sm font-mono">
                {skills.map((skill, index) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center text-slate"
                  >
                    <span className="text-teal mr-2">▹</span>
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
