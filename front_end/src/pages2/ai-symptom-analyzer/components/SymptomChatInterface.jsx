import React, { useState, useRef, useEffect } from "react";
import Icon from "../../../components2/AppIcon";
import Button from "../../../components2/ui/Button";
import Input from "../../../components2/ui/Input";

const SymptomChatInterface = ({ onSymptomSubmit, isAnalyzing }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "ai",
      content:
        "Hello! I'm your AI Health Assistant. I can help analyze your symptoms and provide insights. Please describe what you're experiencing, including when it started, severity, and any related symptoms.",
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
    },
  ]);

  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!inputValue?.trim() || isAnalyzing) return;

    const userMessage = {
      id: Date.now(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      const aiData = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptom: inputValue }),
      }).then((res) => res.json());

      const aiResponse = {
        id: Date.now() + 1,
        type: "ai",
        content: `🧠 **AI Health Analysis**  
Condition: ${aiData?.potential_conditions?.[0]?.condition || "Unknown"}  
Probability: ${aiData?.potential_conditions?.[0]?.probability || "N/A"}%  
Severity: ${aiData?.potential_conditions?.[0]?.severity || "N/A"}  
Description: ${
          aiData?.potential_conditions?.[0]?.description ||
          "No description provided."
        }

Confidence: ${aiData?.confidence_level || 80}%  
Next Steps: ${
          aiData?.next_steps || "Consult a doctor for professional evaluation."
        }`,

        timestamp: new Date(),
        confidence: aiData?.confidence_level || 85,
        analysisType: "symptom_assessment",
      };
      console.log("AI RES: ", aiResponse);
      console.log("AI DATA : ", aiData);

      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 2,
          type: "ai",
          content:
            "⚠️ Sorry, I encountered an issue analyzing your symptoms. Please try again later.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
      if (onSymptomSubmit) onSymptomSubmit(inputValue);
    }
  };

  const quickSymptoms = [
    "Headache for 2 days",
    "Feeling tired lately",
    "Stomach pain after meals",
    "Difficulty sleeping",
    "Joint stiffness in morning",
  ];

  const formatTime = (date) => {
    return date?.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="flex flex-col h-full bg-surface rounded-lg border border-border">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
            <Icon name="Stethoscope" size={20} color="white" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">
              AI Symptom Analyzer
            </h3>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span>Online & Ready</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon">
            <Icon name="MoreVertical" size={16} />
          </Button>
        </div>
      </div>
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages?.map((message) => (
          <div
            key={message?.id}
            className={`flex ${
              message?.type === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] ${
                message?.type === "user" ? "order-2" : "order-1"
              }`}
            >
              {message?.type === "ai" && (
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
                    <Icon name="Bot" size={12} color="white" />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    AI Assistant
                  </span>
                  {message?.confidence && (
                    <span className="text-xs bg-success/10 text-success px-2 py-0.5 rounded-full">
                      {message?.confidence}% confidence
                    </span>
                  )}
                </div>
              )}

              <div
                className={`rounded-lg p-3 ${
                  message?.type === "user"
                    ? "bg-primary text-primary-foreground ml-4"
                    : "bg-muted text-foreground"
                }`}
              >
                <p className="text-sm whitespace-pre-line">
                  {message?.content}
                </p>
                <div
                  className={`text-xs mt-2 ${
                    message?.type === "user"
                      ? "text-primary-foreground/70"
                      : "text-muted-foreground"
                  }`}
                >
                  {formatTime(message?.timestamp)}
                </div>
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="max-w-[80%]">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-6 h-6 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
                  <Icon name="Bot" size={12} color="white" />
                </div>
                <span className="text-xs text-muted-foreground">
                  AI Assistant is analyzing...
                </span>
              </div>
              <div className="bg-muted rounded-lg p-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
      {/* Quick Symptoms */}
      {messages?.length <= 1 && (
        <div className="px-4 pb-2">
          <div className="text-xs text-muted-foreground mb-2">
            Quick examples:
          </div>
          <div className="flex flex-wrap gap-2">
            {quickSymptoms?.map((symptom, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => setInputValue(symptom)}
                className="text-xs"
              >
                {symptom}
              </Button>
            ))}
          </div>
        </div>
      )}
      {/* Input Area */}
      <div className="p-4 border-t border-border">
        <form onSubmit={handleSubmit} className="flex space-x-2">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Describe your symptoms in detail..."
              value={inputValue}
              onChange={(e) => setInputValue(e?.target?.value)}
              disabled={isAnalyzing}
              className="border-0 bg-muted focus:bg-surface"
            />
          </div>
          <Button
            type="submit"
            disabled={!inputValue?.trim() || isAnalyzing}
            iconName={isAnalyzing ? "Loader2" : "Send"}
            size="icon"
            className={isAnalyzing ? "animate-spin" : ""}
          ></Button>
        </form>

        <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
          <span>Press Enter to send</span>
          <div className="flex items-center space-x-1">
            <Icon name="Shield" size={12} />
            <span>HIPAA Compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SymptomChatInterface;
