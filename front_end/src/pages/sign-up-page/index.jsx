import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import RegistrationForm from "./components/RegistrationForm";
import TrustBadges from "./components/TrustBadges";
import ProgressIndicator from "./components/ProgressIndicator";
import Icon from "../../components/AppIcon";

const SignUpPage = () => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate("/");
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1,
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 flex items-center justify-center px-4 py-8">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-300/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-300/20 rounded-full blur-3xl"></div>
      </div>
      <motion.div
        className="relative w-full max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div className="text-center mb-8" variants={itemVariants}>
          {/* Back Button */}
          <button
            onClick={handleBackToHome}
            className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6 transition-colors duration-300"
          >
            <Icon name="ArrowLeft" size={20} />
            <span className="font-medium">Back to Home</span>
          </button>

          {/* Logo */}
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
              <Icon name="Heart" size={28} color="white" />
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
              HealthMate
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Start Your Health Journey Today
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get immediate access to AI health insights with our streamlined
            registration process. Join thousands who trust HealthMate for their
            wellness journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1  gap-8 items-start">
          {/* Left Side - Trust Elements */}
          <motion.div className="lg:order-1 space-y-6" variants={itemVariants}>
            <TrustBadges />
            <ProgressIndicator currentStep={1} totalSteps={3} />
          </motion.div>

          {/* Center - Registration Form */}
          <motion.div
            className="lg:order-2 lg:col-span-2"
            variants={itemVariants}
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20">
              <RegistrationForm />
            </div>
          </motion.div>
        </div>

        {/* Bottom Links */}
        <motion.div
          className="text-center mt-8 space-y-4"
          variants={itemVariants}
        >
          <p className="text-gray-600">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login-page")}
              className="text-blue-600 hover:text-blue-700 font-semibold transition-colors duration-300"
            >
              Sign In
            </button>
          </p>

          <button className="text-gray-500 hover:text-gray-700 transition-colors duration-300">
            Continue as Guest (Limited Features)
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SignUpPage;
