import React, { useState } from "react";
import Button from "../../../components/ui/Button";
import Icon from "../../../components/AppIcon";

const PricingSection = () => {
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [savingsCalculator, setSavingsCalculator] = useState({
    erVisits: 2,
    urgentCare: 3,
    doctorVisits: 4,
  });

  const plans = [
    {
      id: "free",
      name: "Basic Health Tracker",
      price: { monthly: 0, yearly: 0 },
      description: "Perfect for getting started with AI health insights",
      features: [
        "Basic symptom checker (5 assessments/month)",
        "Simple health tracking",
        "Basic health reports",
        "Community support",
        "Mobile app access",
      ],
      limitations: [
        "Limited AI analysis depth",
        "No trend analysis",
        "Basic export options",
      ],
      cta: "Start Free",
      popular: false,
      color: "border-gray-200",
    },
    {
      id: "premium",
      name: "Complete Health Companion",
      price: { monthly: 19.99, yearly: 199.99 },
      description: "Comprehensive AI-powered health management for individuals",
      features: [
        "Unlimited AI symptom analysis",
        "Advanced health tracking & trends",
        "Personalized health insights",
        "Doctor-ready reports",
        "Priority support",
        "Family health profiles (up to 4)",
        "Medication tracking",
        "Health goal setting",
        "Export to all formats",
      ],
      limitations: [],
      cta: "Start Premium Trial",
      popular: true,
      color: "border-primary",
      savings: "Save $40/year",
    },
    {
      id: "family",
      name: "Family Health Hub",
      price: { monthly: 39.99, yearly: 399.99 },
      description: "Complete health management for families and caregivers",
      features: [
        "Everything in Premium",
        "Unlimited family members",
        "Caregiver dashboard",
        "Family health insights",
        "Shared health reports",
        "Emergency contact integration",
        "Pediatric health tracking",
        "Elder care monitoring",
        "Family health calendar",
        "Dedicated family support",
      ],
      limitations: [],
      cta: "Start Family Plan",
      popular: false,
      color: "border-accent",
      savings: "Save $80/year",
    },
  ];

  const calculateSavings = () => {
    const costs = {
      erVisit: 1500,
      urgentCare: 300,
      doctorVisit: 200,
    };

    const totalCosts =
      savingsCalculator?.erVisits * costs?.erVisit +
      savingsCalculator?.urgentCare * costs?.urgentCare +
      savingsCalculator?.doctorVisits * costs?.doctorVisit;

    const potentialSavings = Math.floor(totalCosts * 0.3); // 30% potential savings
    return { totalCosts, potentialSavings };
  };

  const { totalCosts, potentialSavings } = calculateSavings();

  const handleStartTrial = (planId) => {
    const authModal = document.getElementById("auth-modal");
    if (authModal) {
      authModal.style.display = "flex";
    }
  };

  const comparisonFeatures = [
    {
      feature: "AI Symptom Analysis",
      free: "5/month",
      premium: "Unlimited",
      family: "Unlimited",
    },
    {
      feature: "Health Tracking",
      free: "Basic",
      premium: "Advanced",
      family: "Advanced",
    },
    {
      feature: "Health Reports",
      free: "Basic",
      premium: "Detailed",
      family: "Detailed + Family",
    },
    {
      feature: "Family Profiles",
      free: "1",
      premium: "4",
      family: "Unlimited",
    },
    { feature: "Trend Analysis", free: "✗", premium: "✓", family: "✓" },
    { feature: "Doctor Integration", free: "✗", premium: "✓", family: "✓" },
    {
      feature: "Priority Support",
      free: "✗",
      premium: "✓",
      family: "✓ + Dedicated",
    },
    {
      feature: "Data Export",
      free: "PDF only",
      premium: "All formats",
      family: "All formats",
    },
  ];

  return (
    <section
      id="pricing"
      className="py-20 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Choose Your Health Journey
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Start free and upgrade as your health tracking needs grow. All plans
            include our core AI health insights.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-white rounded-full p-1 shadow-medical">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                billingCycle === "monthly"
                  ? "bg-primary text-white shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                billingCycle === "yearly"
                  ? "bg-primary text-white shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Yearly
              <span className="ml-2 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans?.map((plan) => (
            <div
              key={plan?.id}
              className={`relative bg-white rounded-2xl shadow-xl p-8 border-2 ${
                plan?.color
              } ${plan?.popular ? "scale-105 shadow-2xl" : ""}`}
            >
              {/* Popular Badge */}
              {plan?.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-white px-6 py-2 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {plan?.name}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {plan?.description}
                </p>

                <div className="mb-4">
                  <span className="text-4xl font-bold text-foreground">
                    $
                    {billingCycle === "monthly"
                      ? plan?.price?.monthly
                      : (plan?.price?.yearly / 12)?.toFixed(2)}
                  </span>
                  <span className="text-muted-foreground">/month</span>
                </div>

                {billingCycle === "yearly" && plan?.savings && (
                  <div className="text-sm text-success font-medium">
                    {plan?.savings}
                  </div>
                )}
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {plan?.features?.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Icon
                      name="Check"
                      size={16}
                      className="text-success mt-1 flex-shrink-0"
                    />
                    <span className="text-sm text-foreground">{feature}</span>
                  </div>
                ))}

                {plan?.limitations?.length > 0 && (
                  <div className="pt-4 border-t border-border">
                    {plan?.limitations?.map((limitation, index) => (
                      <div
                        key={index}
                        className="flex items-start space-x-3 mb-2"
                      >
                        <Icon
                          name="X"
                          size={16}
                          className="text-muted-foreground mt-1 flex-shrink-0"
                        />
                        <span className="text-sm text-muted-foreground">
                          {limitation}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* CTA Button */}
              <Button
                variant={plan?.popular ? "default" : "outline"}
                size="lg"
                onClick={() => handleStartTrial(plan?.id)}
                fullWidth
                iconName="ArrowRight"
                iconPosition="right"
                className={
                  plan?.popular ? "bg-medical-gradient shadow-medical" : ""
                }
              >
                {plan?.cta}
              </Button>

              {plan?.id !== "free" && (
                <p className="text-xs text-muted-foreground text-center mt-3">
                  14-day free trial • Cancel anytime
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Healthcare Savings Calculator */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">
            Calculate Your Potential Healthcare Savings
          </h3>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Calculator Inputs */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-foreground mb-4">
                How many times per year do you typically:
              </h4>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <label className="font-medium text-foreground">
                      Visit Emergency Room
                    </label>
                    <p className="text-sm text-muted-foreground">
                      Average cost: $1,500 per visit
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() =>
                        setSavingsCalculator((prev) => ({
                          ...prev,
                          erVisits: Math.max(0, prev?.erVisits - 1),
                        }))
                      }
                      className="w-8 h-8 bg-white border border-border rounded-full flex items-center justify-center"
                    >
                      <Icon name="Minus" size={16} />
                    </button>
                    <span className="w-8 text-center font-bold">
                      {savingsCalculator?.erVisits}
                    </span>
                    <button
                      onClick={() =>
                        setSavingsCalculator((prev) => ({
                          ...prev,
                          erVisits: prev?.erVisits + 1,
                        }))
                      }
                      className="w-8 h-8 bg-white border border-border rounded-full flex items-center justify-center"
                    >
                      <Icon name="Plus" size={16} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <label className="font-medium text-foreground">
                      Visit Urgent Care
                    </label>
                    <p className="text-sm text-muted-foreground">
                      Average cost: $300 per visit
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() =>
                        setSavingsCalculator((prev) => ({
                          ...prev,
                          urgentCare: Math.max(0, prev?.urgentCare - 1),
                        }))
                      }
                      className="w-8 h-8 bg-white border border-border rounded-full flex items-center justify-center"
                    >
                      <Icon name="Minus" size={16} />
                    </button>
                    <span className="w-8 text-center font-bold">
                      {savingsCalculator?.urgentCare}
                    </span>
                    <button
                      onClick={() =>
                        setSavingsCalculator((prev) => ({
                          ...prev,
                          urgentCare: prev?.urgentCare + 1,
                        }))
                      }
                      className="w-8 h-8 bg-white border border-border rounded-full flex items-center justify-center"
                    >
                      <Icon name="Plus" size={16} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <label className="font-medium text-foreground">
                      Unplanned Doctor Visits
                    </label>
                    <p className="text-sm text-muted-foreground">
                      Average cost: $200 per visit
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() =>
                        setSavingsCalculator((prev) => ({
                          ...prev,
                          doctorVisits: Math.max(0, prev?.doctorVisits - 1),
                        }))
                      }
                      className="w-8 h-8 bg-white border border-border rounded-full flex items-center justify-center"
                    >
                      <Icon name="Minus" size={16} />
                    </button>
                    <span className="w-8 text-center font-bold">
                      {savingsCalculator?.doctorVisits}
                    </span>
                    <button
                      onClick={() =>
                        setSavingsCalculator((prev) => ({
                          ...prev,
                          doctorVisits: prev?.doctorVisits + 1,
                        }))
                      }
                      className="w-8 h-8 bg-white border border-border rounded-full flex items-center justify-center"
                    >
                      <Icon name="Plus" size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Savings Results */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200">
              <h4 className="text-lg font-semibold text-foreground mb-6">
                Your Potential Savings
              </h4>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">
                    Annual Healthcare Costs:
                  </span>
                  <span className="text-xl font-bold text-foreground">
                    ${totalCosts?.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">
                    Potential Savings with DoctorAI:
                  </span>
                  <span className="text-xl font-bold text-success">
                    ${potentialSavings?.toLocaleString()}
                  </span>
                </div>

                <div className="border-t border-green-200 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-foreground">
                      Premium Plan Cost:
                    </span>
                    <span className="text-lg font-bold text-foreground">
                      $240/year
                    </span>
                  </div>

                  <div className="flex justify-between items-center mt-2">
                    <span className="font-bold text-foreground">
                      Net Savings:
                    </span>
                    <span className="text-2xl font-bold text-success">
                      ${Math.max(0, potentialSavings - 240)?.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-white rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon
                    name="Lightbulb"
                    size={16}
                    className="text-yellow-500"
                  />
                  <span className="text-sm font-medium text-foreground">
                    How DoctorAI Saves Money
                  </span>
                </div>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>
                    • Early symptom detection prevents costly complications
                  </li>
                  <li>• Reduces unnecessary emergency room visits</li>
                  <li>
                    • Better preparation for doctor visits saves time and money
                  </li>
                  <li>• Preventive health insights reduce long-term costs</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Comparison Table */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-6 bg-gray-50 border-b border-border">
            <h3 className="text-xl font-bold text-foreground text-center">
              Detailed Feature Comparison
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-foreground">
                    Features
                  </th>
                  <th className="text-center p-4 font-semibold text-foreground">
                    Basic
                  </th>
                  <th className="text-center p-4 font-semibold text-foreground bg-primary/5">
                    Premium
                  </th>
                  <th className="text-center p-4 font-semibold text-foreground">
                    Family
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures?.map((row, index) => (
                  <tr key={index} className="border-b border-border">
                    <td className="p-4 font-medium text-foreground">
                      {row?.feature}
                    </td>
                    <td className="p-4 text-center text-muted-foreground">
                      {row?.free}
                    </td>
                    <td className="p-4 text-center text-foreground bg-primary/5 font-medium">
                      {row?.premium}
                    </td>
                    <td className="p-4 text-center text-foreground">
                      {row?.family}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Money Back Guarantee */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-green-50 border border-green-200 rounded-2xl px-8 py-6">
            <Icon name="Shield" size={32} className="text-green-600" />
            <div className="text-left">
              <h4 className="font-bold text-foreground">
                30-Day Money-Back Guarantee
              </h4>
              <p className="text-sm text-muted-foreground">
                Not satisfied? Get a full refund within 30 days, no questions
                asked.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
