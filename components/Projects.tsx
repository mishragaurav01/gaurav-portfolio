'use client'

import { motion } from 'framer-motion'

export default function Projects() {
  const projects = [
    {
      title: 'AlzyCare',
      description: 'iOS healthcare application for Alzheimer\'s caregivers integrating SAGE cognitive assessments (95% accuracy), personalized activity planning, and reminiscence therapy. Led team of 4, selected from 2,200 applicants in Apple iOS Program.',
      technologies: ['Swift', 'SwiftUI', 'UIKit', 'Firebase', 'CoreData', 'AVFoundation'],
      github: null,
      demo: 'https://drive.google.com/file/d/1j6VRf8y7L20lIham_c3mqsrtXJyKwUPO/view?usp=sharing',
      featured: true,
    },
    {
      title: 'MyDigitalClerk',
      description: 'Full-stack MERN legal tech platform bridging lawyers and citizens for online stamp paper procurement. Features role-based access control, JWT authentication, payment gateway integration, and secure file transfer system.',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Tailwind CSS'],
      github: null,
      demo: 'https://the-digital-clerk.vercel.app/',
      featured: true,
    },
    {
      title: 'Advanced Acne Detection',
      description: 'Published research implementing Modified ResNet-50 for acne severity classification achieving 92.4% accuracy on ACNE04 dataset. Applied transfer learning, data augmentation, and cosine annealing optimization.',
      technologies: ['PyTorch', 'Python', 'Deep Learning', 'Computer Vision', 'ResNet-50'],
      github: null,
      demo: 'https://ymerdigital.eu/archives/?cpage=5&issId=%202405',
      featured: true,
    },
    {
      title: 'EduBridge',
      description: 'Training and Learning Management System for iOS and iPad developed during Infosys internship. Features three-tier access system, course management, MOOC integration, and reduced development time by 25% through reusable Swift modules.',
      technologies: ['Swift', 'SwiftUI', 'UIKit', 'Firebase', 'Agile'],
      github: null,
      demo: null,
      featured: false,
    },
    {
      title: 'Vehicle Emergency Scanner',
      description: 'Safety solution enabling emergency contact access for vehicles through QR/barcode scanning. When vehicles are in accidents, the system immediately notifies emergency contacts and provides critical information to first responders.',
      technologies: ['React Native', 'Node.js', 'QR/Barcode API', 'MongoDB'],
      github: null,
      demo: null,
      featured: false,
    },
  ]

  return (
    <section id="projects" className="min-h-screen flex items-center px-6 md:px-20 lg:px-32 py-20">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-lightest-slate mb-12 flex items-center">
            <span className="text-teal font-mono text-2xl mr-4">03.</span>
            Things I've Built
            <span className="ml-8 h-px bg-lightest-navy flex-grow max-w-xs"></span>
          </h2>

          <div className="space-y-20">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`grid md:grid-cols-12 gap-4 items-center ${
                  index % 2 === 0 ? '' : 'md:grid-flow-dense'
                }`}
              >
                {/* Content */}
                <div
                  className={`md:col-span-6 ${
                    index % 2 === 0 ? 'md:text-left' : 'md:text-right md:col-start-7'
                  } z-10`}
                >
                  <p className="text-teal font-mono text-sm mb-2">Featured Project</p>
                  <h3 className="text-2xl md:text-3xl font-bold text-lightest-slate mb-4">
                    {project.title}
                  </h3>

                  <div className="bg-light-navy p-6 rounded shadow-2xl mb-4">
                    <p className="text-slate text-base leading-relaxed">{project.description}</p>
                  </div>

                  <div
                    className={`flex flex-wrap gap-3 mb-4 ${
                      index % 2 === 0 ? 'justify-start' : 'md:justify-end'
                    }`}
                  >
                    {project.technologies.map((tech) => (
                      <span key={tech} className="font-mono text-sm text-slate">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    className={`flex gap-4 ${
                      index % 2 === 0 ? 'justify-start' : 'md:justify-end'
                    }`}
                  >
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate hover:text-teal transition-colors duration-300"
                        aria-label="GitHub"
                      >
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate hover:text-teal transition-colors duration-300"
                        aria-label="External Link"
                      >
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>
                    )}
                    {!project.demo && !project.github && (
                      <span className="text-slate text-sm font-mono">Coming Soon</span>
                    )}
                  </div>
                </div>

                {/* Image placeholder */}
                <div
                  className={`md:col-span-7 ${
                    index % 2 === 0 ? 'md:col-start-6' : 'md:col-start-1 md:row-start-1'
                  } relative group`}
                >
                  <div className="relative overflow-hidden rounded bg-teal/5 border border-teal/20 aspect-video flex items-center justify-center hover:border-teal/40 transition-all duration-300">
                    <div className="text-center p-8">
                      <div className="text-6xl mb-4">
                        {project.title === 'AlzyCare' && '🏥'}
                        {project.title === 'MyDigitalClerk' && '⚖️'}
                        {project.title === 'Advanced Acne Detection' && '🔬'}
                        {project.title === 'EduBridge' && '📚'}
                        {project.title === 'Vehicle Emergency Scanner' && '🚗'}
                      </div>
                      <p className="text-teal font-mono text-sm">{project.title}</p>
                    </div>
                    <div className="absolute inset-0 bg-teal/5 group-hover:bg-transparent transition-colors duration-300"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
