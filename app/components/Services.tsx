"use client";

import { motion } from "framer-motion";
import { FiCode, FiSmartphone, FiDatabase, FiTrendingUp, FiUsers } from "react-icons/fi";

const services = [
  {
    id: 1,
    icon: FiCode,
    title: "Front-end Development",
    description:
      "Build responsive and interactive user interfaces using React, Next.js, and modern web technologies.",
  },
  {
    id: 2,
    icon: FiSmartphone,
    title: "Back-end Development",
    description:
      "Develop scalable server-side applications with Node.js, Express, and integrate databases like MongoDB.",
  },
  {
    id: 3,
    icon: FiDatabase,
    title: "Full-Stack Solutions",
    description:
      "End-to-end development: from wireframes to deployment, helping startups turn ideas into digital products.",
  },
  {
    id: 4,
    icon: FiTrendingUp,
    title: "Performance Optimization",
    description:
      "Improve app performance, SEO, and user engagement with best practices and code optimization.",
  },
  {
    id: 5,
    icon: FiUsers,
    title: "Consulting & Mentorship",
    description:
      "Provide guidance to teams and startups on building user-friendly and maintainable products.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function Services() {
  return (
    <section id="services" className="section-padding bg-secondary/20">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Services I Provide
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Helping startups and brands turn their ideas into exceptional digital products.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 },
                }}
                className="group relative bg-background rounded-2xl p-8 border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Background Decoration */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-foreground/60 leading-relaxed">{service.description}</p>

                {/* Hover Line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-primary group-hover:w-full transition-all duration-500" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
