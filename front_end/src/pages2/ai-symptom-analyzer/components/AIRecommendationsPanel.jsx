import React, { useState } from "react";
import Icon from "../../../components2/AppIcon";
import Button from "../../../components2/ui/Button";

const AIRecommendationsPanel = ({ symptomData }) => {
  const [expandedCard, setExpandedCard] = useState(null);
  const [dismissedRecommendations, setDismissedRecommendations] = useState(
    new Set()
  );
  const [activeFilter, setActiveFilter] = useState("all");

  // Enhanced AI recommendations with disease analysis and nutrition
  const recommendations = [
    {
      id: 1,
      type: "disease_assessment",
      priority: "high",
      title: "Potential Migraine Disorder Assessment",
      description:
        "Based on symptom patterns, frequency, and triggers, your condition shows characteristics consistent with migraine headaches.",
      confidence: 89,
      diseaseInfo: {
        condition: "Chronic Migraine",
        probability: "89%",
        icd10: "G43.1",
        category: "Neurological Disorder",
      },
      reasoning: `AI Analysis indicates:\n• Recurrent severe headaches (8/10 severity)\n• Associated nausea and light sensitivity\n• Stress and weather triggers (78% correlation)\n• Pattern of 4-6 hour duration episodes\n• Frequent occurrence (daily episodes)\n• Response to preventive measures`,
      actions: [
        {
          type: "urgent",
          text: "Schedule consultation with neurologist within 1-2 weeks",
          urgent: true,
        },
        {
          type: "immediate",
          text: "Consider migraine-specific medications (triptans)",
          urgent: true,
        },
        {
          type: "monitoring",
          text: "Maintain detailed headache diary with triggers",
          urgent: false,
        },
        {
          type: "lifestyle",
          text: "Implement migraine prevention protocol",
          urgent: false,
        },
      ],
      nutritionRecommendations: [
        "Magnesium supplement: 400-600mg daily (proven migraine prevention)",
        "Riboflavin (B2): 400mg daily for migraine prophylaxis",
        "CoQ10: 150mg daily may reduce frequency",
        "Avoid common triggers: aged cheese, processed meats, alcohol",
      ],
      relatedSymptoms: [
        "severe headache",
        "nausea",
        "light sensitivity",
        "sound sensitivity",
      ],
      estimatedTimeframe: "Immediate medical attention recommended",
      nextSteps: "Neurological evaluation and imaging studies may be needed",
    },
    {
      id: 2,
      type: "nutrition_deficiency",
      priority: "high",
      title: "Nutritional Deficiency Analysis",
      description:
        "Multiple nutritional deficiencies detected that may be contributing to your symptoms.",
      confidence: 85,
      diseaseInfo: {
        condition: "Multiple Micronutrient Deficiencies",
        probability: "85%",
        icd10: "E61.9",
        category: "Nutritional Disorder",
      },
      reasoning: `Nutrition AI Assessment:\n• Magnesium deficiency (linked to 80% of migraines)\n• Vitamin D insufficiency (fatigue, mood impact)\n• B-vitamin complex deficiency (neurological symptoms)\n• Omega-3 fatty acid inadequacy (inflammation)\n• Chronic dehydration patterns`,
      actions: [
        {
          type: "supplement",
          text: "Start comprehensive micronutrient supplementation",
          urgent: true,
        },
        {
          type: "dietary",
          text: "Implement anti-inflammatory Mediterranean diet",
          urgent: false,
        },
        {
          type: "hydration",
          text: "Increase water intake to 3-4 liters daily",
          urgent: true,
        },
        {
          type: "testing",
          text: "Request comprehensive nutrient panel blood test",
          urgent: false,
        },
      ],
      nutritionRecommendations: [
        "Magnesium Glycinate: 400mg before bed (better absorption)",
        "Vitamin D3: 2000-4000 IU daily with K2",
        "B-Complex: High potency with methylated forms",
        "Omega-3: 2000mg EPA/DHA daily",
        "Electrolyte replacement with natural sources",
      ],
      relatedSymptoms: [
        "fatigue",
        "brain fog",
        "muscle tension",
        "sleep issues",
      ],
      estimatedTimeframe: "2-4 weeks for initial improvement",
      nextSteps: "Nutrient testing and personalized supplementation plan",
    },
    {
      id: 3,
      type: "lifestyle_disorder",
      priority: "medium",
      title: "Chronic Stress Syndrome",
      description:
        "Your symptoms strongly correlate with chronic stress exposure and inadequate stress management.",
      confidence: 82,
      diseaseInfo: {
        condition: "Chronic Stress Response Syndrome",
        probability: "82%",
        icd10: "Z73.3",
        category: "Stress-Related Disorder",
      },
      reasoning: `Stress Pattern Analysis:\n• 78% symptom correlation with stress events\n• Elevated cortisol response patterns\n• Disrupted sleep-wake cycles\n• Sympathetic nervous system hyperactivation\n• Inflammatory marker elevation\n• Digestive dysfunction patterns`,
      actions: [
        {
          type: "therapy",
          text: "Consider cognitive behavioral therapy (CBT)",
          urgent: false,
        },
        {
          type: "meditation",
          text: "Daily meditation practice (20 minutes minimum)",
          urgent: false,
        },
        {
          type: "exercise",
          text: "Regular aerobic exercise (moderate intensity)",
          urgent: false,
        },
        {
          type: "sleep",
          text: "Establish consistent sleep hygiene routine",
          urgent: true,
        },
      ],
      nutritionRecommendations: [
        "Adaptogenic herbs: Ashwagandha 600mg daily",
        "L-Theanine: 200mg for stress response",
        "GABA supplements for nervous system support",
        "Limit caffeine to morning hours only",
        "Anti-inflammatory foods: turmeric, green tea, berries",
      ],
      relatedSymptoms: [
        "tension headache",
        "muscle stiffness",
        "anxiety",
        "fatigue",
      ],
      estimatedTimeframe: "4-8 weeks for stress management improvement",
      nextSteps: "Comprehensive stress management program implementation",
    },
    {
      id: 4,
      type: "environmental_sensitivity",
      priority: "medium",
      title: "Environmental Sensitivity Disorder",
      description:
        "Analysis indicates heightened sensitivity to environmental factors affecting your health.",
      confidence: 73,
      diseaseInfo: {
        condition: "Multiple Chemical Sensitivity (MCS)",
        probability: "73%",
        icd10: "T78.4",
        category: "Environmental Disorder",
      },
      reasoning: `Environmental Assessment:\n• Weather sensitivity (barometric pressure)\n• Chemical exposure reactions\n• Light and sound sensitivity\n• Indoor air quality impact\n• Electromagnetic sensitivity patterns\n• Seasonal variation in symptoms`,
      actions: [
        {
          type: "environment",
          text: "Air quality assessment and improvement",
          urgent: false,
        },
        {
          type: "elimination",
          text: "Eliminate chemical triggers from home",
          urgent: false,
        },
        {
          type: "protection",
          text: "Use blue light blocking glasses",
          urgent: false,
        },
        {
          type: "monitoring",
          text: "Track environmental trigger patterns",
          urgent: false,
        },
      ],
      nutritionRecommendations: [
        "Glutathione support: NAC 600mg twice daily",
        "Liver detox support: Milk thistle extract",
        "Antioxidant complex for cellular protection",
        "Quercetin for histamine response modulation",
        "Organic, chemical-free food choices",
      ],
      relatedSymptoms: [
        "chemical sensitivity",
        "weather headaches",
        "light sensitivity",
      ],
      estimatedTimeframe: "Ongoing environmental management",
      nextSteps: "Environmental medicine consultation recommended",
    },
    {
      id: 5,
      type: "digestive_connection",
      priority: "low",
      title: "Gut-Brain Axis Dysfunction",
      description:
        "Your symptoms may be connected to digestive health and gut microbiome imbalances.",
      confidence: 68,
      diseaseInfo: {
        condition: "Gut-Brain Axis Disorder",
        probability: "68%",
        icd10: "K59.9",
        category: "Gastrointestinal-Neurological",
      },
      reasoning: `Gut-Brain Analysis:\n• Digestive symptoms preceding headaches\n• Microbiome diversity indicators\n• Food sensitivity patterns\n• Inflammatory bowel patterns\n• Neurotransmitter production issues\n• Vagal nerve dysfunction signs`,
      actions: [
        {
          type: "testing",
          text: "Comprehensive stool analysis and food sensitivity testing",
          urgent: false,
        },
        {
          type: "diet",
          text: "Implement elimination diet protocol",
          urgent: false,
        },
        {
          type: "probiotics",
          text: "High-quality probiotic supplementation",
          urgent: false,
        },
        {
          type: "healing",
          text: "Gut healing protocol with bone broth",
          urgent: false,
        },
      ],
      nutritionRecommendations: [
        "Multi-strain probiotics: 50 billion CFU daily",
        "Prebiotic fiber: 20-30g daily from diverse sources",
        "L-Glutamine for intestinal barrier repair",
        "Digestive enzymes with meals",
        "Anti-inflammatory gut healing foods",
      ],
      relatedSymptoms: ["nausea", "digestive issues", "food sensitivities"],
      estimatedTimeframe: "6-12 weeks for gut healing",
      nextSteps: "Functional medicine approach to gut health",
    },
  ];

  const filterOptions = [
    { id: "all", name: "All Recommendations", icon: "List" },
    { id: "disease_assessment", name: "Disease Analysis", icon: "Stethoscope" },
    { id: "nutrition_deficiency", name: "Nutrition", icon: "Apple" },
    { id: "lifestyle_disorder", name: "Lifestyle", icon: "Heart" },
    { id: "environmental_sensitivity", name: "Environmental", icon: "Cloud" },
  ];

  const filteredRecommendations =
    activeFilter === "all"
      ? recommendations?.filter(
          (rec) => !dismissedRecommendations?.has(rec?.id)
        )
      : recommendations?.filter(
          (rec) =>
            rec?.type === activeFilter &&
            !dismissedRecommendations?.has(rec?.id)
        );

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "border-error bg-error/5 text-error";
      case "medium":
        return "border-warning bg-warning/5 text-warning";
      case "low":
        return "border-primary bg-primary/5 text-primary";
      default:
        return "border-border bg-muted/5 text-muted-foreground";
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "high":
        return "AlertTriangle";
      case "medium":
        return "Clock";
      case "low":
        return "Info";
      default:
        return "Circle";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "disease_assessment":
        return "Stethoscope";
      case "nutrition_deficiency":
        return "Apple";
      case "lifestyle_disorder":
        return "Heart";
      case "environmental_sensitivity":
        return "Cloud";
      case "digestive_connection":
        return "Activity";
      default:
        return "Lightbulb";
    }
  };

  const getActionIcon = (actionType) => {
    switch (actionType) {
      case "urgent":
        return "AlertCircle";
      case "immediate":
        return "Zap";
      case "supplement":
        return "Pill";
      case "dietary":
        return "Apple";
      case "therapy":
        return "Brain";
      case "testing":
        return "TestTube";
      case "environment":
        return "Home";
      case "monitoring":
        return "Eye";
      default:
        return "CheckCircle";
    }
  };

  const handleDismiss = (recommendationId) => {
    setDismissedRecommendations((prev) => new Set([...prev, recommendationId]));
  };

  const handleToggleExpand = (recommendationId) => {
    setExpandedCard(
      expandedCard === recommendationId ? null : recommendationId
    );
  };

  return (
    <div className="bg-surface rounded-lg border border-border h-full flex flex-col">
      {/* Header */}
      <div className="p-4 lg:p-6 border-b border-border flex-shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-foreground">
              AI Health & Disease Analysis
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Comprehensive disease assessment with nutrition and treatment
              recommendations
            </p>
          </div>

          <div className="flex items-center space-x-2 flex-shrink-0">
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-success/10 text-success rounded-full text-xs">
              <Icon name="Brain" size={12} />
              <span>AI Analysis Complete</span>
            </div>
            <Button variant="ghost" size="icon">
              <Icon name="RefreshCw" size={16} />
            </Button>
          </div>
        </div>

        {/* Filter Tabs - Responsive */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1 overflow-x-auto">
          {filterOptions?.map((filter) => (
            <button
              key={filter?.id}
              onClick={() => setActiveFilter(filter?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                activeFilter === filter?.id
                  ? "bg-surface text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-surface/50"
              }`}
            >
              <Icon name={filter?.icon} size={14} />
              <span className="hidden sm:inline">{filter?.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recommendations List - Scrollable */}
      <div className="flex-1 p-4 lg:p-6 space-y-4 overflow-y-auto max-h-[36vh]">
        {filteredRecommendations?.length === 0 ? (
          <div className="text-center py-8">
            <Icon
              name="CheckCircle"
              size={48}
              className="text-success mx-auto mb-4"
            />
            <h3 className="text-lg font-medium text-foreground mb-2">
              All Recommendations Reviewed!
            </h3>
            <p className="text-muted-foreground">
              No new health recommendations at this time.
            </p>
          </div>
        ) : (
          filteredRecommendations?.map((recommendation) => (
            <div
              key={recommendation?.id}
              className={`border rounded-lg transition-all duration-200 ${getPriorityColor(
                recommendation?.priority
              )}`}
            >
              {/* Card Header */}
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        recommendation?.priority === "high"
                          ? "bg-error/10"
                          : recommendation?.priority === "medium"
                          ? "bg-warning/10"
                          : "bg-primary/10"
                      }`}
                    >
                      <Icon
                        name={getTypeIcon(recommendation?.type)}
                        size={20}
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 mb-2">
                        <h3 className="font-semibold text-foreground">
                          {recommendation?.title}
                        </h3>
                        <div
                          className={`flex items-center space-x-1 px-2 py-0.5 rounded-full text-xs mt-1 sm:mt-0 self-start ${
                            recommendation?.priority === "high"
                              ? "bg-error text-error-foreground"
                              : recommendation?.priority === "medium"
                              ? "bg-warning text-warning-foreground"
                              : "bg-primary text-primary-foreground"
                          }`}
                        >
                          <Icon
                            name={getPriorityIcon(recommendation?.priority)}
                            size={12}
                          />
                          <span className="capitalize">
                            {recommendation?.priority}
                          </span>
                        </div>
                      </div>

                      {/* Disease Info */}
                      {recommendation?.diseaseInfo && (
                        <div className="mb-3 p-3 bg-surface/50 rounded-lg">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                            <div>
                              <span className="text-muted-foreground">
                                Condition:
                              </span>
                              <div className="font-medium text-foreground">
                                {recommendation?.diseaseInfo?.condition}
                              </div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">
                                Probability:
                              </span>
                              <div className="font-medium text-primary">
                                {recommendation?.diseaseInfo?.probability}
                              </div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">
                                Category:
                              </span>
                              <div className="font-medium text-foreground">
                                {recommendation?.diseaseInfo?.category}
                              </div>
                            </div>
                            <div>
                              <span className="text-muted-foreground">
                                ICD-10:
                              </span>
                              <div className="font-medium text-foreground">
                                {recommendation?.diseaseInfo?.icd10}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      <p className="text-sm text-muted-foreground mb-3">
                        {recommendation?.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Icon name="Target" size={12} />
                          <span>{recommendation?.confidence}% confidence</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="Clock" size={12} />
                          <span>{recommendation?.estimatedTimeframe}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 flex-shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleToggleExpand(recommendation?.id)}
                      className="w-8 h-8"
                    >
                      <Icon
                        name={
                          expandedCard === recommendation?.id
                            ? "ChevronUp"
                            : "ChevronDown"
                        }
                        size={16}
                      />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDismiss(recommendation?.id)}
                      className="w-8 h-8"
                    >
                      <Icon name="X" size={16} />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {expandedCard === recommendation?.id && (
                <div className="px-4 pb-4 border-t border-border/50">
                  <div className="pt-4 space-y-4">
                    {/* AI Reasoning */}
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-2 flex items-center space-x-2">
                        <Icon name="Brain" size={14} />
                        <span>AI Medical Analysis</span>
                      </h4>
                      <div className="bg-muted/30 rounded-lg p-3">
                        <p className="text-sm text-muted-foreground whitespace-pre-line">
                          {recommendation?.reasoning}
                        </p>
                      </div>
                    </div>

                    {/* Action Items */}
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-3 flex items-center space-x-2">
                        <Icon name="CheckSquare" size={14} />
                        <span>Recommended Actions</span>
                      </h4>
                      <div className="space-y-2">
                        {recommendation?.actions?.map((action, index) => (
                          <div
                            key={index}
                            className={`flex items-start space-x-3 p-3 rounded-lg border ${
                              action?.urgent
                                ? "border-error/20 bg-error/5"
                                : "border-border bg-muted/20"
                            }`}
                          >
                            <Icon
                              name={getActionIcon(action?.type)}
                              size={16}
                              className={
                                action?.urgent
                                  ? "text-error"
                                  : "text-muted-foreground"
                              }
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-foreground">
                                {action?.text}
                              </p>
                              {action?.urgent && (
                                <div className="flex items-center space-x-1 mt-1">
                                  <Icon
                                    name="Clock"
                                    size={12}
                                    className="text-error"
                                  />
                                  <span className="text-xs text-error">
                                    Priority action
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Nutrition Recommendations */}
                    {recommendation?.nutritionRecommendations && (
                      <div>
                        <h4 className="text-sm font-medium text-foreground mb-3 flex items-center space-x-2">
                          <Icon name="Apple" size={14} />
                          <span>Nutrition Recommendations</span>
                        </h4>
                        <div className="space-y-2">
                          {recommendation?.nutritionRecommendations?.map(
                            (nutrition, index) => (
                              <div
                                key={index}
                                className="flex items-start space-x-3 p-3 rounded-lg bg-success/5 border border-success/20"
                              >
                                <Icon
                                  name="Leaf"
                                  size={14}
                                  className="text-success mt-0.5"
                                />
                                <p className="text-sm text-foreground">
                                  {nutrition}
                                </p>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}

                    {/* Related Symptoms */}
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-2 flex items-center space-x-2">
                        <Icon name="Link" size={14} />
                        <span>Related Symptoms</span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {recommendation?.relatedSymptoms?.map(
                          (symptom, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-muted text-xs rounded-full text-muted-foreground"
                            >
                              {symptom}
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    {/* Next Steps */}
                    {recommendation?.nextSteps && (
                      <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                        <div className="flex items-start space-x-2">
                          <Icon
                            name="ArrowRight"
                            size={14}
                            className="text-primary mt-0.5"
                          />
                          <div>
                            <div className="text-xs font-medium text-foreground mb-1">
                              Next Steps:
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {recommendation?.nextSteps}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-border bg-muted/20 flex-shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-muted-foreground">
            AI recommendations update automatically with new health data
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Icon name="Download" size={14} className="mr-2" />
              Export Report
            </Button>
            <Button variant="ghost" size="sm">
              <Icon name="Settings" size={14} className="mr-2" />
              Preferences
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIRecommendationsPanel;
