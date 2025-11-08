import React, { useState, useEffect } from "react";
import Button from "../../../components/ui/Button";
import Icon from "../../../components/AppIcon";

const ChatDemoSection = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [showReport, setShowReport] = useState(false);

  const demoConversation = [
    {
      type: "ai",
      message:
        "Hello! I'm your AI Health Assistant. I'm here to help you understand your symptoms and provide guidance. What's bothering you today?",
      timestamp: "2:34 PM",
    },
    {
      type: "user",
      message:
        "I've been having a persistent headache for 3 days, along with some nausea and sensitivity to light.",
      timestamp: "2:35 PM",
    },
    {
      type: "ai",
      message:
        "I understand you're experiencing headache, nausea, and light sensitivity for 3 days. Let me ask a few questions to better assess your situation:\n\n1. On a scale of 1-10, how would you rate the headache pain?\n2. Have you had any fever?\n3. Any recent head injuries or trauma?",
      timestamp: "2:35 PM",
    },
    {
      type: "user",
      message:
        "The pain is about 7/10, no fever, and no recent injuries. It's mostly on the right side of my head.",
      timestamp: "2:36 PM",
    },
    {
      type: "ai",
      message:
        "Based on your symptoms - unilateral headache (7/10), nausea, and light sensitivity lasting 3 days - this pattern suggests a possible migraine episode.\n\n**Immediate Recommendations:**\n• Rest in a dark, quiet room\n• Stay hydrated\n• Apply cold compress to forehead\n• Avoid triggers (bright lights, loud sounds)\n\n**Seek medical attention if:**\n• Pain worsens suddenly\n• Fever develops\n• Vision changes occur\n\nWould you like me to generate a detailed report for your doctor?",
      timestamp: "2:37 PM",
    },
  ];

  const sampleSymptoms = [
    "Persistent headache with nausea",
    "Chest pain during exercise",
    "Recurring stomach pain after meals",
    "Difficulty sleeping and fatigue",
  ];

  useEffect(() => {
    if (currentStep < demoConversation?.length) {
      const timer = setTimeout(() => {
        if (demoConversation?.[currentStep]?.type === "ai") {
          setIsTyping(true);
          setTimeout(() => {
            setIsTyping(false);
            setCurrentStep((prev) => prev + 1);
          }, 2000);
        } else {
          setCurrentStep((prev) => prev + 1);
        }
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [currentStep, demoConversation?.length]);

  const handleTrySymptom = (symptom) => {
    setUserInput(symptom);
    setCurrentStep(0);
    setShowReport(false);
  };

  const handleGenerateReport = () => {
    setShowReport(true);
  };

  const handleStartAssessment = () => {
    const authModal = document.getElementById("auth-modal");
    if (authModal) {
      authModal.style.display = "flex";
    }
  };

  return (
    <section
      id="chat-demo"
      className="py-20 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Experience AI-Powered Health Analysis
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Watch how our AI analyzes symptoms and provides structured health
            insights in real-time
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Chat Interface */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Chat Header */}
            <div className="bg-medical-gradient p-4 text-white">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Icon name="Brain" size={20} color="white" />
                </div>
                <div>
                  <h3 className="font-semibold">AI Health Assistant</h3>
                  <p className="text-sm opacity-90">
                    Online • Analyzing symptoms
                  </p>
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="h-96 overflow-y-auto p-4 space-y-4">
              {demoConversation
                ?.slice(0, currentStep)
                ?.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      message?.type === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                        message?.type === "user"
                          ? "bg-primary text-white"
                          : "bg-gray-100 text-foreground"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line">
                        {message?.message}
                      </p>
                      <p
                        className={`text-xs mt-2 ${
                          message?.type === "user"
                            ? "text-white/70"
                            : "text-muted-foreground"
                        }`}
                      >
                        {message?.timestamp}
                      </p>
                    </div>
                  </div>
                ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <div className="border-t border-border p-4">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e?.target?.value)}
                  placeholder="Describe your symptoms..."
                  className="flex-1 px-4 py-2 border border-border rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button
                  variant="default"
                  size="default"
                  iconName="Send"
                  className="rounded-full px-4"
                />
              </div>
            </div>
          </div>

          {/* Demo Controls & Features */}
          <div className="space-y-8">
            {/* Try Sample Symptoms */}
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">
                Try These Sample Symptoms
              </h3>
              <div className="space-y-3">
                {sampleSymptoms?.map((symptom, index) => (
                  <button
                    key={index}
                    onClick={() => handleTrySymptom(symptom)}
                    className="w-full p-4 text-left bg-white border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-medical"
                  >
                    <div className="flex items-center space-x-3">
                      <Icon
                        name="MessageSquare"
                        size={20}
                        className="text-primary"
                      />
                      <span className="font-medium text-foreground">
                        {symptom}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* AI Analysis Features */}
            <div className="bg-white rounded-xl p-6 shadow-medical">
              <h3 className="text-lg font-bold text-foreground mb-4">
                What Our AI Provides
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="text-success mt-0.5"
                  />
                  <div>
                    <p className="font-medium text-foreground">
                      Symptom Analysis
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Structured assessment of your symptoms
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="text-success mt-0.5"
                  />
                  <div>
                    <p className="font-medium text-foreground">
                      Risk Assessment
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Urgency level and recommendations
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="text-success mt-0.5"
                  />
                  <div>
                    <p className="font-medium text-foreground">Action Plan</p>
                    <p className="text-sm text-muted-foreground">
                      Clear next steps and self-care tips
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Icon
                    name="CheckCircle"
                    size={20}
                    className="text-success mt-0.5"
                  />
                  <div>
                    <p className="font-medium text-foreground">Doctor Report</p>
                    <p className="text-sm text-muted-foreground">
                      Detailed summary for medical visits
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Generate Report Button */}
            {currentStep >= demoConversation?.length && (
              <Button
                variant="outline"
                size="lg"
                onClick={handleGenerateReport}
                iconName="FileText"
                iconPosition="left"
                fullWidth
                className="border-2"
              >
                Generate Sample Health Report
              </Button>
            )}

            {/* Start Assessment CTA */}
            <Button
              variant="default"
              size="lg"
              onClick={handleStartAssessment}
              iconName="ArrowRight"
              iconPosition="right"
              fullWidth
              className="bg-medical-gradient shadow-medical"
            >
              Start Your Health Assessment
            </Button>
          </div>
        </div>

        {/* Sample Report Modal */}
        {showReport && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-foreground">
                    AI Health Analysis Report
                  </h3>
                  <button
                    onClick={() => setShowReport(false)}
                    className="p-1 rounded-md text-muted-foreground hover:text-foreground"
                  >
                    <Icon name="X" size={20} />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">
                      Symptom Summary
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Unilateral headache (7/10 severity), nausea, photophobia,
                      3-day duration
                    </p>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">
                      Possible Condition
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Migraine episode (moderate confidence based on symptom
                      pattern)
                    </p>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">
                      Recommendations
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Rest in dark, quiet environment</li>
                      <li>• Maintain hydration</li>
                      <li>• Monitor for worsening symptoms</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex space-x-3">
                  <Button
                    variant="default"
                    onClick={handleStartAssessment}
                    iconName="Heart"
                    iconPosition="left"
                    className="flex-1"
                  >
                    Get Your Real Report
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowReport(false)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ChatDemoSection;
