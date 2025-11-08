import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Button from "../../../components/ui/Button";
import Icon from "../../../components/AppIcon";

const HeroSection = () => {
  const [activeUsers, setActiveUsers] = useState(15420);
  const [healthInsights, setHealthInsights] = useState(847);

  useEffect(() => {
    // Simulate real-time counter updates
    const interval = setInterval(() => {
      setActiveUsers((prev) => prev + Math.floor(Math.random() * 2));
      setHealthInsights((prev) => prev + Math.floor(Math.random() * 3));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleGetStarted = () => {
    const authModal = document.getElementById("auth-modal");
    if (authModal) {
      authModal.style.display = "flex";
    }
  };

  const handleSignUp = () => {
    // Navigate to signup page (UI only)
    console.log("Navigating to signup page...");
  };

  // Animation variants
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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 flex items-center overflow-hidden pt-16"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-blue-300/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-300/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-200/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Trust Badge */}
          <motion.div
            className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 mb-8 shadow-lg"
            variants={itemVariants}
          >
            <Icon name="Shield" size={16} className="text-emerald-500" />
            <span className="text-sm font-medium text-gray-700">
              Trusted by 15,000+ Users
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight"
            variants={itemVariants}
          >
            Your{" "}
            <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              AI-Powered
            </span>{" "}
            Health Companion
          </motion.h1>

          {/* Supporting Tagline */}
          <motion.p
            className="text-xl sm:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Track, Understand, and Improve Your Wellbeing
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            variants={itemVariants}
          >
            <Button
              variant="default"
              size="lg"
              onClick={handleSignUp}
              className="bg-gradient-to-r from-blue-500 to-emerald-500 hover:from-blue-600 hover:to-emerald-600 text-white px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-lg font-semibold"
            >
              <Icon name="Heart" size={20} className="mr-2" />
              Start Your Journey
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleGetStarted}
              className="border-2 border-blue-300 text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-full hover:shadow-lg transition-all duration-300 text-lg font-semibold"
            >
              <Icon name="Play" size={20} className="mr-2" />
              See How It Works
            </Button>
          </motion.div>

          {/* Trust Metrics */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-center space-x-3 mb-2">
                <Icon name="Users" size={24} className="text-blue-500" />
                <span className="text-3xl font-bold text-gray-900">
                  {activeUsers?.toLocaleString()}+
                </span>
              </div>
              <p className="text-gray-600 font-medium">Active Users</p>
            </div>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-center space-x-3 mb-2">
                <Icon name="Brain" size={24} className="text-emerald-500" />
                <span className="text-3xl font-bold text-gray-900">
                  {healthInsights?.toLocaleString()}
                </span>
              </div>
              <p className="text-gray-600 font-medium">Health Insights Today</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Floating Health Cards */}
        <motion.div
          className="absolute top-1/4 left-8 bg-white rounded-xl shadow-lg p-4 hidden lg:block"
          variants={floatingVariants}
          animate="animate"
        >
          <div className="flex items-center space-x-2">
            <Icon name="Activity" size={16} className="text-green-500" />
            <span className="text-sm font-medium text-gray-700">
              Health Score: 94%
            </span>
          </div>
        </motion.div>

        <motion.div
          className="absolute top-1/2 right-8 bg-white rounded-xl shadow-lg p-4 hidden lg:block"
          variants={floatingVariants}
          animate="animate"
          style={{ animationDelay: "1s" }}
        >
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-blue-500" />
            <span className="text-sm font-medium text-gray-700">
              24/7 Support
            </span>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-1/4 left-16 bg-white rounded-xl shadow-lg p-4 hidden lg:block"
          variants={floatingVariants}
          animate="animate"
          style={{ animationDelay: "2s" }}
        >
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={16} className="text-purple-500" />
            <span className="text-sm font-medium text-gray-700">
              Secure & Private
            </span>
          </div>
        </motion.div>
      </div>
      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{
          y: [0, 10, 0],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Icon name="ChevronDown" size={24} className="text-gray-400" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
