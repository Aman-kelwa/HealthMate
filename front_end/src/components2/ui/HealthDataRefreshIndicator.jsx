import React, { useState, useEffect } from "react";
import Icon from "../AppIcon";
import Button from "./Button";

const HealthDataRefreshIndicator = ({ className = "" }) => {
  const [lastSync, setLastSync] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [syncStatus, setSyncStatus] = useState("success"); // success, warning, error
  const [showDetails, setShowDetails] = useState(false);

  // Simulate data sync updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLastSync(new Date());
    }, 5 * 60 * 1000); // Update every 5 minutes

    return () => clearInterval(interval);
  }, []);

  const getTimeAgo = (date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));

    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);

    // Simulate API call
    setTimeout(() => {
      setLastSync(new Date());
      setIsRefreshing(false);
      setSyncStatus("success");
    }, 2000);
  };

  const getStatusColor = () => {
    switch (syncStatus) {
      case "success":
        return "text-success";
      case "warning":
        return "text-warning";
      case "error":
        return "text-error";
      default:
        return "text-muted-foreground";
    }
  };

  const getStatusIcon = () => {
    switch (syncStatus) {
      case "success":
        return "CheckCircle";
      case "warning":
        return "AlertTriangle";
      case "error":
        return "XCircle";
      default:
        return "Clock";
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Compact Indicator */}
      <div className="flex items-center space-x-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowDetails(!showDetails)}
          className="flex items-center space-x-2 text-xs"
        >
          <div
            className={`w-2 h-2 rounded-full ${
              syncStatus === "success"
                ? "bg-success animate-pulse"
                : syncStatus === "warning"
                ? "bg-warning"
                : syncStatus === "error"
                ? "bg-error"
                : "bg-muted-foreground"
            }`}
          ></div>
          <span className="text-muted-foreground">{getTimeAgo(lastSync)}</span>
          <Icon
            name="ChevronDown"
            size={12}
            className={`transition-transform ${
              showDetails ? "rotate-180" : ""
            }`}
          />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="w-6 h-6"
        >
          <Icon
            name="RefreshCw"
            size={12}
            className={isRefreshing ? "animate-spin" : ""}
          />
        </Button>
      </div>
      {/* Detailed Status Panel */}
      {showDetails && (
        <div className="absolute top-full right-0 mt-2 w-72 bg-popover border border-border rounded-lg shadow-modal p-4 z-50">
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-sm text-foreground">
                Health Data Sync
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowDetails(false)}
                className="w-5 h-5"
              >
                <Icon name="X" size={12} />
              </Button>
            </div>

            {/* Status Overview */}
            <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
              <Icon
                name={getStatusIcon()}
                size={16}
                className={getStatusColor()}
              />
              <div className="flex-1">
                <div className="text-sm font-medium text-foreground">
                  {syncStatus === "success"
                    ? "All data synced"
                    : syncStatus === "warning"
                    ? "Partial sync"
                    : syncStatus === "error"
                    ? "Sync failed"
                    : "Checking..."}
                </div>
                <div className="text-xs text-muted-foreground">
                  Last updated {getTimeAgo(lastSync)}
                </div>
              </div>
            </div>

            {/* Data Sources */}
            <div className="space-y-2">
              <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Data Sources
              </div>

              {[
                {
                  name: "Fitness Tracker",
                  status: "success",
                  lastSync: "2m ago",
                },
                { name: "Smart Scale", status: "success", lastSync: "1h ago" },
                {
                  name: "Blood Pressure Monitor",
                  status: "warning",
                  lastSync: "2d ago",
                },
                {
                  name: "Manual Entries",
                  status: "success",
                  lastSync: "5m ago",
                },
              ]?.map((source, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-2"
                >
                  <div className="flex items-center space-x-2">
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${
                        source?.status === "success"
                          ? "bg-success"
                          : source?.status === "warning"
                          ? "bg-warning"
                          : "bg-error"
                      }`}
                    ></div>
                    <span className="text-sm text-foreground">
                      {source?.name}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {source?.lastSync}
                  </span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex space-x-2 pt-2 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex-1"
              >
                {isRefreshing ? (
                  <>
                    <Icon
                      name="RefreshCw"
                      size={14}
                      className="animate-spin mr-2"
                    />
                    Syncing...
                  </>
                ) : (
                  <>
                    <Icon name="RefreshCw" size={14} className="mr-2" />
                    Refresh Now
                  </>
                )}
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

export default HealthDataRefreshIndicator;
