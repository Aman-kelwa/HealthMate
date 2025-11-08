import React from "react";
import { motion } from "framer-motion";
import Icon from "../../../components/AppIcon";

const FeaturesSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const features = [
    {
      icon: "MessageSquare",
      title: "AI Symptom Checker",
      description:
        "Describe your symptoms and get instant AI-powered health assessments with personalized recommendations.",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: "Activity",
      title: "Health Monitoring",
      description:
        "Track vital signs, symptoms, and health metrics with intelligent analysis and trend detection.",
      color: "from-emerald-500 to-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      icon: "Calendar",
      title: "Smart Reminders",
      description:
        "Never miss medications, appointments, or health check-ups with intelligent scheduling.",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: "FileText",
      title: "Health Records",
      description:
        "Securely store and organize all your medical records, test results, and health history in one place.",
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      icon: "Users",
      title: "Expert Network",
      description:
        "Connect with certified healthcare professionals for consultations and second opinions.",
      color: "from-teal-500 to-teal-600",
      bgColor: "bg-teal-50",
    },
    {
      icon: "TrendingUp",
      title: "Health Analytics",
      description:
        "Get detailed insights about your health patterns, progress, and personalized improvement suggestions.",
      color: "from-pink-500 to-pink-600",
      bgColor: "bg-pink-50",
    },
    {
      icon: "Shield",
      title: "Privacy Protection",
      description:
        "End-to-end encryption ensures your health data remains private and secure at all times.",
      color: "from-indigo-500 to-indigo-600",
      bgColor: "bg-indigo-50",
    },
    {
      icon: "Smartphone",
      title: "Mobile First",
      description:
        "Access your health companion anywhere with our responsive design and mobile apps.",
      color: "from-cyan-500 to-cyan-600",
      bgColor: "bg-cyan-50",
    },
  ];

  return (
    <section
      id="features"
      className="relative py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-100 rounded-full opacity-20 blur-3xl"></div>
      </div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-white rounded-full px-6 py-3 mb-6 shadow-lg"
            variants={itemVariants}
          >
            <Icon name="Zap" size={16} className="text-blue-500" />
            <span className="text-sm font-medium text-blue-700">
              Powerful Features
            </span>
          </motion.div>

          <motion.h2
            className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6"
            variants={itemVariants}
          >
            Everything You Need for{" "}
            <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Better Health
            </span>
          </motion.h2>

          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Discover comprehensive health management tools powered by artificial
            intelligence and designed to fit seamlessly into your daily routine.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features?.map((feature, index) => (
            <motion.div
              key={index}
              className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              {/* Feature Icon */}
              <div
                className={`w-14 h-14 bg-gradient-to-r ${feature?.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}
              >
                <Icon name={feature?.icon} size={28} color="white" />
              </div>

              {/* Feature Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                {feature?.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {feature?.description}
              </p>

              {/* Hover Effect Background */}
              <div
                className={`absolute inset-0 ${feature?.bgColor} rounded-2xl opacity-0 group-hover:opacity-10 transition-all duration-300 -z-10`}
              ></div>

              {/* Corner Decoration */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-gray-200 rounded-full group-hover:bg-blue-400 transition-colors duration-300"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-blue-50 to-emerald-50 rounded-3xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Health Journey?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of users who are already taking control of their
              health with HealthMate's AI-powered insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon name="ArrowRight" size={20} className="inline mr-2" />
                Get Started Free
              </motion.button>
              <motion.button
                className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-full font-semibold hover:border-blue-300 hover:text-blue-600 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon name="Play" size={20} className="inline mr-2" />
                Watch Demo
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
