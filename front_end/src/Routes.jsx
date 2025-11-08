import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./pages/NotFound";
import LandingPage from "./pages/landing-page";
import SignUpPage from "./pages/sign-up-page";
import LoginPage from "./pages/login-page";
// import DashRoutes from "./DashRoutes";
import DashRoutes from "./dashboard/DashRoutes";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <RouterRoutes>
          {/* Define your route here */}

          <Route path="/" element={<LandingPage />} />
          <Route
            path="/landing-page"
            element={
              <PublicRoute>
                <LandingPage />
              </PublicRoute>
            }
          />
          {/* <Route path="/landing-page" element={<LandingPage />} /> */}

          {/* updated */}

          {/* <Route path="/sign-up-page" element={<SignUpPage />} /> */}

          <Route
            path="/sign-up-page"
            element={
              <PublicRoute>
                <SignUpPage />
              </PublicRoute>
            }
          />

          <Route
            path="/login-page"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />
          {/* <Route path="/login-page" element={<LoginPage />} /> */}
          {/* <Route path="/dashboard/*" element={<DashRoutes />} /> */}
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute>
                <DashRoutes />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
