import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, HeartHandshake, Trash2 } from "lucide-react";
import { getSmartReply } from "@/data/diary-ai";

interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export default function DiaryPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem("ai-diary");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: "welcome",
        sender: "ai",
        text: "Assalamu Alaikum. This is your private space. How is your heart feeling today? Pour it out here, and find comfort in the words of Allah.",
        timestamp: new Date().toISOString()
      }
    ];
  });
  
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem("ai-diary", JSON.stringify(messages));
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: input.trim(),
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking delay (1.5 seconds)
    setTimeout(() => {
      const aiReply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "ai",
        text: getSmartReply(userMessage.text),
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, aiReply]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearHistory = () => {
    if (confirm("Are you sure you want to clear your entire diary history?")) {
      setMessages([{
        id: "welcome",
        sender: "ai",
        text: "Assalamu Alaikum. This is your private space. How is your heart feeling today? Pour it out here, and find comfort in the words of Allah.",
        timestamp: new Date().toISOString()
      }]);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <div className="pt-6 pb-4 px-4 bg-card/80 backdrop-blur-md border-b border-border shadow-sm flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center shrink-0">
            <HeartHandshake size={20} className="text-purple-500" />
          </div>
          <div>
            <h1 className="font-arabic text-lg font-bold text-foreground leading-none">Talk to Allah</h1>
            <p className="text-[11px] text-muted-foreground mt-1">Private AI spiritual diary</p>
          </div>
        </div>
        <button 
          onClick={handleClearHistory}
          className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded-full hover:bg-destructive/10"
          title="Clear History"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 pb-24">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex flex-col max-w-[85%] ${msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"}`}
            >
              <div 
                className={`p-4 rounded-3xl whitespace-pre-wrap leading-relaxed shadow-sm text-sm md:text-base ${
                  msg.sender === "user" 
                    ? "bg-primary text-primary-foreground rounded-br-sm" 
                    : "bg-card border border-border text-foreground rounded-bl-sm"
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[10px] text-muted-foreground mt-1.5 px-2">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 mr-auto bg-card border border-border px-4 py-3 rounded-3xl rounded-bl-sm w-fit"
          >
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-card/90 backdrop-blur-md border-t border-border p-4 pb-8 shrink-0 absolute bottom-0 left-0 right-0 max-w-lg mx-auto">
        <div className="relative flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Write your feelings here..."
            className="w-full bg-background border border-border rounded-3xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none max-h-32 min-h-[50px] shadow-sm"
            rows={1}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="absolute right-2 bottom-1.5 p-2 bg-primary text-primary-foreground rounded-full shadow-md active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center"
          >
            <Send size={16} className="ml-0.5" />
          </button>
        </div>
        <p className="text-[10px] text-center text-muted-foreground mt-3 px-4">
          This diary is 100% private and stored only on your device. The AI provides comforting responses based on the Quran and Sunnah.
        </p>
      </div>
    </div>
  );
}
