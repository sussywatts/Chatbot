import { Mic, Paperclip, Send, Settings, X, FileText } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

export function ChatInterface() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm the GIC V&V Chat Bot. How can I assist you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [isParameterModalOpen, setIsParameterModalOpen] = useState(false);
  const [objectSearch, setObjectSearch] = useState("");
  const [parameters, setParameters] = useState<string[]>([]);

  // Mock parameter database
  const parameterDatabase: Record<string, string[]> = {
    user: ["id", "name", "email", "role", "status", "created_at", "updated_at"],
    vehicle: ["vin", "make", "model", "year", "color", "mileage", "fuel_type"],
    order: ["order_id", "customer_id", "total_amount", "status", "shipping_address", "payment_method"],
    product: ["product_id", "name", "description", "price", "stock_quantity", "category"],
    sensor: ["sensor_id", "type", "location", "value", "unit", "timestamp", "status"],
    test: ["test_id", "name", "status", "start_time", "end_time", "result", "parameters"],
  };

  const handleSend = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: message,
        sender: "user",
        timestamp: new Date(),
      };
      setMessages([...messages, newMessage]);
      setMessage("");

      // Simulate bot response
      setTimeout(() => {
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: "Thank you for your message. I'm processing your request...",
          sender: "bot",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
      }, 1000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleParameterSearch = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      const searchTerm = objectSearch.toLowerCase().trim();
      const foundParams = parameterDatabase[searchTerm] || [];
      setParameters(foundParams);

      if (foundParams.length === 0 && searchTerm) {
        setParameters(["No parameters found for this object"]);
      }
    }
  };

  const handleParameterButtonClick = () => {
    setIsParameterModalOpen(true);
    setObjectSearch("");
    setParameters([]);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#1f2937] via-[#374151] to-[#1f2937] p-8">
      {/* Phone-like Container */}
      <div className="relative w-full max-w-md h-[800px] bg-white rounded-[32px] shadow-2xl overflow-hidden border-8 border-[#1f2937]">
        {/* Decorative Pattern Background - Top Left */}
        <div className="absolute top-0 left-0 w-64 h-64 pointer-events-none overflow-hidden z-10">
          <svg
            className="absolute -top-10 -left-10"
            width="300"
            height="300"
            viewBox="0 0 300 300"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Flowing pattern shapes */}
            <path
              d="M0,75 Q37,37 75,75 T150,75 Q187,112 225,75 T300,75 L300,0 L0,0 Z"
              fill="#10B981"
              fillOpacity="0.1"
            />
            <path
              d="M0,112 Q56,75 112,112 T225,112 Q281,150 300,112 L300,0 L0,0 Z"
              fill="#374151"
              fillOpacity="0.15"
            />
            <path
              d="M0,60 Q45,30 90,60 T180,60 Q225,90 270,60 T300,60 L300,0 L0,0 Z"
              fill="white"
              fillOpacity="0.05"
            />
            <circle cx="60" cy="60" r="30" fill="#10B981" fillOpacity="0.08" />
            <circle cx="105" cy="90" r="22" fill="#374151" fillOpacity="0.1" />
            <circle cx="150" cy="45" r="37" fill="white" fillOpacity="0.03" />
          </svg>

          {/* Tiny Robot Icon */}
          <div className="absolute top-8 left-8">
            <svg
              width="40"
              height="40"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Robot head */}
              <rect
                x="14"
                y="16"
                width="20"
                height="18"
                rx="2"
                fill="#374151"
                stroke="#10B981"
                strokeWidth="1.5"
              />
              {/* Antenna */}
              <line x1="24" y1="16" x2="24" y2="12" stroke="#10B981" strokeWidth="1.5" />
              <circle cx="24" cy="11" r="2" fill="#10B981" />
              {/* Eyes */}
              <circle cx="19" cy="23" r="2" fill="#10B981" />
              <circle cx="29" cy="23" r="2" fill="#10B981" />
              {/* Mouth */}
              <line x1="20" y1="29" x2="28" y2="29" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
              {/* Body */}
              <rect
                x="16"
                y="34"
                width="16"
                height="10"
                rx="1"
                fill="#10B981"
                fillOpacity="0.3"
                stroke="white"
                strokeWidth="1"
              />
              {/* Arms */}
              <rect x="10" y="36" width="6" height="2" rx="1" fill="#374151" />
              <rect x="32" y="36" width="6" height="2" rx="1" fill="#374151" />
            </svg>
          </div>
        </div>

        {/* Main Chat Container */}
        <div className="flex flex-col h-full bg-white relative">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#374151] via-[#10B981] to-[#374151] p-4 shadow-lg relative z-20">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {/* GIC Logo */}
                <div className="bg-white rounded-lg p-2 shadow-md">
                  <div className="text-lg font-bold bg-gradient-to-r from-[#10B981] to-[#374151] bg-clip-text text-transparent">
                    GIC
                  </div>
                </div>
                {/* Chat Name */}
                <div>
                  <h1 className="text-sm font-semibold text-white">
                    GIC V&V Chat Bot for ***{" "}
                    <span className="inline-block w-3 h-0.5 bg-white/60 mx-1 align-middle"></span>
                    <span className="inline-block w-4 h-0.5 bg-white/60 mx-1 align-middle"></span>
                    <span className="inline-block w-4 h-0.5 bg-white/60 mx-1 align-middle"></span>.
                  </h1>
                  <p className="text-xs text-white/80 mt-0.5">
                    Verification & Validation Assistant
                  </p>
                </div>
              </div>

              {/* Guidelines Button */}
              <Button
                onClick={() => navigate("/guidelines")}
                className="bg-white/10 hover:bg-white/20 border-2 border-white/30 rounded-lg h-10 w-10 p-0 transition-all flex-shrink-0"
                title="View Guidelines"
              >
                <FileText className="h-5 w-5 text-white" />
              </Button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 bg-gradient-to-b from-gray-50 to-white">
            <div className="space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {/* Bot Avatar Icon */}
                  {msg.sender === "bot" && (
                    <div className="flex-shrink-0 mr-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center shadow-md">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 48 48"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          {/* Robot head */}
                          <rect
                            x="14"
                            y="18"
                            width="20"
                            height="16"
                            rx="2"
                            fill="white"
                            fillOpacity="0.9"
                          />
                          {/* Antenna */}
                          <line x1="24" y1="18" x2="24" y2="14" stroke="white" strokeWidth="2" />
                          <circle cx="24" cy="13" r="2" fill="white" />
                          {/* Eyes */}
                          <circle cx="19" cy="24" r="1.5" fill="#374151" />
                          <circle cx="29" cy="24" r="1.5" fill="#374151" />
                          {/* Mouth */}
                          <line x1="20" y1="29" x2="28" y2="29" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>
                  )}

                  <div
                    className={`max-w-[75%] rounded-2xl px-3 py-2 shadow-md ${
                      msg.sender === "user"
                        ? "bg-gradient-to-br from-[#10B981] to-[#059669] text-white"
                        : "bg-white border-2 border-[#374151]/10 text-[#374151]"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        msg.sender === "user" ? "text-white/70" : "text-gray-400"
                      }`}
                    >
                      {msg.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t-2 border-[#10B981]/20 bg-white p-3 shadow-lg">
            <div className="flex items-center gap-2">
              {/* File Upload Button */}
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-xl border-2 border-[#374151]/20 hover:border-[#10B981] hover:bg-[#10B981]/10 transition-all flex-shrink-0"
                onClick={() => {
                  // File upload logic
                  const input = document.createElement("input");
                  input.type = "file";
                  input.accept = "image/*,.pdf,.doc,.docx";
                  input.click();
                }}
              >
                <Paperclip className="h-4 w-4 text-[#374151]" />
              </Button>

              {/* Text Input */}
              <div className="flex-1 relative">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="h-10 pr-3 rounded-xl border-2 border-[#374151]/20 focus:border-[#10B981] focus:ring-[#10B981] bg-gray-50/50 placeholder:text-gray-400 text-sm"
                />
              </div>

              {/* Microphone Button */}
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-xl border-2 border-[#374151]/20 hover:border-[#10B981] hover:bg-[#10B981]/10 transition-all flex-shrink-0"
                onClick={() => {
                  // Voice input logic
                  alert("Voice input activated");
                }}
              >
                <Mic className="h-4 w-4 text-[#374151]" />
              </Button>

              {/* Parameter Button */}
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-xl border-2 border-[#374151]/20 hover:border-[#10B981] hover:bg-[#10B981]/10 transition-all flex-shrink-0"
                onClick={handleParameterButtonClick}
              >
                <Settings className="h-4 w-4 text-[#374151]" />
              </Button>

              {/* Send Button */}
              <Button
                onClick={handleSend}
                className="h-10 w-10 rounded-xl bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white shadow-md transition-all flex-shrink-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>

            {/* Helper Text */}
            <p className="text-xs text-gray-400 mt-2 text-center">
              Upload files, type, or use voice input
            </p>
          </div>

          {/* Parameter Modal */}
          {isParameterModalOpen && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 z-30">
              <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm max-h-[600px] flex flex-col">
                {/* Modal Header */}
                <div className="flex items-center justify-between p-4 border-b-2 border-[#10B981]/20">
                  <h2 className="text-lg font-semibold text-[#374151]">
                    Object Parameters
                  </h2>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 hover:bg-[#10B981]/10"
                    onClick={() => setIsParameterModalOpen(false)}
                  >
                    <X className="h-5 w-5 text-[#374151]" />
                  </Button>
                </div>

                {/* Search Input */}
                <div className="p-4">
                  <Input
                    value={objectSearch}
                    onChange={(e) => setObjectSearch(e.target.value)}
                    onKeyPress={handleParameterSearch}
                    placeholder="Enter object name (e.g., user, vehicle, sensor)..."
                    className="h-10 rounded-xl border-2 border-[#374151]/20 focus:border-[#10B981] focus:ring-[#10B981] bg-gray-50/50 placeholder:text-gray-400 text-sm"
                  />
                  <p className="text-xs text-gray-400 mt-2">
                    Press Enter to search
                  </p>
                </div>

                {/* Parameters List */}
                {parameters.length > 0 && (
                  <div className="flex-1 overflow-y-auto p-4 pt-0">
                    <h3 className="text-sm font-semibold text-[#374151] mb-3">
                      Available Parameters:
                    </h3>
                    <div className="space-y-2">
                      {parameters.map((param, index) => (
                        <div
                          key={index}
                          className="bg-gradient-to-r from-[#10B981]/10 to-[#10B981]/5 border-l-4 border-[#10B981] p-3 rounded-lg"
                        >
                          <p className="text-sm font-medium text-[#374151]">
                            {param}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Empty State */}
                {parameters.length === 0 && objectSearch === "" && (
                  <div className="flex-1 flex items-center justify-center p-8">
                    <div className="text-center">
                      <Settings className="h-12 w-12 text-[#10B981]/30 mx-auto mb-3" />
                      <p className="text-sm text-gray-400">
                        Enter an object name to view its parameters
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
