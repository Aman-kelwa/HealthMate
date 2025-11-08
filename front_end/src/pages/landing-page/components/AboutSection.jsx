import React from "react";
import { motion } from "framer-motion";
import Icon from "../../../components/AppIcon";

const AboutSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const stats = [
    { value: "50K+", label: "Health Assessments", icon: "Heart" },
    { value: "98%", label: "User Satisfaction", icon: "Smile" },
    { value: "24/7", label: "AI Support", icon: "Clock" },
    { value: "100%", label: "Secure & Private", icon: "Shield" },
  ];

  return (
    <section id="about" className="relative py-20 bg-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-32 h-32 bg-blue-100 rounded-full opacity-50 blur-xl"></div>
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-emerald-100 rounded-full opacity-50 blur-xl"></div>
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
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-emerald-50 rounded-full px-6 py-3 mb-6"
            variants={itemVariants}
          >
            <Icon name="Info" size={16} className="text-blue-500" />
            <span className="text-sm font-medium text-blue-700">
              About HealthMate
            </span>
          </motion.div>

          <motion.h2
            className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6"
            variants={itemVariants}
          >
            Revolutionizing Personal{" "}
            <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              Healthcare
            </span>
          </motion.h2>

          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            HealthMate combines cutting-edge artificial intelligence with
            medical expertise to provide personalized health insights, symptom
            analysis, and wellness recommendations. Our mission is to make
            quality healthcare accessible to everyone, everywhere.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Left Content */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Icon name="Brain" size={24} color="white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    AI-Powered Analysis
                  </h3>
                  <p className="text-gray-600">
                    Advanced machine learning algorithms analyze your symptoms
                    and provide accurate health assessments based on medical
                    databases and expert knowledge.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Icon name="Users" size={24} color="white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Expert Validation
                  </h3>
                  <p className="text-gray-600">
                    Our recommendations are validated by licensed healthcare
                    professionals and continuously updated with the latest
                    medical research.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Icon name="Shield" size={24} color="white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Privacy First
                  </h3>
                  <p className="text-gray-600">
                    Your health data is encrypted and secure. We follow HIPAA
                    compliance standards and never share personal information
                    without consent.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Visual */}
          <motion.div variants={itemVariants} className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-emerald-50 rounded-3xl p-8 shadow-xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon name="Activity" size={24} className="text-blue-600" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">
                    Health Tracking
                  </h4>
                  <p className="text-sm text-gray-600">
                    Monitor vitals and symptoms daily
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon
                      name="Target"
                      size={24}
                      className="text-emerald-600"
                    />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Goal Setting</h4>
                  <p className="text-sm text-gray-600">
                    Set and achieve wellness goals
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon
                      name="MessageSquare"
                      size={24}
                      className="text-purple-600"
                    />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">
                    AI Consultation
                  </h4>
                  <p className="text-sm text-gray-600">
                    Get instant health advice
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon
                      name="TrendingUp"
                      size={24}
                      className="text-orange-600"
                    />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">
                    Progress Reports
                  </h4>
                  <p className="text-sm text-gray-600">
                    Track your health journey
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {stats?.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center"
              variants={itemVariants}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Icon name={stat?.icon} size={28} color="white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {stat?.value}
              </div>
              <div className="text-gray-600 font-medium">{stat?.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
