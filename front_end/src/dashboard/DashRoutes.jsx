import React from "react";
import { Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "../components2/ScrollToTop";
import ErrorBoundary from "../components2/ErrorBoundary";
import NotFound from "../pages2/NotFound";
import AISymptomAnalyzer from "../pages2/ai-symptom-analyzer";
import ProtectedRoute from "../ProtectedRoute";

const DashRoutes = () => {
  return (
    <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* This now matches /dashboard/ */}
        <Route index element={<AISymptomAnalyzer />} />

        {/* This now matches /dashboard/ai-symptom-analyzer */}
        <Route
          path="ai-symptom-analyzer"
          element={
            <ProtectedRoute>
              <AISymptomAnalyzer />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
    </ErrorBoundary>
  );
};

export default DashRoutes;
