import React, { useState, useEffect } from "react";
import Button from "./Button";
import Icon from "../AppIcon";

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentMessage, setCurrentMessage] = useState("demo");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement?.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);

      // Show CTA after scrolling 20% of the page
      setIsVisible(progress > 20);

      // Change message based on scroll position and current section
      const heroSection = document.getElementById("home");
      const featuresSection = document.getElementById("features");
      const pricingSection = document.getElementById("pricing");

      if (heroSection && scrollTop < heroSection?.offsetHeight) {
        setCurrentMessage("demo");
      } else if (
        featuresSection &&
        scrollTop >= featuresSection?.offsetTop &&
        scrollTop < featuresSection?.offsetTop + featuresSection?.offsetHeight
      ) {
        setCurrentMessage("try");
      } else if (pricingSection && scrollTop >= pricingSection?.offsetTop) {
        setCurrentMessage("signup");
      } else {
        setCurrentMessage("demo");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getMessageConfig = () => {
    switch (currentMessage) {
      case "demo":
        return {
          text: "Try Free Demo",
          icon: "Play",
          action: () => {
            const demoSection = document.getElementById("demo");
            if (demoSection) {
              demoSection?.scrollIntoView({ behavior: "smooth" });
            }
          },
        };
      case "try":
        return {
          text: "Start Health Check",
          icon: "Heart",
          action: () => {
            const authModal = document.getElementById("auth-modal");
            if (authModal) {
              authModal.style.display = "flex";
            }
          },
        };
      case "signup":
        return {
          text: "Get Started Now",
          icon: "ArrowRight",
          action: () => {
            const authModal = document.getElementById("auth-modal");
            if (authModal) {
              authModal.style.display = "flex";
            }
          },
        };
      default:
        return {
          text: "Get Started",
          icon: "ArrowRight",
          action: () => {
            const authModal = document.getElementById("auth-modal");
            if (authModal) {
              authModal.style.display = "flex";
            }
          },
        };
    }
  };

  const messageConfig = getMessageConfig();

  if (!isVisible) return null;

  return (
    <>
      {/* Desktop Floating CTA */}
      <div className="hidden lg:block fixed bottom-8 right-8 z-30">
        <div className="bg-background border border-border rounded-full shadow-medical p-1 transition-medical hover:shadow-lg">
          <Button
            variant="default"
            size="lg"
            onClick={messageConfig?.action}
            iconName={messageConfig?.icon}
            iconPosition="right"
            className="rounded-full px-6 py-3 shadow-none bg-medical-gradient hover:opacity-90"
          >
            {messageConfig?.text}
          </Button>
        </div>
      </div>
      {/* Mobile Sticky Bottom CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-background border-t border-border shadow-lg">
        <div className="px-4 py-3">
          <Button
            variant="default"
            size="lg"
            onClick={messageConfig?.action}
            iconName={messageConfig?.icon}
            iconPosition="right"
            fullWidth
            className="bg-medical-gradient hover:opacity-90 shadow-medical"
          >
            {messageConfig?.text}
          </Button>
        </div>

        {/* Progress indicator for mobile */}
        <div
          className="absolute top-0 left-0 h-1 bg-primary transition-all duration-300 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      {/* Secondary Action Button (Desktop Only) */}
      <div className="hidden lg:block fixed bottom-8 right-32 z-30">
        <div className="bg-background border border-border rounded-full shadow-chat p-1 transition-medical hover:shadow-md">
          <Button
            variant="outline"
            size="default"
            onClick={() => {
              const chatDemo = document.getElementById("chat-demo");
              if (chatDemo) {
                chatDemo?.scrollIntoView({ behavior: "smooth" });
              }
            }}
            iconName="MessageCircle"
            iconPosition="left"
            className="rounded-full px-4 py-2 shadow-none"
          >
            Chat Demo
          </Button>
        </div>
      </div>
      {/* Health Tip Tooltip (appears occasionally) */}
      {scrollProgress > 50 && scrollProgress < 60 && (
        <div className="hidden lg:block fixed bottom-32 right-8 z-30 max-w-xs">
          <div className="bg-accent text-accent-foreground rounded-lg p-3 shadow-medical relative">
            <div className="flex items-start space-x-2">
              <Icon
                name="Lightbulb"
                size={16}
                className="mt-0.5 flex-shrink-0"
              />
              <div className="text-sm">
                <p className="font-medium">Health Tip</p>
                <p className="text-xs opacity-90">
                  Regular health monitoring can detect issues early!
                </p>
              </div>
            </div>
            <div className="absolute bottom-0 right-4 transform translate-y-full">
              <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-accent"></div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingCTA;
