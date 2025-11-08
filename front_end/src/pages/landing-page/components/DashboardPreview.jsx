import React, { useState, useEffect } from "react";
import Icon from "../../../components/AppIcon";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const DashboardPreview = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [animatedStats, setAnimatedStats] = useState({
    healthScore: 0,
    symptomsTracked: 0,
    daysActive: 0,
  });

  // Mock data for charts
  const symptomTrendData = [
    { date: "Oct 15", headache: 3, fatigue: 2, stress: 4 },
    { date: "Oct 16", headache: 2, fatigue: 3, stress: 3 },
    { date: "Oct 17", headache: 1, fatigue: 2, stress: 2 },
    { date: "Oct 18", headache: 0, fatigue: 1, stress: 2 },
    { date: "Oct 19", headache: 1, fatigue: 1, stress: 1 },
    { date: "Oct 20", headache: 0, fatigue: 0, stress: 1 },
    { date: "Oct 21", headache: 0, fatigue: 0, stress: 0 },
  ];

  const healthCategoriesData = [
    { name: "Physical Health", value: 85, color: "#10b981" },
    { name: "Mental Wellness", value: 78, color: "#3b82f6" },
    { name: "Sleep Quality", value: 92, color: "#8b5cf6" },
    { name: "Nutrition", value: 73, color: "#f59e0b" },
  ];

  const weeklyActivityData = [
    { day: "Mon", symptoms: 2, mood: 8, sleep: 7 },
    { day: "Tue", symptoms: 1, mood: 9, sleep: 8 },
    { day: "Wed", symptoms: 0, mood: 8, sleep: 6 },
    { day: "Thu", symptoms: 1, mood: 7, sleep: 7 },
    { day: "Fri", symptoms: 0, mood: 9, sleep: 8 },
    { day: "Sat", symptoms: 0, mood: 9, sleep: 9 },
    { day: "Sun", symptoms: 0, mood: 8, sleep: 8 },
  ];

  const recentSymptoms = [
    {
      id: 1,
      symptom: "Mild headache",
      severity: 3,
      date: "2 hours ago",
      status: "resolved",
      icon: "Brain",
    },
    {
      id: 2,
      symptom: "Fatigue",
      severity: 2,
      date: "1 day ago",
      status: "improving",
      icon: "Battery",
    },
    {
      id: 3,
      symptom: "Stress",
      severity: 4,
      date: "2 days ago",
      status: "monitoring",
      icon: "AlertCircle",
    },
  ];

  const aiInsights = [
    {
      type: "pattern",
      title: "Headache Pattern Detected",
      description:
        "Your headaches tend to occur on weekdays around 3 PM. Consider stress management techniques.",
      confidence: 87,
      icon: "TrendingUp",
    },
    {
      type: "improvement",
      title: "Sleep Quality Improving",
      description:
        "Your sleep scores have increased 23% over the past week. Keep up the good routine!",
      confidence: 94,
      icon: "Moon",
    },
    {
      type: "recommendation",
      title: "Hydration Reminder",
      description:
        "Low energy levels may be linked to dehydration. Try increasing water intake.",
      confidence: 76,
      icon: "Droplets",
    },
  ];

  useEffect(() => {
    // Animate stats on component mount
    const animateValue = (start, end, duration, callback) => {
      const startTime = performance.now();
      const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.floor(start + (end - start) * progress);
        callback(value);
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    };

    animateValue(0, 92, 2000, (value) =>
      setAnimatedStats((prev) => ({ ...prev, healthScore: value }))
    );
    animateValue(0, 47, 1500, (value) =>
      setAnimatedStats((prev) => ({ ...prev, symptomsTracked: value }))
    );
    animateValue(0, 28, 1800, (value) =>
      setAnimatedStats((prev) => ({ ...prev, daysActive: value }))
    );
  }, []);

  const tabs = [
    { id: "overview", label: "Overview", icon: "BarChart3" },
    { id: "symptoms", label: "Symptoms", icon: "Activity" },
    { id: "insights", label: "AI Insights", icon: "Brain" },
  ];

  const getSeverityColor = (severity) => {
    if (severity <= 2) return "text-green-500";
    if (severity <= 4) return "text-yellow-500";
    return "text-red-500";
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "resolved":
        return "bg-green-100 text-green-800";
      case "improving":
        return "bg-blue-100 text-blue-800";
      case "monitoring":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Your Personal Health Command Center
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the power of AI-driven health tracking with interactive
            visualizations and personalized insights
          </p>
        </div>

        {/* Dashboard Container */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-border">
          {/* Dashboard Header */}
          <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Icon name="Heart" size={24} color="white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Health Dashboard</h3>
                  <p className="text-white/80">Welcome back, Sarah</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">
                  {animatedStats?.healthScore}%
                </div>
                <div className="text-sm text-white/80">
                  Overall Health Score
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-border">
            <div className="flex">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 font-medium transition-colors ${
                    activeTab === tab?.id
                      ? "text-primary border-b-2 border-primary bg-primary/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-gray-50"
                  }`}
                >
                  <Icon name={tab?.icon} size={20} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200">
                    <div className="flex items-center space-x-3 mb-4">
                      <Icon
                        name="TrendingUp"
                        size={24}
                        className="text-green-600"
                      />
                      <h4 className="font-semibold text-foreground">
                        Health Score
                      </h4>
                    </div>
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {animatedStats?.healthScore}%
                    </div>
                    <p className="text-sm text-green-700">
                      ↗ +5% from last week
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border border-blue-200">
                    <div className="flex items-center space-x-3 mb-4">
                      <Icon
                        name="Activity"
                        size={24}
                        className="text-blue-600"
                      />
                      <h4 className="font-semibold text-foreground">
                        Symptoms Tracked
                      </h4>
                    </div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {animatedStats?.symptomsTracked}
                    </div>
                    <p className="text-sm text-blue-700">This month</p>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-6 rounded-xl border border-purple-200">
                    <div className="flex items-center space-x-3 mb-4">
                      <Icon
                        name="Calendar"
                        size={24}
                        className="text-purple-600"
                      />
                      <h4 className="font-semibold text-foreground">
                        Days Active
                      </h4>
                    </div>
                    <div className="text-3xl font-bold text-purple-600 mb-2">
                      {animatedStats?.daysActive}
                    </div>
                    <p className="text-sm text-purple-700">Consecutive days</p>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Symptom Trends */}
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h4 className="font-semibold text-foreground mb-4">
                      Symptom Trends (7 days)
                    </h4>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={symptomTrendData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="date" />
                          <YAxis />
                          <Line
                            type="monotone"
                            dataKey="headache"
                            stroke="#ef4444"
                            strokeWidth={2}
                          />
                          <Line
                            type="monotone"
                            dataKey="fatigue"
                            stroke="#f59e0b"
                            strokeWidth={2}
                          />
                          <Line
                            type="monotone"
                            dataKey="stress"
                            stroke="#8b5cf6"
                            strokeWidth={2}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Health Categories */}
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h4 className="font-semibold text-foreground mb-4">
                      Health Categories
                    </h4>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={healthCategoriesData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            dataKey="value"
                          >
                            {healthCategoriesData?.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry?.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "symptoms" && (
              <div className="space-y-8">
                {/* Recent Symptoms */}
                <div>
                  <h4 className="font-semibold text-foreground mb-4">
                    Recent Symptoms
                  </h4>
                  <div className="space-y-4">
                    {recentSymptoms?.map((symptom) => (
                      <div
                        key={symptom?.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                            <Icon
                              name={symptom?.icon}
                              size={20}
                              className="text-primary"
                            />
                          </div>
                          <div>
                            <h5 className="font-medium text-foreground">
                              {symptom?.symptom}
                            </h5>
                            <p className="text-sm text-muted-foreground">
                              {symptom?.date}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div
                              className={`text-lg font-bold ${getSeverityColor(
                                symptom?.severity
                              )}`}
                            >
                              {symptom?.severity}/10
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Severity
                            </div>
                          </div>
                          <div
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              symptom?.status
                            )}`}
                          >
                            {symptom?.status}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Weekly Activity */}
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h4 className="font-semibold text-foreground mb-4">
                    Weekly Activity Overview
                  </h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weeklyActivityData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Bar dataKey="symptoms" fill="#ef4444" />
                        <Bar dataKey="mood" fill="#10b981" />
                        <Bar dataKey="sleep" fill="#3b82f6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "insights" && (
              <div className="space-y-6">
                <h4 className="font-semibold text-foreground mb-4">
                  AI-Generated Health Insights
                </h4>
                {aiInsights?.map((insight, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border border-blue-200"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon
                          name={insight?.icon}
                          size={24}
                          className="text-primary"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h5 className="font-semibold text-foreground">
                            {insight?.title}
                          </h5>
                          <div className="bg-white px-2 py-1 rounded-full text-xs font-medium text-primary">
                            {insight?.confidence}% confidence
                          </div>
                        </div>
                        <p className="text-muted-foreground mb-4">
                          {insight?.description}
                        </p>
                        <div className="flex items-center space-x-2">
                          <Icon
                            name="Lightbulb"
                            size={16}
                            className="text-yellow-500"
                          />
                          <span className="text-sm font-medium text-foreground">
                            AI Recommendation
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Interactive Demo Notice */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-800 px-6 py-3 rounded-full">
            <Icon name="Info" size={16} />
            <span className="text-sm font-medium">
              This is a live demo with sample data. Your real dashboard will
              contain your personal health information.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
