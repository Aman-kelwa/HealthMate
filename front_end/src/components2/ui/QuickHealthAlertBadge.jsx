import React, { useState } from "react";
import Icon from "../AppIcon";
import Button from "./Button";

const QuickHealthAlertBadge = ({ alerts = [], className = "" }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [dismissedAlerts, setDismissedAlerts] = useState(new Set());

  // Sample alerts for demonstration
  const defaultAlerts = [
    {
      id: 1,
      type: "critical",
      title: "Blood Pressure Alert",
      message: "Your last reading (145/95) is above normal range",
      timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      icon: "Heart",
      action: "View Details",
    },
    {
      id: 2,
      type: "warning",
      title: "Medication Reminder",
      message: "Time to take your evening medication",
      timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
      icon: "Pill",
      action: "Mark Taken",
    },
  ];

  const activeAlerts = (alerts?.length > 0 ? alerts : defaultAlerts)?.filter(
    (alert) => !dismissedAlerts?.has(alert?.id)
  );

  const criticalAlerts = activeAlerts?.filter(
    (alert) => alert?.type === "critical"
  );
  const warningAlerts = activeAlerts?.filter(
    (alert) => alert?.type === "warning"
  );
  const infoAlerts = activeAlerts?.filter((alert) => alert?.type === "info");

  const getAlertColor = (type) => {
    switch (type) {
      case "critical":
        return "bg-error text-error-foreground";
      case "warning":
        return "bg-warning text-warning-foreground";
      case "info":
        return "bg-primary text-primary-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case "critical":
        return "AlertTriangle";
      case "warning":
        return "Clock";
      case "info":
        return "Info";
      default:
        return "Bell";
    }
  };

  const handleDismiss = (alertId, event) => {
    event?.stopPropagation();
    setDismissedAlerts((prev) => new Set([...prev, alertId]));
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));

    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;

    return "Earlier";
  };

  if (activeAlerts?.length === 0) {
    return null;
  }

  return (
    <div className={`relative ${className}`}>
      {/* Alert Badge */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsExpanded(!isExpanded)}
        className="relative"
      >
        <Icon name="Bell" size={20} />

        {/* Badge Count */}
        <div
          className={`absolute -top-1 -right-1 min-w-[18px] h-[18px] rounded-full text-xs font-medium flex items-center justify-center ${
            criticalAlerts?.length > 0
              ? "bg-error text-error-foreground"
              : warningAlerts?.length > 0
              ? "bg-warning text-warning-foreground"
              : "bg-primary text-primary-foreground"
          }`}
        >
          {activeAlerts?.length > 9 ? "9+" : activeAlerts?.length}
        </div>

        {/* Pulse Animation for Critical Alerts */}
        {criticalAlerts?.length > 0 && (
          <div className="absolute -top-1 -right-1 w-[18px] h-[18px] bg-error rounded-full animate-ping opacity-75"></div>
        )}
      </Button>
      {/* Alert Panel */}
      {isExpanded && (
        <div className="absolute top-full right-0 mt-2 w-80 bg-popover border border-border rounded-lg shadow-modal z-50 max-h-96 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="font-medium text-foreground">Health Alerts</h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsExpanded(false)}
              className="w-6 h-6"
            >
              <Icon name="X" size={14} />
            </Button>
          </div>

          {/* Alert List */}
          <div className="max-h-64 overflow-y-auto">
            {activeAlerts?.map((alert) => (
              <div
                key={alert?.id}
                className="p-4 border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-start space-x-3">
                  {/* Alert Icon */}
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${getAlertColor(
                      alert?.type
                    )}`}
                  >
                    <Icon
                      name={alert?.icon || getAlertIcon(alert?.type)}
                      size={16}
                    />
                  </div>

                  {/* Alert Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-foreground">
                          {alert?.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {alert?.message}
                        </p>
                        <div className="flex items-center space-x-2 mt-2">
                          <span className="text-xs text-muted-foreground">
                            {getTimeAgo(alert?.timestamp)}
                          </span>
                          {alert?.action && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-xs h-6 px-2"
                            >
                              {alert?.action}
                            </Button>
                          )}
                        </div>
                      </div>

                      {/* Dismiss Button */}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => handleDismiss(alert?.id, e)}
                        className="w-6 h-6 opacity-60 hover:opacity-100"
                      >
                        <Icon name="X" size={12} />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-border bg-muted/20">
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" className="flex-1">
                <Icon name="CheckCheck" size={14} className="mr-2" />
                Mark All Read
              </Button>
              <Button variant="ghost" size="sm">
                <Icon name="Settings" size={14} className="mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickHealthAlertBadge;
