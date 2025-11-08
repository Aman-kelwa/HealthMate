import React from "react";
import { motion } from "framer-motion";
import Icon from "../../../components/AppIcon";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: "Heart",
      title: "Track Your Wellness",
      description:
        "Monitor daily health metrics and patterns with intelligent insights.",
      color: "text-red-500",
    },
    {
      icon: "Brain",
      title: "AI-Powered Analysis",
      description:
        "Get personalized health recommendations based on your data.",
      color: "text-blue-500",
    },
    {
      icon: "TrendingUp",
      title: "Improve Over Time",
      description: "See progress and celebrate your health journey milestones.",
      color: "text-emerald-500",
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
    <section id="benefits" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              HealthMate?
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the future of personal health management with AI-driven
            insights.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {benefits?.map((benefit, index) => (
            <motion.div
              key={index}
              className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200"
              variants={itemVariants}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
            >
              <div
                className={`w-16 h-16 rounded-xl bg-gradient-to-r ${
                  benefit?.color === "text-red-500"
                    ? "from-red-100 to-pink-100"
                    : benefit?.color === "text-blue-500"
                    ? "from-blue-100 to-indigo-100"
                    : "from-emerald-100 to-green-100"
                } flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <Icon
                  name={benefit?.icon}
                  size={32}
                  className={`${benefit?.color} group-hover:scale-110 transition-transform duration-300`}
                />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                {benefit?.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {benefit?.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BenefitsSection;
