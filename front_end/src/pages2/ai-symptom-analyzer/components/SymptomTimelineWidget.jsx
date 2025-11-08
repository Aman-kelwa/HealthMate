import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import Icon from "../../../components2/AppIcon";
import Button from "../../../components2/ui/Button";

const SymptomTimelineWidget = ({ selectedSymptom }) => {
  const [viewMode, setViewMode] = useState("severity"); // severity, frequency, both
  const [showDetails, setShowDetails] = useState(false);

  // Mock timeline data with detailed symptom tracking
  const timelineData = [
    {
      date: "10/19",
      fullDate: "2024-10-19",
      severity: 3,
      frequency: 1,
      duration: 45,
      triggers: ["work stress"],
      notes: "Mild headache after long meeting",
      medication: null,
      weather: "sunny",
      sleep: 7.5,
    },
    {
      date: "10/20",
      fullDate: "2024-10-20",
      severity: 5,
      frequency: 2,
      duration: 120,
      triggers: ["lack of sleep", "caffeine withdrawal"],
      notes: "Moderate headache, took ibuprofen",
      medication: "ibuprofen 400mg",
      weather: "cloudy",
      sleep: 5.5,
    },
    {
      date: "10/21",
      fullDate: "2024-10-21",
      severity: 7,
      frequency: 3,
      duration: 180,
      triggers: ["weather change", "stress"],
      notes: "Severe headache with nausea, stayed home",
      medication: "sumatriptan 50mg",
      weather: "rainy",
      sleep: 6.0,
    },
    {
      date: "10/22",
      fullDate: "2024-10-22",
      severity: 4,
      frequency: 1,
      duration: 60,
      triggers: ["dehydration"],
      notes: "Better after drinking water",
      medication: null,
      weather: "partly cloudy",
      sleep: 8.0,
    },
    {
      date: "10/23",
      fullDate: "2024-10-23",
      severity: 6,
      frequency: 2,
      duration: 150,
      triggers: ["screen time", "poor posture"],
      notes: "Tension headache from computer work",
      medication: "acetaminophen 500mg",
      weather: "sunny",
      sleep: 7.0,
    },
    {
      date: "10/24",
      fullDate: "2024-10-24",
      severity: 8,
      frequency: 4,
      duration: 240,
      triggers: ["hormonal", "stress", "weather"],
      notes: "Migraine episode, light sensitivity",
      medication: "sumatriptan 100mg",
      weather: "stormy",
      sleep: 4.5,
    },
    {
      date: "10/25",
      fullDate: "2024-10-25",
      severity: 5,
      frequency: 2,
      duration: 90,
      triggers: ["medication rebound"],
      notes: "Residual headache from yesterday",
      medication: "rest only",
      weather: "clear",
      sleep: 9.0,
    },
  ];

  const [selectedDataPoint, setSelectedDataPoint] = useState(null);

  const viewModes = [
    {
      id: "severity",
      name: "Severity",
      icon: "TrendingUp",
      color: "var(--color-error)",
    },
    {
      id: "frequency",
      name: "Frequency",
      icon: "BarChart3",
      color: "var(--color-warning)",
    },
    {
      id: "both",
      name: "Both",
      icon: "Activity",
      color: "var(--color-primary)",
    },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = timelineData?.find((d) => d?.date === label);
      if (!data) return null;

      return (
        <div className="bg-popover border border-border rounded-lg p-4 shadow-modal max-w-xs">
          <div className="font-medium text-foreground mb-2">
            {data?.fullDate}
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Severity:</span>
              <span className="font-medium text-error">
                {data?.severity}/10
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Frequency:</span>
              <span className="font-medium text-warning">
                {data?.frequency} episodes
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Duration:</span>
              <span className="font-medium">{data?.duration} min</span>
            </div>

            {data?.triggers?.length > 0 && (
              <div>
                <div className="text-muted-foreground mb-1">Triggers:</div>
                <div className="flex flex-wrap gap-1">
                  {data?.triggers?.map((trigger, index) => (
                    <span
                      key={index}
                      className="px-2 py-0.5 bg-muted text-xs rounded-full"
                    >
                      {trigger}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {data?.notes && (
              <div>
                <div className="text-muted-foreground mb-1">Notes:</div>
                <div className="text-xs">{data?.notes}</div>
              </div>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  const handleDataPointClick = (data) => {
    const fullData = timelineData?.find((d) => d?.date === data?.date);
    setSelectedDataPoint(fullData);
    setShowDetails(true);
  };

  const getAverages = () => {
    const avgSeverity =
      timelineData?.reduce((sum, d) => sum + d?.severity, 0) /
      timelineData?.length;
    const avgFrequency =
      timelineData?.reduce((sum, d) => sum + d?.frequency, 0) /
      timelineData?.length;
    const totalEpisodes = timelineData?.reduce(
      (sum, d) => sum + d?.frequency,
      0
    );

    return { avgSeverity, avgFrequency, totalEpisodes };
  };

  const { avgSeverity, avgFrequency, totalEpisodes } = getAverages();

  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Symptom Timeline
          </h3>
          <p className="text-sm text-muted-foreground">
            Interactive timeline showing patterns and correlations
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {viewModes?.map((mode) => (
            <Button
              key={mode?.id}
              variant={viewMode === mode?.id ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode(mode?.id)}
              iconName={mode?.icon}
              iconPosition="left"
            >
              <span className="hidden sm:inline">{mode?.name}</span>
            </Button>
          ))}
        </div>
      </div>
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-error" />
            <span className="text-sm font-medium text-foreground">
              Avg Severity
            </span>
          </div>
          <div className="text-2xl font-bold text-error">
            {avgSeverity?.toFixed(1)}/10
          </div>
          <div className="text-xs text-muted-foreground">Last 7 days</div>
        </div>

        <div className="p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="BarChart3" size={16} className="text-warning" />
            <span className="text-sm font-medium text-foreground">
              Avg Frequency
            </span>
          </div>
          <div className="text-2xl font-bold text-warning">
            {avgFrequency?.toFixed(1)}
          </div>
          <div className="text-xs text-muted-foreground">episodes per day</div>
        </div>

        <div className="p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Calendar" size={16} className="text-primary" />
            <span className="text-sm font-medium text-foreground">
              Total Episodes
            </span>
          </div>
          <div className="text-2xl font-bold text-primary">{totalEpisodes}</div>
          <div className="text-xs text-muted-foreground">this week</div>
        </div>
      </div>
      {/* Chart */}
      <div className="h-64 w-full mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={timelineData} onClick={handleDataPointClick}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis
              dataKey="date"
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
            <Tooltip content={<CustomTooltip />} />

            {/* Average lines */}
            <ReferenceLine
              y={avgSeverity}
              stroke="var(--color-error)"
              strokeDasharray="5 5"
              strokeOpacity={0.5}
            />

            {viewMode === "severity" && (
              <Line
                type="monotone"
                dataKey="severity"
                stroke="var(--color-error)"
                strokeWidth={3}
                dot={{ fill: "var(--color-error)", strokeWidth: 2, r: 5 }}
                activeDot={{
                  r: 7,
                  stroke: "var(--color-error)",
                  strokeWidth: 2,
                }}
              />
            )}

            {viewMode === "frequency" && (
              <Line
                type="monotone"
                dataKey="frequency"
                stroke="var(--color-warning)"
                strokeWidth={3}
                dot={{ fill: "var(--color-warning)", strokeWidth: 2, r: 5 }}
                activeDot={{
                  r: 7,
                  stroke: "var(--color-warning)",
                  strokeWidth: 2,
                }}
              />
            )}

            {viewMode === "both" && (
              <>
                <Line
                  type="monotone"
                  dataKey="severity"
                  stroke="var(--color-error)"
                  strokeWidth={2}
                  dot={{ fill: "var(--color-error)", strokeWidth: 2, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="frequency"
                  stroke="var(--color-warning)"
                  strokeWidth={2}
                  dot={{ fill: "var(--color-warning)", strokeWidth: 2, r: 4 }}
                />
              </>
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 text-sm">
        {viewMode !== "frequency" && (
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-error rounded-full"></div>
            <span className="text-muted-foreground">Severity (1-10)</span>
          </div>
        )}
        {viewMode !== "severity" && (
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-warning rounded-full"></div>
            <span className="text-muted-foreground">Frequency (episodes)</span>
          </div>
        )}
        <div className="flex items-center space-x-2">
          <div className="w-3 h-0.5 bg-error opacity-50"></div>
          <span className="text-muted-foreground">Average</span>
        </div>
      </div>
      {/* Detailed View Modal */}
      {showDetails && selectedDataPoint && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-popover rounded-lg border border-border max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">
                  {selectedDataPoint?.fullDate}
                </h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowDetails(false)}
                >
                  <Icon name="X" size={16} />
                </Button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <div className="text-sm text-muted-foreground">
                      Severity
                    </div>
                    <div className="text-xl font-bold text-error">
                      {selectedDataPoint?.severity}/10
                    </div>
                  </div>
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <div className="text-sm text-muted-foreground">
                      Episodes
                    </div>
                    <div className="text-xl font-bold text-warning">
                      {selectedDataPoint?.frequency}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-sm font-medium text-foreground mb-2">
                    Duration
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {selectedDataPoint?.duration} minutes total
                  </div>
                </div>

                <div>
                  <div className="text-sm font-medium text-foreground mb-2">
                    Triggers
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedDataPoint?.triggers?.map((trigger, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-muted text-xs rounded-full"
                      >
                        {trigger}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedDataPoint?.medication && (
                  <div>
                    <div className="text-sm font-medium text-foreground mb-2">
                      Medication
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {selectedDataPoint?.medication}
                    </div>
                  </div>
                )}

                <div>
                  <div className="text-sm font-medium text-foreground mb-2">
                    Notes
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {selectedDataPoint?.notes}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border">
                  <div>
                    <div className="text-xs text-muted-foreground">Sleep</div>
                    <div className="text-sm font-medium">
                      {selectedDataPoint?.sleep}h
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Weather</div>
                    <div className="text-sm font-medium capitalize">
                      {selectedDataPoint?.weather}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SymptomTimelineWidget;
