import React, { useState } from "react";
import Button from "../../../components/ui/Button";
import Icon from "../../../components/AppIcon";
import Image from "../../../components/AppImage";

const SolutionSection = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      id: "symptom-checker",
      title: "AI Symptom Checker",
      description:
        "Advanced AI analyzes your symptoms using medical knowledge from thousands of conditions",
      accuracy: "94.2%",
      accuracyLabel: "Diagnostic Accuracy",
      icon: "Stethoscope",
      image: "https://images.unsplash.com/photo-1645684922842-87793d0b25df",
      imageAlt:
        "Medical professional using digital tablet with health analytics dashboard displaying patient data",
      features: [
        "Natural language symptom input",
        "Multi-symptom correlation analysis",
        "Risk stratification and urgency assessment",
        "Evidence-based recommendations",
      ],

      stats: {
        conditions: "10,000+",
        consultations: "500K+",
        satisfaction: "96%",
      },
    },
    {
      id: "health-tracking",
      title: "Health Tracking Dashboard",
      description:
        "Comprehensive health monitoring with intelligent insights and pattern recognition",
      accuracy: "98.7%",
      accuracyLabel: "Data Accuracy",
      icon: "Activity",
      image: "https://images.unsplash.com/photo-1724833256463-26b199dc1b69",
      imageAlt:
        "Modern healthcare dashboard on computer screen showing colorful health metrics charts and patient vitals",
      features: [
        "Symptom timeline tracking",
        "Medication and treatment logging",
        "Vital signs monitoring",
        "Health trend analysis",
      ],

      stats: {
        metrics: "50+",
        tracking: "24/7",
        insights: "Daily",
      },
    },
    {
      id: "personalized-reports",
      title: "Personalized Reports",
      description:
        "Doctor-ready health summaries with actionable insights and medical recommendations",
      accuracy: "99.1%",
      accuracyLabel: "Report Completeness",
      icon: "FileText",
      image: "https://images.unsplash.com/photo-1666886573531-48d2e3c2b684",
      imageAlt:
        "Healthcare professional reviewing detailed medical report on tablet with patient health data and charts",
      features: [
        "Comprehensive health summaries",
        "Symptom correlation reports",
        "Treatment response tracking",
        "Shareable medical documents",
      ],

      stats: {
        reports: "1M+",
        doctors: "5,000+",
        time_saved: "75%",
      },
    },
  ];

  const handleStartAssessment = () => {
    const authModal = document.getElementById("auth-modal");
    if (authModal) {
      authModal.style.display = "flex";
    }
  };

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Your Complete AI Health Solution
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Three powerful tools working together to give you confidence in your
            health decisions
          </p>
        </div>

        {/* Feature Navigation */}
        <div className="flex flex-col sm:flex-row justify-center mb-12 bg-gray-100 rounded-2xl p-2">
          {features?.map((feature, index) => (
            <button
              key={feature?.id}
              onClick={() => setActiveFeature(index)}
              className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 rounded-xl transition-all duration-200 ${
                activeFeature === index
                  ? "bg-white shadow-md text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon name={feature?.icon} size={20} />
              <span className="font-medium hidden sm:inline">
                {feature?.title}
              </span>
            </button>
          ))}
        </div>

        {/* Active Feature Display */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Feature Content */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Icon
                    name={features?.[activeFeature]?.icon}
                    size={24}
                    className="text-primary"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    {features?.[activeFeature]?.title}
                  </h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-2xl font-bold text-success">
                      {features?.[activeFeature]?.accuracy}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {features?.[activeFeature]?.accuracyLabel}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {features?.[activeFeature]?.description}
              </p>
            </div>

            {/* Feature List */}
            <div className="space-y-4">
              {features?.[activeFeature]?.features?.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="text-success mt-0.5 flex-shrink-0"
                  />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-4 p-6 bg-gray-50 rounded-xl">
              {Object.entries(features?.[activeFeature]?.stats)?.map(
                ([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">
                      {value}
                    </div>
                    <div className="text-sm text-muted-foreground capitalize">
                      {key?.replace("_", " ")}
                    </div>
                  </div>
                )
              )}
            </div>

            {/* CTA Button */}
            <Button
              variant="default"
              size="lg"
              onClick={handleStartAssessment}
              iconName="ArrowRight"
              iconPosition="right"
              className="bg-medical-gradient shadow-medical"
            >
              Try {features?.[activeFeature]?.title}
            </Button>
          </div>

          {/* Feature Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-50 to-emerald-50 rounded-2xl p-8 shadow-xl">
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src={features?.[activeFeature]?.image}
                  alt={features?.[activeFeature]?.imageAlt}
                  className="w-full h-64 object-cover"
                />

                {/* Overlay Elements */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

                {/* Feature Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                  <div className="flex items-center space-x-2">
                    <Icon
                      name={features?.[activeFeature]?.icon}
                      size={16}
                      className="text-primary"
                    />
                    <span className="text-sm font-medium text-foreground">
                      Live Demo
                    </span>
                  </div>
                </div>

                {/* Accuracy Badge */}
                <div className="absolute top-4 right-4 bg-success/90 backdrop-blur-sm rounded-lg px-3 py-2">
                  <div className="text-sm font-bold text-white">
                    {features?.[activeFeature]?.accuracy}
                  </div>
                </div>
              </div>

              {/* Interactive Elements */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-foreground">
                      System Status
                    </span>
                  </div>
                  <span className="text-sm text-success font-medium">
                    Online
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
                  <div className="flex items-center space-x-3">
                    <Icon name="Users" size={16} className="text-primary" />
                    <span className="text-sm font-medium text-foreground">
                      Active Users
                    </span>
                  </div>
                  <span className="text-sm text-primary font-medium">
                    2,847
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4 animate-bounce">
              <Icon name="Sparkles" size={20} className="text-warning" />
            </div>

            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4">
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} className="text-success" />
                <span className="text-sm font-medium text-foreground">
                  HIPAA Secure
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
