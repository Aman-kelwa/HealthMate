import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Icon from "../AppIcon";
import Button from "./Button";

const AIChatContextSwitcher = ({ className = "" }) => {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);

  const chatModes = [
    {
      id: "general",
      name: "General Health Chat",
      path: "/ai-assistant/chat",
      icon: "MessageCircle",
      description: "Ask questions about health, wellness, and lifestyle",
      color: "text-primary",
    },
    {
      id: "symptoms",
      name: "Symptom Analyzer",
      path: "/ai-symptom-analyzer",
      icon: "Stethoscope",
      description: "Analyze symptoms with AI-powered insights",
      color: "text-accent",
    },
  ];

  const getCurrentMode = () => {
    if (location?.pathname === "/ai-symptom-analyzer") {
      return chatModes?.find((mode) => mode?.id === "symptoms");
    }
    return chatModes?.find((mode) => mode?.id === "general");
  };

  const currentMode = getCurrentMode();

  return (
    <div className={`relative ${className}`}>
      {/* Desktop Horizontal Tabs */}
      <div className="hidden md:flex bg-muted rounded-lg p-1 space-x-1">
        {chatModes?.map((mode) => (
          <Link
            key={mode?.id}
            to={mode?.path}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              currentMode?.id === mode?.id
                ? "bg-surface text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-surface/50"
            }`}
          >
            <Icon
              name={mode?.icon}
              size={16}
              className={currentMode?.id === mode?.id ? mode?.color : ""}
            />
            <span>{mode?.name}</span>
          </Link>
        ))}
      </div>
      {/* Mobile Dropdown */}
      <div className="md:hidden">
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full justify-between"
        >
          <div className="flex items-center space-x-2">
            <Icon
              name={currentMode?.icon}
              size={16}
              className={currentMode?.color}
            />
            <span className="truncate">{currentMode?.name}</span>
          </div>
          <Icon
            name="ChevronDown"
            size={16}
            className={`transition-transform duration-200 ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </Button>

        {isExpanded && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-modal py-2 z-50">
            {chatModes?.map((mode) => (
              <Link
                key={mode?.id}
                to={mode?.path}
                onClick={() => setIsExpanded(false)}
                className={`flex items-start space-x-3 px-4 py-3 hover:bg-muted transition-colors ${
                  currentMode?.id === mode?.id ? "bg-muted/50" : ""
                }`}
              >
                <Icon name={mode?.icon} size={20} className={mode?.color} />
                <div className="flex-1">
                  <div className="font-medium text-sm text-foreground">
                    {mode?.name}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {mode?.description}
                  </div>
                </div>
                {currentMode?.id === mode?.id && (
                  <Icon
                    name="Check"
                    size={16}
                    className="text-primary mt-0.5"
                  />
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
      {/* Context Indicator */}
      <div className="mt-3 p-3 bg-muted/30 rounded-lg border border-border/50">
        <div className="flex items-start space-x-3">
          <Icon
            name={currentMode?.icon}
            size={16}
            className={`${currentMode?.color} mt-0.5`}
          />
          <div className="flex-1">
            <div className="text-sm font-medium text-foreground">
              {currentMode?.name}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {currentMode?.description}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChatContextSwitcher;
