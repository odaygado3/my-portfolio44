"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FiDownload } from "react-icons/fi";

const skills = [
  "HTML/CSS",
  "JavaScript",
  "React",
  "Next.js",
  "bootstrap",
//   <br></br>,
  "Tailwind CSS",
  ".Net",
  "My SQL",
  "REST APIs",
];

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative w-full aspect-[4/5] max-w-md mx-auto rounded-3xl overflow-hidden">
              <Image
                src="/images/oday.jpg"
                alt="About Oday"
                width={500}
                height={600}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              About Me
            </h2>

            <div className="space-y-4 text-foreground/80">
              <p>
                I'm a Full-Stack Web Developer specializing in building scalable, responsive, and user-friendly web applications. I help startups and growing businesses bring their ideas to life with modern, maintainable code and seamless user experiences.
              </p>
              <p>
                I enjoy tackling complex challenges, learning new technologies, and contributing to projects that make an impact. Outside of work, I love exploring tech trends, contributing to open-source, and experimenting with side projects.
              </p>
            </div>

            {/* Skills */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="px-4 py-2 bg-secondary rounded-full text-sm font-medium hover:bg-primary hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* CV Button */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8"
            >
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                <FiDownload />
                Download CV
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
