"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FiStar } from "react-icons/fi";

const testimonials = [
  {
    id: 1,
    name: "Ahmed Mohamed",
    role: "Tech Startup Founder",
    content:
      "Mohamed helped us turn our app idea into a fully functional product. His attention to UX/UI details and development skills made the experience smooth and professional.",
    image: "/images/client1.jpg",
    rating: 5,
  },
  {
    id: 2,
    name: "Nora Said",
    role: "Restaurant Owner",
    content:
      "Working with Mohamed on our digital platform was amazing. He transformed our concept into an intuitive and beautiful website that our customers love.",
    image: "/images/client2.jpg",
    rating: 5,
  },
  {
    id: 3,
    name: "Khaled Ali",
    role: "Software Developer",
    content:
      "Mohamed's full-stack expertise helped us improve our app's functionality and design. The user experience significantly improved after his intervention.",
    image: "/images/client3.jpg",
    rating: 5,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-secondary/10">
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
            What My Clients Say
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto">
            Feedback from startups and brands I helped turn ideas into digital products
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="relative bg-background rounded-2xl p-8 border border-border hover:shadow-xl transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-6xl text-primary/10 font-serif">
                "
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground/80 mb-6 leading-relaxed relative z-10">
                {testimonial.content}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold">{testimonial.name}</h4>
                  <p className="text-sm text-foreground/60">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
