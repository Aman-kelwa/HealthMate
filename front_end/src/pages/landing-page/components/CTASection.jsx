import React from "react";
import { motion } from "framer-motion";
import Button from "../../../components/ui/Button";
import Icon from "../../../components/AppIcon";

const CTASection = () => {
  const handleSignUp = () => {
    // Navigate to signup page (UI only)
    console.log("Navigating to signup page...");
  };

  const handleLearnMore = () => {
    // Scroll to benefits or navigate to features page
    const benefitsSection = document.getElementById("benefits");
    if (benefitsSection) {
      benefitsSection?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-emerald-600 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute -top-24 -right-24 w-48 h-48 bg-white/10 rounded-full blur-xl"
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
          className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-xl"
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
      </div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Main CTA Content */}
          <div className="mb-8">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
              Ready to Transform Your{" "}
              <span className="text-yellow-300">Health Journey?</span>
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8 leading-relaxed">
              Join thousands who are already living healthier, happier lives
              with HealthMate's AI-powered insights.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              variant="default"
              size="lg"
              onClick={handleSignUp}
              className="bg-white text-blue-600 hover:bg-gray-50 px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-lg font-semibold"
            >
              <Icon name="Heart" size={20} className="mr-2" />
              Get Started Free
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleLearnMore}
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full transition-all duration-300 text-lg font-semibold"
            >
              <Icon name="ArrowRight" size={20} className="mr-2" />
              Learn More
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex justify-center items-center space-x-8 text-blue-100">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={20} />
              <span className="text-sm font-medium">Secure & Private</span>
            </div>
            <div className="hidden sm:block w-1 h-6 bg-blue-300 rounded-full"></div>
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={20} />
              <span className="text-sm font-medium">24/7 Support</span>
            </div>
            <div className="hidden sm:block w-1 h-6 bg-blue-300 rounded-full"></div>
            <div className="flex items-center space-x-2">
              <Icon name="Star" size={20} />
              <span className="text-sm font-medium">5-Star Rated</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
