import React, { useState } from "react";
import Icon from "../../../components2/AppIcon";
import Button from "../../../components2/ui/Button";
import Select from "../../../components2/ui/Select";

const SymptomControlBar = ({ onFilterChange, onExport }) => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTimeRange, setSelectedTimeRange] = useState("7d");
  const [isExporting, setIsExporting] = useState(false);

  //Handle logout
  const handleLogout = () => {
    localStorage.removeItem("token"); // remove jwt
    localStorage.removeItem("user"); // if you store user also (optional)

    window.location.href = "/landing-page"; // redirect
  };

  const categoryOptions = [
    { value: "all", label: "All Categories" },
    { value: "neurological", label: "Neurological" },
    { value: "gastrointestinal", label: "Gastrointestinal" },
    { value: "respiratory", label: "Respiratory" },
    { value: "cardiovascular", label: "Cardiovascular" },
    { value: "musculoskeletal", label: "Musculoskeletal" },
    { value: "dermatological", label: "Dermatological" },
    { value: "psychological", label: "Psychological" },
  ];

  const timeRangeOptions = [
    { value: "7d", label: "Last 7 Days" },
    { value: "30d", label: "Last 30 Days" },
    { value: "90d", label: "Last 90 Days" },
    { value: "6m", label: "Last 6 Months" },
    { value: "1y", label: "Last Year" },
    { value: "all", label: "All Time" },
  ];

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    if (onFilterChange) {
      onFilterChange({ category: value, timeRange: selectedTimeRange });
    }
  };

  const handleTimeRangeChange = (value) => {
    setSelectedTimeRange(value);
    if (onFilterChange) {
      onFilterChange({ category: selectedCategory, timeRange: value });
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      // Simulate export process
      await new Promise((resolve) => setTimeout(resolve, 2000));
      if (onExport) {
        onExport({ category: selectedCategory, timeRange: selectedTimeRange });
      }
    } finally {
      setIsExporting(false);
    }
  };

  const exportOptions = [
    { id: "pdf", name: "PDF Report", icon: "FileText" },
    { id: "csv", name: "CSV Data", icon: "Table" },
    { id: "json", name: "JSON Export", icon: "Code" },
  ];

  return (
    <div className="bg-surface border-b border-border p-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Left Section - Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">
              Filters:
            </span>
          </div>

          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <Select
              options={categoryOptions}
              value={selectedCategory}
              onChange={handleCategoryChange}
              placeholder="Select category"
              className="w-full sm:w-48"
            />

            <Select
              options={timeRangeOptions}
              value={selectedTimeRange}
              onChange={handleTimeRangeChange}
              placeholder="Select time range"
              className="w-full sm:w-40"
            />
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
          {/* Analysis Status */}
          <div className="flex items-center space-x-2 px-3 py-2 bg-muted/30 rounded-lg">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-xs text-muted-foreground">
              Analysis Updated
            </span>
            <span className="text-xs text-foreground font-medium">
              2 min ago
            </span>
          </div>

          {/* Export Dropdown */}
          <div className="relative group">
            <Button
              variant="outline"
              onClick={handleExport}
              disabled={isExporting}
              iconName={isExporting ? "Loader2" : "Download"}
              iconPosition="left"
              className={isExporting ? "animate-spin" : ""}
            >
              {isExporting ? "Exporting..." : "Export"}
            </Button>

            {/* Export Options Dropdown */}
            <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg shadow-modal py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="px-3 py-2 text-xs font-medium text-muted-foreground border-b border-border">
                Export Options
              </div>
              {exportOptions?.map((option) => (
                <button
                  key={option?.id}
                  onClick={() => handleExport(option?.id)}
                  className="w-full flex items-center space-x-3 px-3 py-2 text-sm hover:bg-muted transition-colors text-left"
                >
                  <Icon name={option?.icon} size={16} />
                  <span>{option?.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Refresh Button */}
          {/* <Button
            variant="ghost"
            size="icon"
            onClick={() => window.location?.reload()}
            title="Refresh Analysis"
          >
            <Icon name="RefreshCw" size={16} />
          </Button> */}

          {/* Settings Button */}
          {/* <Button variant="ghost" size="icon" title="Analysis Settings">
            <Icon name="Settings" size={16} />
          </Button> */}
          <Button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600"
          >
            Logout
          </Button>
        </div>
      </div>
      {/* Active Filters Display */}
      {(selectedCategory !== "all" || selectedTimeRange !== "7d") && (
        <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-border">
          <span className="text-xs text-muted-foreground">Active filters:</span>

          {selectedCategory !== "all" && (
            <div className="flex items-center space-x-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
              <span>
                Category:{" "}
                {
                  categoryOptions?.find((c) => c?.value === selectedCategory)
                    ?.label
                }
              </span>
              <button
                onClick={() => handleCategoryChange("all")}
                className="hover:bg-primary/20 rounded p-0.5"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          )}

          {selectedTimeRange !== "7d" && (
            <div className="flex items-center space-x-1 px-2 py-1 bg-secondary/10 text-secondary rounded-md text-xs">
              <span>
                Time:{" "}
                {
                  timeRangeOptions?.find((t) => t?.value === selectedTimeRange)
                    ?.label
                }
              </span>
              <button
                onClick={() => handleTimeRangeChange("7d")}
                className="hover:bg-secondary/20 rounded p-0.5"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              handleCategoryChange("all");
              handleTimeRangeChange("7d");
            }}
            className="text-xs"
          >
            Clear all
          </Button>
        </div>
      )}
    </div>
  );
};

export default SymptomControlBar;
