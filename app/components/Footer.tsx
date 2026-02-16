'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiHeart, FiLinkedin, FiGithub, FiTwitter, FiInstagram } from 'react-icons/fi';

const socialLinks = [
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/oday-jaddou-1a6306296', label: 'LinkedIn' },
  { icon: FiGithub, href: 'https://github.com/username', label: 'GitHub' },
  { icon: FiTwitter, href: 'https://twitter.com/username', label: 'Twitter' },
  { icon: FiInstagram, href: 'https://instagram.com/username', label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className="bg-secondary/30 border-t border-border transition-colors">
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <Link href="/" className="text-2xl font-bold heading-gradient inline-block mb-4">
              Oday Khalaf
            </Link>
            <p className="text-foreground/60 max-w-md">
              I help startups and brands build exceptional digital products that focus on users and achieve business goals.
            </p>

            {/* Social Icons */}
                <div className="flex gap-3">
            {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5 }}
                    className="w-10 h-10 bg-background rounded-full flex items-center justify-center border border-border hover:border-primary hover:text-primary hover:shadow-lg transition-all duration-300"
                    aria-label={social.label}
                >
                    <Icon className="w-5 h-5" />
                </motion.a>
                );
            })}
            </div>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'Works', 'About', 'Services', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    href={`#${item.toLowerCase()}`}
                    className="text-foreground/60 hover:text-primary transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-foreground/60">
              <li>odayjaddou64@gmail.com</li>
              <li>+201551394094</li>
              <li>Alexandria, Egypt</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <p className="text-foreground/60 text-sm">
              © {new Date().getFullYear()} Oday Khalaf. All rights reserved.
            </p>
            <p className="text-foreground/60 text-sm flex items-center gap-1">
              Made with <FiHeart className="text-red-500" /> in Egypt
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
