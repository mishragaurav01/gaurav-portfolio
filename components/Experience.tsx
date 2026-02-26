'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Experience() {
  const [activeTab, setActiveTab] = useState(0)

  const experiences = [
    {
      company: 'Energetic IT Solutions',
      title: 'Software Developer',
      duration: 'Aug 2025 - Present',
      description: [
        'Managing 5 concurrent client projects as sole developer, handling complete development lifecycle from architecture to deployment',
        'Built MyDigitalClerk - full-stack MERN legal tech platform with role-based access control, payment gateway integration, and secure file transfer',
        'Architected and deployed production systems using React.js, Next.js, Django for clients including EuroAsian DMC and JDM Groups',
        'Delivering pixel-perfect frontend implementations while managing direct client communication and project timelines',
      ],
      technologies: ['React', 'Next.js', 'Node.js', 'Django', 'MongoDB', 'Tailwind CSS'],
    },
    {
      company: 'Infosys Limited',
      title: 'iOS Developer Intern',
      duration: 'Jun 2024 - Jul 2024',
      description: [
        'Collaborated in Agile team of 10 to develop EduBridge - comprehensive Training and Learning Management System for iOS/iPad',
        'Developed reusable Swift code modules reducing development time by 25% and improving code maintainability',
        'Implemented three-tier access system with role-based permissions for Admin, Teacher, and Student users',
        'Built backend APIs for course management, user authentication, and MOOC course integration',
      ],
      technologies: ['Swift', 'SwiftUI', 'UIKit', 'Firebase', 'Agile'],
    },
    {
      company: 'Apple x Infosys',
      title: 'iOS Developer Program',
      duration: 'Jan 2024 - Jun 2024',
      description: [
        'Selected from 2,200 applicants (top 4.5%) for exclusive iOS development bootcamp',
        'Led team of 4 to build AlzyCare - iOS app for Alzheimer\'s caregivers with cognitive assessments and therapy',
        'Pitched project to 500+ audience members, demonstrating product vision and technical implementation',
        'Learned iOS development, UI/UX design, and product ideation from Apple and Infosys professionals',
      ],
      technologies: ['Swift', 'UIKit', 'Firebase', 'CoreData', 'AVFoundation'],
    },
  ]

  return (
    <section id="experience" className="min-h-screen flex items-center px-6 md:px-20 lg:px-32 py-20">
      <div className="max-w-5xl w-full">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-lightest-slate mb-12 flex items-center">
            <span className="text-teal font-mono text-2xl mr-4">02.</span>
            Where I've Worked
            <span className="ml-8 h-px bg-lightest-navy flex-grow max-w-xs"></span>
          </h2>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Tabs */}
            <div className="flex md:flex-col overflow-x-auto md:overflow-visible">
              {experiences.map((exp, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`px-6 py-3 text-left whitespace-nowrap font-mono text-sm transition-all duration-300 border-l-2 md:border-l-2 md:border-b-0 border-b-2 ${
                    activeTab === index
                      ? 'text-teal border-teal bg-teal/5'
                      : 'text-slate border-lightest-navy hover:bg-light-navy hover:text-teal'
                  }`}
                >
                  {exp.company}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl md:text-2xl font-semibold text-lightest-slate mb-1">
                  {experiences[activeTab].title}
                  <span className="text-teal"> @ {experiences[activeTab].company}</span>
                </h3>
                <p className="font-mono text-sm text-slate mb-6">{experiences[activeTab].duration}</p>

                <ul className="space-y-4">
                  {experiences[activeTab].description.map((item, index) => (
                    <li key={index} className="flex items-start text-slate">
                      <span className="text-teal mr-3 mt-1">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-6">
                  {experiences[activeTab].technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-mono text-teal bg-teal/10 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
