import React, { useState } from "react";
import SymptomChatInterface from "./SymptomChatInterface";
import SymptomAnalysisPanel from "./SymptomAnalysisPanel";
import AIRecommendationsPanel from "./AIRecommendationsPanel";
import SymptomTimelineWidget from "./SymptomTimelineWidget";

const HealthDashboard = () => {
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [currentSymptom, setCurrentSymptom] = useState("");

  // Triggered when chatbot finishes analyzing input
  const handleSymptomSubmit = (symptomText) => {
    setCurrentSymptom(symptomText);
    // Simulate AI processing delay (2s)
    setTimeout(() => setShowAnalysis(true), 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      {/* --- Chatbot Section --- */}
      <div
        className={`w-full max-w-3xl transition-all duration-700 ${
          showAnalysis ? "mb-6" : ""
        }`}
      >
        <SymptomChatInterface
          onSymptomSubmit={handleSymptomSubmit}
          isAnalyzing={!showAnalysis}
        />
      </div>

      {/* --- Dashboard Section (hidden until chatbot replies) --- */}
      <div
        className={`w-full max-w-6xl transition-all duration-700 transform overflow-y-auto max-h-[75vh] rounded-xl border border-border bg-surface shadow-lg ${
          showAnalysis
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10 pointer-events-none"
        }`}
      >
        {showAnalysis && (
          <div className="p-6 space-y-6">
            {/* Symptom Analysis */}
            <SymptomAnalysisPanel currentSymptom={currentSymptom} />

            {/* Timeline Widget */}
            <SymptomTimelineWidget selectedSymptom={currentSymptom} />

            {/* AI Recommendations */}
            <AIRecommendationsPanel symptomData={currentSymptom} />
          </div>
        )}
      </div>
    </div>
  );
};

export default HealthDashboard;
