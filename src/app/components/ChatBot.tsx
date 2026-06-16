import { useState, useRef } from 'react';
import { Send, Mic, Paperclip } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m the GIC V&V Chat Bot. How can I assist you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setInputValue('');

    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Thank you for your message. I\'m processing your request...',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const fileName = files[0].name;
      const newMessage: Message = {
        id: Date.now().toString(),
        text: `📎 Uploaded file: ${fileName}`,
        sender: 'user',
        timestamp: new Date(),
      };
      setMessages([...messages, newMessage]);
    }
  };

  return (
    <div className="size-full flex items-center justify-center bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 overflow-hidden">
      {/* Flowing background patterns */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-emerald-500/20 via-emerald-400/10 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-tr from-slate-600/30 via-emerald-500/20 to-transparent rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Main Chat Container */}
      <div className="w-full max-w-4xl h-[90vh] bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl flex flex-col overflow-hidden relative z-10">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-700 via-emerald-600 to-slate-700 p-6 flex items-center gap-4 relative overflow-hidden">
          {/* Decorative patterns in header */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-emerald-400/30 via-white/20 to-slate-600/30 rounded-full blur-xl" />
          <div className="absolute top-2 left-8 w-24 h-24 bg-gradient-to-tr from-slate-700/40 via-emerald-500/30 to-white/20 rounded-full blur-lg" />
          
          {/* Robot Icon */}
          <div className="relative z-10">
            <RobotIcon />
          </div>

          {/* Logo and Title */}
          <div className="relative z-10 flex-1">
            <div className="flex items-center gap-3 mb-1">
              <div className="bg-white px-4 py-1 rounded-md">
                <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-slate-700 bg-clip-text text-transparent">
                  GIC
                </span>
              </div>
            </div>
            <h1 className="text-white text-xl font-semibold">
              GIC V&V Chat Bot for Smart Solutions
            </h1>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-slate-50 to-white">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[70%] rounded-2xl px-5 py-3 ${
                  message.sender === 'user'
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white'
                    : 'bg-gradient-to-r from-slate-100 to-slate-200 text-slate-800'
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === 'user' ? 'text-emerald-100' : 'text-slate-500'
                  }`}
                >
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="border-t border-slate-200 bg-white p-4">
          <div className="flex items-center gap-3">
            {/* Text Input */}
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-xl focus:outline-none focus:border-emerald-500 transition-colors bg-white text-slate-800 placeholder:text-slate-400"
              />
            </div>

            {/* File Upload Button */}
            <button
              onClick={handleFileUpload}
              className="p-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
              title="Upload file"
            >
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileChange}
              className="hidden"
              accept="image/*,.pdf,.doc,.docx"
            />

            {/* Microphone Button */}
            <button
              className="p-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
              title="Voice input"
            >
              <Mic className="w-5 h-5" />
            </button>

            {/* Send Button */}
            <button
              onClick={handleSendMessage}
              className="p-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
              title="Send message"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Robot Icon Component
function RobotIcon() {
  return (
    <div className="w-12 h-12 relative">
      {/* Head */}
      <div className="absolute top-2 left-1 w-10 h-7 bg-gradient-to-br from-emerald-400 via-white to-slate-600 rounded-lg border-2 border-white/50">
        {/* Eyes */}
        <div className="flex gap-2 justify-center items-center h-full px-2">
          <div className="w-2 h-2 bg-slate-700 rounded-full" />
          <div className="w-2 h-2 bg-slate-700 rounded-full" />
        </div>
        {/* Antenna */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0.5 h-2 bg-white" />
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-emerald-400 rounded-full border border-white" />
      </div>
      {/* Body */}
      <div className="absolute top-9 left-2 w-8 h-3 bg-gradient-to-br from-slate-600 via-emerald-500 to-white rounded-sm border-2 border-white/50" />
    </div>
  );
}
