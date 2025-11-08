import React, { useState, useEffect } from "react";
import Icon from "../../../components/AppIcon";

const ProblemSection = () => {
  const [activeScenario, setActiveScenario] = useState(0);

  const scenarios = [
    {
      id: "midnight",
      title: "Midnight Health Worries",
      description:
        "It's 2 AM and you're experiencing chest pain. Is it serious? Should you go to the ER?",
      quote:
        "I spent the whole night googling symptoms and got more scared. I wish I had reliable guidance.",
      author: "Sarah M., Working Mom",
      icon: "Moon",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      id: "appointment",
      title: "Long Doctor Wait Times",
      description:
        "Your symptoms started 3 days ago, but the earliest appointment is in 2 weeks.",
      quote:
        "By the time I got my appointment, I either felt better or much worse. I needed help sooner.",
      author: "Michael R., Business Executive",
      icon: "Calendar",
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600",
    },
    {
      id: "tracking",
      title: "Health Information Chaos",
      description:
        "Scattered notes, forgotten symptoms, and no clear picture of your health patterns.",
      quote:
        "I couldn't remember when my headaches started or what triggered them. My doctor needed details I didn't have.",
      author: "Jennifer L., Teacher",
      icon: "FileQuestion",
      bgColor: "bg-red-50",
      iconColor: "text-red-600",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveScenario((prev) => (prev + 1) % scenarios?.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [scenarios?.length]);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Health Uncertainty Shouldn't Keep You Up at Night
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Millions of people face these common health challenges every day.
            You're not alone in feeling frustrated and uncertain.
          </p>
        </div>

        {/* Scenario Carousel */}
        <div className="relative">
          {/* Scenario Cards */}
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {scenarios?.map((scenario, index) => (
              <div
                key={scenario?.id}
                className={`relative p-8 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                  activeScenario === index
                    ? `${scenario?.bgColor} border-current shadow-xl scale-105`
                    : "bg-white border-border hover:border-primary/30 hover:shadow-lg"
                }`}
                onClick={() => setActiveScenario(index)}
              >
                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${
                    activeScenario === index ? scenario?.bgColor : "bg-gray-100"
                  }`}
                >
                  <Icon
                    name={scenario?.icon}
                    size={32}
                    className={
                      activeScenario === index
                        ? scenario?.iconColor
                        : "text-gray-600"
                    }
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-4">
                  {scenario?.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {scenario?.description}
                </p>

                {/* Quote */}
                <blockquote className="border-l-4 border-primary/30 pl-4 italic text-muted-foreground">
                  "{scenario?.quote}"
                  <footer className="mt-2 text-sm font-medium text-foreground">
                    — {scenario?.author}
                  </footer>
                </blockquote>

                {/* Active Indicator */}
                {activeScenario === index && (
                  <div className="absolute top-4 right-4">
                    <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Carousel Controls */}
          <div className="flex justify-center space-x-2">
            {scenarios?.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveScenario(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  activeScenario === index
                    ? "bg-primary scale-125"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-white rounded-2xl shadow-medical p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-error mb-2">73%</div>
              <p className="text-muted-foreground">
                of people delay seeking medical help due to uncertainty about
                symptoms
              </p>
            </div>
            <div>
              <div className="text-4xl font-bold text-warning mb-2">
                2.5 weeks
              </div>
              <p className="text-muted-foreground">
                average wait time for non-emergency doctor appointments
              </p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">89%</div>
              <p className="text-muted-foreground">
                of patients forget important symptom details during doctor
                visits
              </p>
            </div>
          </div>
        </div>

        {/* Emotional Impact */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-red-50 rounded-full px-8 py-4">
            <Icon name="AlertTriangle" size={24} className="text-red-600" />
            <p className="text-lg font-medium text-red-800">
              Health anxiety affects your sleep, work, and relationships
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
