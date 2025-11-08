import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Icon from "../AppIcon";
import Button from "./Button";

const Sidebar = ({ isCollapsed = false, onToggleCollapse }) => {
  const [isAIExpanded, setIsAIExpanded] = useState(true);
  const location = useLocation();

  const navigationItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: "LayoutDashboard",
      description: "Health overview and insights",
    },
    {
      name: "AI Health Assistant",
      icon: "Bot",
      description: "AI-powered health guidance",
      isExpandable: true,
      subItems: [
        { name: "AI Chat", path: "/ai-assistant/chat", icon: "MessageCircle" },
        {
          name: "Symptom Analyzer",
          path: "/ai-symptom-analyzer",
          icon: "Stethoscope",
        },
      ],
    },
    {
      name: "Nutrition",
      path: "/nutrition",
      icon: "Apple",
      description: "Meal planning and analytics",
    },
    {
      name: "Wellness Tracking",
      path: "/wellness",
      icon: "Activity",
      description: "Comprehensive health metrics",
    },
    {
      name: "Health Reports",
      path: "/reports",
      icon: "FileText",
      description: "Detailed analytics and trends",
    },
  ];

  const isActivePath = (path) => {
    if (!path) return false;
    if (path === "/ai-assistant/chat") {
      return (
        location?.pathname === "/ai-assistant" ||
        location?.pathname === "/ai-assistant/chat"
      );
    }
    return location?.pathname === path;
  };

  const isAISection = () => {
    return (
      location?.pathname?.startsWith("/ai-assistant") ||
      location?.pathname === "/ai-symptom-analyzer"
    );
  };

  const handleAIToggle = () => {
    if (!isCollapsed) {
      setIsAIExpanded(!isAIExpanded);
    }
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-40 h-screen bg-surface border-r border-border transition-all duration-300 ${
          isCollapsed ? "w-16" : "w-60"
        } hidden lg:block`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center h-16 px-4 border-b border-border">
            <Link to="/dashboard" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name="Heart" size={20} color="white" />
              </div>
              {!isCollapsed && (
                <span className="text-xl font-semibold text-foreground">
                  HealthMate
                </span>
              )}
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navigationItems?.map((item, index) => (
              <div key={index}>
                {item?.isExpandable ? (
                  <div>
                    <button
                      onClick={handleAIToggle}
                      className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-muted group ${
                        isAISection()
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon name={item?.icon} size={20} />
                        {!isCollapsed && <span>{item?.name}</span>}
                      </div>
                      {!isCollapsed && (
                        <Icon
                          name="ChevronDown"
                          size={16}
                          className={`transition-transform duration-200 ${
                            isAIExpanded ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </button>

                    {!isCollapsed && isAIExpanded && (
                      <div className="ml-6 mt-2 space-y-1">
                        {item?.subItems?.map((subItem) => (
                          <Link
                            key={subItem?.path}
                            to={subItem?.path}
                            className={`flex items-center space-x-3 p-2 rounded-lg text-sm transition-all duration-200 hover:bg-muted ${
                              isActivePath(subItem?.path)
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            <Icon name={subItem?.icon} size={16} />
                            <span>{subItem?.name}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={item?.path}
                    className={`flex items-center space-x-3 p-3 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-muted group ${
                      isActivePath(item?.path)
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    title={isCollapsed ? item?.name : ""}
                  >
                    <Icon name={item?.icon} size={20} />
                    {!isCollapsed && (
                      <div className="flex-1">
                        <div>{item?.name}</div>
                        {item?.description && (
                          <div className="text-xs opacity-70 mt-0.5">
                            {item?.description}
                          </div>
                        )}
                      </div>
                    )}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Health Data Sync Status */}
          {!isCollapsed && (
            <div className="px-4 py-4 border-t border-border">
              <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <div className="flex-1">
                  <div className="text-xs font-medium text-foreground">
                    Data Synced
                  </div>
                  <div className="text-xs text-muted-foreground">
                    2 minutes ago
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="w-6 h-6">
                  <Icon name="RefreshCw" size={12} />
                </Button>
              </div>
            </div>
          )}

          {/* Settings */}
          <div className="px-4 py-4 border-t border-border">
            <Link
              to="/settings"
              className={`flex items-center space-x-3 p-3 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-muted ${
                location?.pathname === "/settings"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              title={isCollapsed ? "Settings" : ""}
            >
              <Icon name="Settings" size={20} />
              {!isCollapsed && <span>Settings</span>}
            </Link>
          </div>

          {/* Collapse Toggle */}
          {onToggleCollapse && (
            <div className="px-4 py-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleCollapse}
                className="w-full"
              >
                <Icon
                  name={isCollapsed ? "ChevronRight" : "ChevronLeft"}
                  size={16}
                />
              </Button>
            </div>
          )}
        </div>
      </aside>
      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-surface border-t border-border lg:hidden">
        <div className="flex items-center justify-around py-2">
          <Link
            to="/dashboard"
            className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
              location?.pathname === "/dashboard"
                ? "text-primary"
                : "text-muted-foreground"
            }`}
          >
            <Icon name="LayoutDashboard" size={20} />
            <span className="text-xs">Dashboard</span>
          </Link>

          <Link
            to="/ai-assistant"
            className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
              isAISection() ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <Icon name="Bot" size={20} />
            <span className="text-xs">AI Assistant</span>
            {isAISection() && (
              <div className="w-1 h-1 bg-primary rounded-full"></div>
            )}
          </Link>

          <Link
            to="/nutrition"
            className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
              location?.pathname === "/nutrition"
                ? "text-primary"
                : "text-muted-foreground"
            }`}
          >
            <Icon name="Apple" size={20} />
            <span className="text-xs">Nutrition</span>
          </Link>

          <Link
            to="/wellness"
            className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
              location?.pathname === "/wellness"
                ? "text-primary"
                : "text-muted-foreground"
            }`}
          >
            <Icon name="Activity" size={20} />
            <span className="text-xs">Wellness</span>
          </Link>

          <Link
            to="/reports"
            className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
              location?.pathname === "/reports"
                ? "text-primary"
                : "text-muted-foreground"
            }`}
          >
            <Icon name="FileText" size={20} />
            <span className="text-xs">Reports</span>
          </Link>
        </div>
      </nav>
    </>
  );
};

export default Sidebar;
