import React from "react";
import { motion } from "framer-motion";
import Icon from "../../../components/AppIcon";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Working Professional",
      avatar: "https://images.unsplash.com/photo-1592155309727-60fde6f7d12c",
      alt: "Sarah Johnson, a professional woman with brown hair smiling warmly at camera",
      content:
        "HealthMate helped me understand my health patterns better. The AI insights are incredibly accurate and helpful!",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Fitness Enthusiast",
      avatar: "https://images.unsplash.com/photo-1702400793442-6e28b6e823ec",
      alt: "Michael Chen, a young man with dark hair wearing a casual shirt and friendly smile",
      content:
        "The tracking features are amazing. I can see my progress clearly and the recommendations actually work.",
      rating: 5,
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "Healthcare Provider",
      avatar: "https://images.unsplash.com/photo-1731350152147-fa357665a0ec",
      alt: "Dr. Emily Rodriguez, a professional healthcare provider with a confident and caring expression",
      content:
        "I recommend HealthMate to my patients. It bridges the gap between appointments perfectly.",
      rating: 5,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="testimonials"
      className="py-20 bg-gradient-to-br from-blue-50 to-emerald-50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What Our{" "}
            <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Users Say
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands who have transformed their health journey with
            HealthMate.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials?.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              variants={itemVariants}
              whileHover={{
                y: -5,
                transition: { duration: 0.3 },
              }}
            >
              {/* Rating Stars */}
              <div className="flex mb-6">
                {[...Array(testimonial?.rating)]?.map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={20}
                    className="text-yellow-400 fill-current"
                  />
                ))}
              </div>

              {/* Testimonial Content */}
              <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                "{testimonial?.content}"
              </p>

              {/* User Info */}
              <div className="flex items-center">
                <img
                  src={testimonial?.avatar}
                  alt={testimonial?.alt}
                  className="w-12 h-12 rounded-full object-cover mr-4 shadow-md"
                />

                <div>
                  <h4 className="font-bold text-gray-900">
                    {testimonial?.name}
                  </h4>
                  <p className="text-sm text-gray-600">{testimonial?.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-6 bg-white/60 backdrop-blur-sm rounded-full px-8 py-4 shadow-lg">
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={20} className="text-blue-500" />
              <span className="text-sm font-medium text-gray-700">
                15,000+ Users
              </span>
            </div>
            <div className="w-1 h-6 bg-gray-300 rounded-full"></div>
            <div className="flex items-center space-x-2">
              <Icon name="Star" size={20} className="text-yellow-500" />
              <span className="text-sm font-medium text-gray-700">
                4.9/5 Rating
              </span>
            </div>
            <div className="w-1 h-6 bg-gray-300 rounded-full"></div>
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={20} className="text-emerald-500" />
              <span className="text-sm font-medium text-gray-700">
                HIPAA Compliant
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
