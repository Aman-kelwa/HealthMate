import React, { useState, useEffect } from "react";
import Button from "./Button";
import Input from "./Input";
import Icon from "../AppIcon";

const AuthModal = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState("email"); // email, interests, demographics, success
  const [formData, setFormData] = useState({
    email: "",
    interests: [],
    age: "",
    gender: "",
    healthGoals: [],
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Check if modal should be visible
    const authModal = document.getElementById("auth-modal");
    if (authModal) {
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (
            mutation.type === "attributes" &&
            mutation.attributeName === "style"
          ) {
            setIsVisible(authModal.style.display === "flex");
          }
        });
      });
      observer?.observe(authModal, { attributes: true });
      return () => observer?.disconnect();
    }
  }, []);

  const closeModal = () => {
    const authModal = document.getElementById("auth-modal");
    if (authModal) {
      authModal.style.display = "none";
    }
    setCurrentStep("email");
    setFormData({
      email: "",
      interests: [],
      age: "",
      gender: "",
      healthGoals: [],
    });
    setErrors({});
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleArrayToggle = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev?.[field]?.includes(value)
        ? prev?.[field]?.filter((item) => item !== value)
        : [...prev?.[field], value],
    }));
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex?.test(email);
  };

  const handleNextStep = async () => {
    setIsLoading(true);

    // Validation
    const newErrors = {};

    if (currentStep === "email") {
      if (!formData?.email) {
        newErrors.email = "Email is required";
      } else if (!validateEmail(formData?.email)) {
        newErrors.email = "Please enter a valid email";
      }
    } else if (currentStep === "interests") {
      if (formData?.interests?.length === 0) {
        newErrors.interests = "Please select at least one health interest";
      }
    } else if (currentStep === "demographics") {
      if (!formData?.age) {
        newErrors.age = "Age is required";
      }
      if (!formData?.gender) {
        newErrors.gender = "Gender is required";
      }
    }

    if (Object.keys(newErrors)?.length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (currentStep === "email") {
      setCurrentStep("interests");
    } else if (currentStep === "interests") {
      setCurrentStep("demographics");
    } else if (currentStep === "demographics") {
      setCurrentStep("success");
    }

    setIsLoading(false);
  };

  const healthInterests = [
    { id: "symptoms", label: "Symptom Tracking", icon: "Activity" },
    { id: "nutrition", label: "Nutrition Guidance", icon: "Apple" },
    { id: "fitness", label: "Fitness Monitoring", icon: "Dumbbell" },
    { id: "mental", label: "Mental Health", icon: "Brain" },
    { id: "chronic", label: "Chronic Conditions", icon: "Heart" },
    { id: "preventive", label: "Preventive Care", icon: "Shield" },
  ];

  const healthGoals = [
    { id: "weight", label: "Weight Management", icon: "Target" },
    { id: "energy", label: "Increase Energy", icon: "Zap" },
    { id: "sleep", label: "Better Sleep", icon: "Moon" },
    { id: "stress", label: "Reduce Stress", icon: "Smile" },
    { id: "immunity", label: "Boost Immunity", icon: "Shield" },
    { id: "longevity", label: "Healthy Aging", icon: "Calendar" },
  ];

  const renderStepContent = () => {
    switch (currentStep) {
      case "email":
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Mail" size={32} className="text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Get Started with DoctorAI
              </h2>
              <p className="text-muted-foreground">
                Enter your email to begin your personalized health journey
              </p>
            </div>
            <Input
              type="email"
              label="Email Address"
              placeholder="Enter your email"
              value={formData?.email}
              onChange={(e) => handleInputChange("email", e?.target?.value)}
              error={errors?.email}
              required
            />
            <div className="text-xs text-muted-foreground text-center">
              <Icon name="Lock" size={12} className="inline mr-1" />
              Your data is protected by HIPAA-compliant encryption
            </div>
          </div>
        );

      case "interests":
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Heart" size={32} className="text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                What interests you most?
              </h2>
              <p className="text-muted-foreground">
                Select your health priorities to personalize your experience
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {healthInterests?.map((interest) => (
                <button
                  key={interest?.id}
                  onClick={() => handleArrayToggle("interests", interest?.id)}
                  className={`p-4 rounded-lg border-2 transition-medical text-left ${
                    formData?.interests?.includes(interest?.id)
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon name={interest?.icon} size={20} className="mb-2" />
                  <div className="font-medium text-sm">{interest?.label}</div>
                </button>
              ))}
            </div>
            {errors?.interests && (
              <p className="text-error text-sm">{errors?.interests}</p>
            )}
          </div>
        );

      case "demographics":
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="User" size={32} className="text-secondary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Tell us about yourself
              </h2>
              <p className="text-muted-foreground">
                This helps us provide more accurate health insights
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input
                type="number"
                label="Age"
                placeholder="Your age"
                value={formData?.age}
                onChange={(e) => handleInputChange("age", e?.target?.value)}
                error={errors?.age}
                required
              />

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Gender
                </label>
                <div className="space-y-2">
                  {["Male", "Female", "Other", "Prefer not to say"]?.map(
                    (gender) => (
                      <button
                        key={gender}
                        onClick={() => handleInputChange("gender", gender)}
                        className={`w-full p-2 text-left rounded-md border transition-medical ${
                          formData?.gender === gender
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-border hover:border-primary/50 text-muted-foreground"
                        }`}
                      >
                        {gender}
                      </button>
                    )
                  )}
                </div>
                {errors?.gender && (
                  <p className="text-error text-sm">{errors?.gender}</p>
                )}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-3 block">
                Health Goals (Optional)
              </label>
              <div className="grid grid-cols-2 gap-2">
                {healthGoals?.map((goal) => (
                  <button
                    key={goal?.id}
                    onClick={() => handleArrayToggle("healthGoals", goal?.id)}
                    className={`p-3 rounded-md border transition-medical text-left ${
                      formData?.healthGoals?.includes(goal?.id)
                        ? "border-accent bg-accent/5 text-accent"
                        : "border-border hover:border-accent/50 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon name={goal?.icon} size={16} className="mb-1" />
                    <div className="text-xs font-medium">{goal?.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case "success":
        return (
          <div className="space-y-6 text-center">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto">
              <Icon name="CheckCircle" size={40} className="text-success" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Welcome to DoctorAI!
              </h2>
              <p className="text-muted-foreground mb-4">
                Your account has been created successfully. You can now access
                personalized health insights.
              </p>
            </div>

            <div className="bg-muted rounded-lg p-4 text-left">
              <h3 className="font-semibold text-foreground mb-2">
                What's next?
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center">
                  <Icon name="Check" size={16} className="text-success mr-2" />
                  Complete your health profile
                </li>
                <li className="flex items-center">
                  <Icon name="Check" size={16} className="text-success mr-2" />
                  Try the AI symptom checker
                </li>
                <li className="flex items-center">
                  <Icon name="Check" size={16} className="text-success mr-2" />
                  Set up health monitoring
                </li>
              </ul>
            </div>

            <Button
              variant="default"
              size="lg"
              onClick={closeModal}
              iconName="ArrowRight"
              iconPosition="right"
              fullWidth
              className="bg-medical-gradient"
            >
              Start Health Journey
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      id="auth-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      style={{ display: "none" }}
      onClick={(e) => e?.target === e?.currentTarget && closeModal()}
    >
      <div className="bg-background rounded-xl shadow-xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-medical-gradient rounded flex items-center justify-center">
                <Icon name="Heart" size={14} color="white" />
              </div>
              <span className="font-semibold text-foreground">DoctorAI</span>
            </div>
            <button
              onClick={closeModal}
              className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-medical"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          {/* Progress Indicator */}
          {currentStep !== "success" && (
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                <span>
                  Step{" "}
                  {currentStep === "email"
                    ? 1
                    : currentStep === "interests"
                    ? 2
                    : 3}{" "}
                  of 3
                </span>
                <span>
                  {currentStep === "email"
                    ? 33
                    : currentStep === "interests"
                    ? 67
                    : 100}
                  %
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-medical-gradient h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${
                      currentStep === "email"
                        ? 33
                        : currentStep === "interests"
                        ? 67
                        : 100
                    }%`,
                  }}
                />
              </div>
            </div>
          )}

          {/* Content */}
          {renderStepContent()}

          {/* Actions */}
          {currentStep !== "success" && (
            <div className="mt-6 space-y-3">
              <Button
                variant="default"
                size="lg"
                onClick={handleNextStep}
                loading={isLoading}
                iconName="ArrowRight"
                iconPosition="right"
                fullWidth
                className="bg-medical-gradient"
              >
                {currentStep === "demographics" ? "Complete Setup" : "Continue"}
              </Button>

              {currentStep !== "email" && (
                <Button
                  variant="ghost"
                  onClick={() => {
                    if (currentStep === "interests") setCurrentStep("email");
                    else if (currentStep === "demographics")
                      setCurrentStep("interests");
                  }}
                  fullWidth
                >
                  Back
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
