'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FiExternalLink } from 'react-icons/fi';

const works = [
  {
    id: 1,
    title: 'E-commerce App',
    description: 'Complete shopping app design with seamless user experience',
    image: '/images/work1.jpg',
    tags: ['UI/UX', 'Figma', 'Mobile'],
    link: '#',
  },
  {
    id: 2,
    title: 'Real Estate Website',
    description: 'Modern website design for a real estate company',
    image: '/images/work2.jpg',
    tags: ['Web Design', 'HTML/CSS', 'Responsive'],
    link: '#',
  },
  {
    id: 3,
    title: 'Restaurant Branding',
    description: 'Complete visual identity and logo design for a restaurant',
    image: '/images/work3.jpg',
    tags: ['Branding', 'Logo', 'Illustrator'],
    link: '#',
  },
  {
    id: 4,
    title: 'Banking App',
    description: 'Redesigned banking app to improve user experience',
    image: '/images/work4.jpg',
    tags: ['UX Research', 'Banking', 'Prototype'],
    link: '#',
  },
];

export default function Works() {
  return (
    <section id="works" className="section-padding bg-secondary/20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Featured Work</h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            A collection of my latest projects
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {works.map((work, index) => (
            <motion.article
              key={work.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-background rounded-2xl overflow-hidden border border-border hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={work.image}
                  alt={work.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {work.title}
                </h3>
                <p className="text-foreground/60 mb-4">{work.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {work.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={work.link}
                  className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                >
                  View Project <FiExternalLink />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}