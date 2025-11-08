import React, { useState } from "react";
import Icon from "../../../components2/AppIcon";
import Button from "../../../components2/ui/Button";

const SymptomAnalysisPanel = ({ currentSymptom }) => {
  const [activeTab, setActiveTab] = useState("analysis");
  const [timeRange, setTimeRange] = useState("7d");

  // Mock data for symptom analysis - removed graph dependencies
  const symptomAnalysis = {
    primarySymptoms: [
      {
        name: "Headache",
        severity: 8,
        frequency: "Daily",
        duration: "4-6 hours",
        trend: "increasing",
      },
      {
        name: "Fatigue",
        severity: 6,
        frequency: "5x/week",
        duration: "All day",
        trend: "stable",
      },
      {
        name: "Nausea",
        severity: 5,
        frequency: "3x/week",
        duration: "2-3 hours",
        trend: "decreasing",
      },
      {
        name: "Dizziness",
        severity: 4,
        frequency: "2x/week",
        duration: "30 minutes",
        trend: "stable",
      },
    ],
    correlations: [
      { factor: "Stress Level", correlation: 0.89, impact: "high" },
      { factor: "Sleep Quality", correlation: -0.76, impact: "high" },
      { factor: "Weather Changes", correlation: 0.68, impact: "medium" },
      { factor: "Screen Time", correlation: 0.54, impact: "medium" },
      { factor: "Caffeine Intake", correlation: 0.42, impact: "low" },
    ],
    triggers: [
      {
        name: "Work Stress",
        percentage: 78,
        severity: "high",
        frequency: "daily",
      },
      {
        name: "Poor Sleep",
        percentage: 65,
        severity: "high",
        frequency: "4-5x/week",
      },
      {
        name: "Dehydration",
        percentage: 45,
        severity: "medium",
        frequency: "2-3x/week",
      },
      {
        name: "Bright Lights",
        percentage: 32,
        severity: "medium",
        frequency: "occasional",
      },
      {
        name: "Loud Noises",
        percentage: 28,
        severity: "low",
        frequency: "occasional",
      },
    ],
    patterns: [
      {
        pattern: "Morning Onset",
        description: "Symptoms typically begin 2-3 hours after waking",
        frequency: "85% of episodes",
        severity: "moderate to severe",
      },
      {
        pattern: "Weekend Relief",
        description: "Significant improvement during weekends",
        frequency: "70% improvement",
        severity: "mild symptoms only",
      },
      {
        pattern: "Weather Sensitivity",
        description: "Symptoms worsen before weather changes",
        frequency: "60% correlation",
        severity: "varies with pressure changes",
      },
    ],
  };

  const nutritionInsights = [
    {
      category: "Hydration",
      status: "Below Optimal",
      recommendation: "Increase water intake to 8-10 glasses daily",
      impact: "May contribute to headaches and fatigue",
      priority: "high",
    },
    {
      category: "Magnesium",
      status: "Likely Deficient",
      recommendation: "Consider magnesium supplements (400mg daily)",
      impact: "Deficiency linked to frequent headaches",
      priority: "high",
    },
    {
      category: "Vitamin D",
      status: "Insufficient",
      recommendation: "Increase sun exposure or supplement (2000 IU)",
      impact: "Low levels associated with fatigue and mood",
      priority: "medium",
    },
    {
      category: "Omega-3",
      status: "Suboptimal",
      recommendation: "Add fatty fish or fish oil supplement",
      impact: "Anti-inflammatory properties may reduce symptoms",
      priority: "medium",
    },
  ];

  const tabs = [
    { id: "analysis", name: "Symptom Analysis", icon: "Activity" },
    { id: "nutrition", name: "Nutrition Insights", icon: "Apple" },
    { id: "patterns", name: "Pattern Recognition", icon: "TrendingUp" },
    { id: "correlations", name: "Health Correlations", icon: "Network" },
  ];

  const timeRanges = [
    { id: "7d", name: "Last 7 Days" },
    { id: "30d", name: "Last 30 Days" },
    { id: "90d", name: "Last 90 Days" },
  ];

  const getSeverityColor = (severity) => {
    if (severity >= 7) return "text-error bg-error/10 border-error/20";
    if (severity >= 5) return "text-warning bg-warning/10 border-warning/20";
    return "text-success bg-success/10 border-success/20";
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case "increasing":
        return "TrendingUp";
      case "decreasing":
        return "TrendingDown";
      default:
        return "Minus";
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case "increasing":
        return "text-error";
      case "decreasing":
        return "text-success";
      default:
        return "text-muted-foreground";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "text-error bg-error/10 border-error/20";
      case "medium":
        return "text-warning bg-warning/10 border-warning/20";
      case "low":
        return "text-success bg-success/10 border-success/20";
      default:
        return "text-muted-foreground bg-muted/10 border-border";
    }
  };

  return (
    <div className="bg-surface rounded-lg border border-border h-full flex flex-col">
      {/* Header with Controls */}
      <div className="p-4 lg:p-6 border-b border-border flex-shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-foreground">
              Health Analysis Dashboard
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Comprehensive AI-powered health insights and nutrition analysis
            </p>
          </div>

          <div className="flex items-center space-x-2 flex-shrink-0">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e?.target?.value)}
              className="px-3 py-1.5 text-sm border border-border rounded-md bg-surface text-foreground"
            >
              {timeRanges?.map((range) => (
                <option key={range?.id} value={range?.id}>
                  {range?.name}
                </option>
              ))}
            </select>

            <Button variant="outline" size="sm">
              <Icon name="Download" size={14} className="mr-2" />
              <span className="hidden sm:inline">Export</span>
            </Button>
          </div>
        </div>

        {/* Tab Navigation - Responsive */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1 overflow-x-auto">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab?.id
                  ? "bg-surface text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-surface/50"
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span className="hidden sm:inline">{tab?.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content Area - Scrollable */}
      <div className="flex-1 p-4 lg:p-6 overflow-y-auto">
        {activeTab === "analysis" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-foreground mb-4">
                Primary Symptoms Analysis
              </h3>
              <div className="space-y-3">
                {symptomAnalysis?.primarySymptoms?.map((symptom, index) => (
                  <div key={index} className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <h4 className="font-medium text-foreground">
                          {symptom?.name}
                        </h4>
                        <div
                          className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${getTrendColor(
                            symptom?.trend
                          )}`}
                        >
                          <Icon name={getTrendIcon(symptom?.trend)} size={12} />
                          <span className="capitalize">{symptom?.trend}</span>
                        </div>
                      </div>
                      <div
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(
                          symptom?.severity
                        )}`}
                      >
                        {symptom?.severity}/10
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">
                          Frequency:
                        </span>
                        <div className="font-medium text-foreground">
                          {symptom?.frequency}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Duration:</span>
                        <div className="font-medium text-foreground">
                          {symptom?.duration}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Severity:</span>
                        <div className="w-full bg-muted rounded-full h-2 mt-1">
                          <div
                            className="bg-primary rounded-full h-2 transition-all duration-300"
                            style={{ width: `${symptom?.severity * 10}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "nutrition" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-foreground mb-4">
                Nutrition Analysis & Recommendations
              </h3>
              <div className="space-y-4">
                {nutritionInsights?.map((insight, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border ${getPriorityColor(
                      insight?.priority
                    )}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Icon name="Apple" size={20} />
                        <div>
                          <h4 className="font-medium text-foreground">
                            {insight?.category}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {insight?.status}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                          insight?.priority
                        )}`}
                      >
                        {insight?.priority} priority
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="bg-surface/50 rounded-md p-3">
                        <div className="flex items-start space-x-2">
                          <Icon
                            name="Lightbulb"
                            size={14}
                            className="text-warning mt-0.5"
                          />
                          <div>
                            <div className="text-xs font-medium text-foreground mb-1">
                              Recommendation:
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {insight?.recommendation}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-muted/50 rounded-md p-3">
                        <div className="flex items-start space-x-2">
                          <Icon
                            name="Info"
                            size={14}
                            className="text-primary mt-0.5"
                          />
                          <div>
                            <div className="text-xs font-medium text-foreground mb-1">
                              Health Impact:
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {insight?.impact}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "patterns" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-foreground mb-4">
                Identified Health Patterns
              </h3>
              <div className="space-y-4">
                {symptomAnalysis?.patterns?.map((pattern, index) => (
                  <div key={index} className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-2 mb-3">
                      <Icon
                        name="TrendingUp"
                        size={16}
                        className="text-primary"
                      />
                      <h4 className="font-medium text-foreground">
                        {pattern?.pattern}
                      </h4>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {pattern?.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">
                          Frequency:
                        </span>
                        <div className="font-medium text-foreground">
                          {pattern?.frequency}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">
                          Typical Severity:
                        </span>
                        <div className="font-medium text-foreground">
                          {pattern?.severity}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "correlations" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-foreground mb-4">
                Health Factor Correlations
              </h3>
              <div className="space-y-3">
                {symptomAnalysis?.correlations?.map((item, index) => (
                  <div key={index} className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-foreground">
                        {item?.factor}
                      </span>
                      <div className="flex items-center space-x-2">
                        <span
                          className={`text-sm font-medium ${
                            Math.abs(item?.correlation) >= 0.7
                              ? "text-error"
                              : Math.abs(item?.correlation) >= 0.5
                              ? "text-warning"
                              : "text-success"
                          }`}
                        >
                          {item?.correlation > 0 ? "+" : ""}
                          {Math.round(item?.correlation * 100)}%
                        </span>
                        <div
                          className={`px-2 py-1 rounded-full text-xs ${
                            item?.impact === "high"
                              ? "bg-error/10 text-error"
                              : item?.impact === "medium"
                              ? "bg-warning/10 text-warning"
                              : "bg-success/10 text-success"
                          }`}
                        >
                          {item?.impact} impact
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`rounded-full h-2 transition-all duration-300 ${
                          Math.abs(item?.correlation) >= 0.7
                            ? "bg-error"
                            : Math.abs(item?.correlation) >= 0.5
                            ? "bg-warning"
                            : "bg-success"
                        }`}
                        style={{
                          width: `${Math.abs(item?.correlation) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-foreground mb-4">
                Common Triggers
              </h3>
              <div className="space-y-3">
                {symptomAnalysis?.triggers?.map((trigger, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <Icon name="Target" size={16} className="text-warning" />
                      <div>
                        <span className="font-medium text-foreground">
                          {trigger?.name}
                        </span>
                        <div className="text-xs text-muted-foreground">
                          {trigger?.frequency} occurrence
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-foreground">
                        {trigger?.percentage}%
                      </div>
                      <div
                        className={`text-xs ${
                          trigger?.severity === "high"
                            ? "text-error"
                            : trigger?.severity === "medium"
                            ? "text-warning"
                            : "text-success"
                        }`}
                      >
                        {trigger?.severity} severity
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SymptomAnalysisPanel;
