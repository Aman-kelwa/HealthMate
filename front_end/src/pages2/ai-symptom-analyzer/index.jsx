import React, { useState } from "react";
import { Helmet } from "react-helmet";
import Icon from "../../components2/AppIcon";
import Button from "../../components2/ui/Button";

import SymptomChatInterface from "./components/SymptomChatInterface";
import SymptomAnalysisPanel from "./components/SymptomAnalysisPanel";
import SymptomControlBar from "./components/SymptomControlBar";
import SymptomTimelineWidget from "./components/SymptomTimelineWidget";
import AIRecommendationsPanel from "./components/AIRecommendationsPanel";

const AISymptomAnalyzer = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentSymptom, setCurrentSymptom] = useState(null);
  const [showDashboard, setShowDashboard] = useState(false);
  const [analysisFilters, setAnalysisFilters] = useState({
    category: "all",
    timeRange: "7d",
  });

  // 🧠 Handle user submitting a symptom to chatbot
  const handleSymptomSubmit = (symptomText) => {
    setCurrentSymptom(symptomText);
    setIsAnalyzing(true);

    // Simulate AI response delay, then show dashboard
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowDashboard(true);
    }, 2500);
  };

  const handleFilterChange = (filters) => {
    setAnalysisFilters(filters);
  };

  const handleExport = (exportData) => {
    console.log("Exporting data:", exportData);
  };

  return (
    <>
      <Helmet>
        <title>AI Health Analyzer - Complete Health Assessment</title>
        <meta
          name="description"
          content="AI-powered health analysis with symptom tracking, nutrition analytics, and personalized recommendations."
        />
      </Helmet>

      <div className="min-h-screen bg-background p-4 space-y-6 transition-all duration-700">
        {/* Control Bar */}
        <SymptomControlBar
          onFilterChange={handleFilterChange}
          onExport={handleExport}
        />

        {/* Main Chatbot + Dashboard */}
        <div className="flex flex-col lg:flex-row gap-6 transition-all duration-700">
          {/* Left: Chatbot always visible */}
          <div
            className={`w-full lg:w-1/2 transition-all duration-700 ${
              showDashboard ? "opacity-100" : "opacity-100"
            }`}
          >
            <SymptomChatInterface
              onSymptomSubmit={handleSymptomSubmit}
              isAnalyzing={isAnalyzing}
            />
          </div>

          {/* Right: Appears after chatbot reply */}
          <div
            className={`w-full lg:w-1/2 transition-all duration-700 transform ${
              showDashboard
                ? "opacity-100 translate-y-0"
                : "opacity-0 pointer-events-none translate-y-4"
            }`}
          >
            {showDashboard && (
              <SymptomAnalysisPanel currentSymptom={currentSymptom} />
            )}
          </div>
        </div>

        {/* Bottom Section (Timeline + AI Recommendations) */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-700 transform ${
            showDashboard
              ? "opacity-100 translate-y-0"
              : "opacity-0 pointer-events-none translate-y-4"
          }`}
        >
          {showDashboard && (
            <>
              <div>
                <SymptomTimelineWidget selectedSymptom={currentSymptom} />
              </div>
              <div>
                <AIRecommendationsPanel symptomData={currentSymptom} />
              </div>
            </>
          )}
        </div>

        {/* Health Overview */}
        <div
          className={`bg-surface rounded-lg border border-border p-6 transition-all duration-700 ${
            showDashboard ? "opacity-100" : "opacity-0 translate-y-6"
          }`}
        >
          {showDashboard && (
            <>
              <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Health Overview Dashboard
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Complete health analysis and monitoring
                  </p>
                </div>
                <div className="flex items-center space-x-2 px-3 py-1.5 bg-green-100 text-green-600 rounded-full text-sm">
                  <Icon name="Activity" size={14} />
                  <span>All Systems Active</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {[
                  { label: "Heart Rate", value: "72 BPM", status: "Normal" },
                  { label: "Temperature", value: "98.6°F", status: "Normal" },
                  {
                    label: "Blood Pressure",
                    value: "120/80",
                    status: "Optimal",
                  },
                  { label: "Hydration", value: "85%", status: "Good" },
                  { label: "Sleep Quality", value: "7.2h", status: "Good" },
                  { label: "Energy Level", value: "78%", status: "High" },
                ].map((metric, i) => (
                  <div
                    key={i}
                    className="bg-muted/30 rounded-lg p-4 border border-border"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">
                        {metric.label}
                      </span>
                    </div>
                    <div className="text-lg font-bold text-foreground">
                      {metric.value}
                    </div>
                    <div className="text-sm text-success">{metric.status}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Privacy Section */}
        <div
          className={`bg-muted/30 border border-border rounded-lg p-6 space-y-3 transition-all duration-700 ${
            showDashboard ? "opacity-100" : "opacity-0 translate-y-6"
          }`}
        >
          {showDashboard && (
            <div className="flex items-start space-x-3">
              <Icon name="Shield" size={20} className="text-primary mt-1" />
              <div>
                <h3 className="font-medium text-foreground mb-1">
                  Privacy & Security
                </h3>
                <p className="text-sm text-muted-foreground">
                  Your health data is encrypted and processed securely. This AI
                  analysis provides health insights for informational purposes
                  only. Always consult healthcare providers for medical
                  concerns.
                </p>
                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Lock" size={12} />
                    <span>HIPAA Compliant</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Shield" size={12} />
                    <span>End-to-End Encrypted</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Eye" size={12} />
                    <span>No Data Sharing</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Brain" size={12} />
                    <span>AI-Powered Analysis</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* AI Analysis Loader */}
        {isAnalyzing && (
          <div className="fixed bottom-6 right-6 z-50 bg-primary text-primary-foreground px-5 py-3 rounded-lg shadow-lg flex items-center space-x-3">
            <div className="w-5 h-5 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin"></div>
            <div>
              <div className="font-medium text-sm">
                AI Health Analysis in Progress
              </div>
              <div className="text-xs opacity-80">
                Processing your health data...
              </div>
            </div>
          </div>
        )}

        {/* Floating Buttons (Always visible) */}
        {/* <div className="fixed bottom-6 left-6 z-40 flex flex-col space-y-3">
          <Button size="icon" className="w-12 h-12 rounded-full shadow">
            <Icon name="Plus" size={20} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="w-12 h-12 rounded-full shadow"
          >
            <Icon name="Mic" size={20} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="w-12 h-12 rounded-full shadow"
          >
            <Icon name="Phone" size={20} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="w-12 h-12 rounded-full shadow"
          >
            <Icon name="Apple" size={20} />
          </Button>
        </div> */}
      </div>
    </>
  );
};

export default AISymptomAnalyzer;
