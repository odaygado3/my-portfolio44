'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center section-padding pt-20">
      <div className="container-custom">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Text Content */}
          <div className="order-2 md:order-1">
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
            >
              Wellcome، I'm <br></br>
              {' '}
              <span className="heading-gradient">Oday Khalaf</span>
              <br />
              <span className="text-[40px] text-foreground/80">Full-Stack Web Developer</span>
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-foreground/60 mt-6 mb-8 max-w-lg"
            >
             Crafting modern web experiences that bring ideas to life for startups and brands.
            </motion.p>
            
            <motion.div 
              variants={fadeInUp}
              className="flex gap-4"
            >
              <Link href="#works" className="px-8 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                Last Works
              </Link>
              <Link href="#contact" className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors">
                Contact Us
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div 
              variants={fadeInUp}
              className="flex gap-8 mt-12"
            >
              <div>
                <div className="text-3xl font-bold text-primary">1+</div>
                <div className="text-foreground/60">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">3+</div>
                <div className="text-foreground/60">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">20+</div>
                <div className="text-foreground/60">Happy Clients</div>
              </div>
            </motion.div>
          </div>

          {/* Image */}
          <motion.div 
            variants={fadeInUp}
            className="order-1 md:order-2"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <Image
                src="/images/oday-profile.jpg"
                alt="محمد أحمد"
                width={500}
                height={500}
                className="relative rounded-full object-cover border-4 border-primary/20"
                priority
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}