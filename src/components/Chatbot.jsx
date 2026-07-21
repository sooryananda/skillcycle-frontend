import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Minus, Maximize2, Send, RotateCcw, Bot, User, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Predefined rule-based Q&A
const RULE_RESPONSES = [
  {
    keywords: ["skillcycle", "what is", "about"],
    answer: "🌿 **SkillCycle** is an eco-friendly platform designed to promote a circular economy. We connect community members so they can buy pre-loved goods, sell creations, offer repair and teaching services, and book stalls for the upcoming Sunday Flea Market. Our goal is to close the loop and share skills!"
  },
  {
    keywords: ["buy", "buyer", "purchase", "shopping"],
    answer: "🛍️ To buy items on SkillCycle, go to the [Marketplace](/marketplace). You will find various categories. Every listing is scanned by our AI image authenticity checker so you can shop with complete trust! Click the item to see details and contact the seller."
  },
  {
    keywords: ["sell", "seller", "listing", "post"],
    answer: "🏷️ Want to declutter or list your crafts? Click the **Post an Item / Service** button in the navbar (or visit [Create Listing](/listings/create)). You can choose to sell a product or list a service. You can even run an AI authenticity check on your images beforehand to boost trust!"
  },
  {
    keywords: ["assessment", "skill test", "test", "quiz", "recommendation"],
    answer: "📝 Unsure what flea market opportunity fits you best? Take our [Skill Assessment](/skill-assessment)! Answer a few simple questions about your education, skills, interests, and hobbies, and we'll calculate your top matching opportunities instantly."
  },
  {
    keywords: ["book", "stall", "slot", "booking", "reserve"],
    answer: "📅 Setting up a booth at the next Sunday Flea Market is easy! Head to [Book a Slot](/slots/book) to reserve your date and location. To view your active and confirmed bookings, check out [Market Slots](/slots)."
  },
  {
    keywords: ["register", "signup", "create account", "join"],
    answer: "👤 To join the community, go to the [Registration Page](/register). Step 1 asks you to choose your primary role: **Browser** (buying & exploring), **Seller/Creator** (listing items), or **Skill & Service Creator** (offering services). Step 2 collects your contact details to complete setup!"
  },
  {
    keywords: ["login", "signin", "auth", "credential"],
    answer: "🔑 If you already have an account, visit the [Login Page](/login). Enter your email and password, and we will redirect you to your custom dashboard based on your registered role!"
  },
  {
    keywords: ["marketplace", "sunday market", "flea market", "market"],
    answer: "🎪 The **Sunday Flea Market** is a neighborhood-driven circular market. Members book physical slots to sell goods or offer local services in person. Explore active flea market slots at [Market Slots](/slots) or check out products at the [Marketplace](/marketplace)."
  },
  {
    keywords: ["hello", "hi", "hey", "greetings", "help"],
    answer: "👋 Hello there! I'm your SkillCycle Assistant. How can I help you today? You can ask me about:\n\n• **SkillCycle** circular mission\n• **Buying & Selling** on the marketplace\n• **Stall Booking** for Sunday markets\n• **Skill Assessment** matching test\n• **Registration & Login** steps"
  }
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "init",
      sender: "bot",
      text: "Hello! I am your SkillCycle helper. 🌿 I can guide you through the Sunday Flea Market, Stall Booking, Skill Assessment, Buying, Selling, and registration or login processes. What would you like to know?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  // Scroll to bottom on new messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const getSmartReply = (query) => {
    const cleanQuery = query.toLowerCase();
    
    // Find matching response based on keywords
    for (const res of RULE_RESPONSES) {
      if (res.keywords.some(keyword => cleanQuery.includes(keyword))) {
        return res.answer;
      }
    }
    
    // Fallback response
    return "💡 I couldn't find a direct match for that query. I can help you with:\n• **SkillCycle** mission\n• **Buying & Selling**\n• **Stall Booking**\n• **Skill Assessment**\n• **Registration & Login**\n\nTry rephrasing or clicking one of the quick options below!";
  };

  const handleSend = async (textToSend) => {
    const userMsgText = textToSend || input;
    if (!userMsgText.trim()) return;

    if (!textToSend) setInput("");

    // Add user message
    const userMsg = {
      id: Date.now().toString(),
      sender: "user",
      text: userMsgText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);

    // Trigger Typing Animation
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(async () => {
      let botReplyText = "";
      
      // Try to check API keys (OpenAI / Gemini env variables)
      const openaiKey = import.meta.env.VITE_OPENAI_API_KEY;
      const geminiKey = import.meta.env.VITE_GEMINI_API_KEY;

      if (geminiKey) {
        try {
          const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                contents: [{ parts: [{ text: `You are a helpful customer service chatbot for SkillCycle (an eco-friendly circular economy platform where neighbors buy/sell/repair pre-loved items and book Sunday flea market slots). Answer this user query concisely: "${userMsgText}"` }] }]
              })
            }
          );
          const data = await response.json();
          botReplyText = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
        } catch (e) {
          console.error("Gemini API call failed, falling back to rules...", e);
        }
      } else if (openaiKey) {
        try {
          const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${openaiKey}`
            },
            body: JSON.stringify({
              model: "gpt-3.5-turbo",
              messages: [
                { role: "system", content: "You are a helpful customer service chatbot for SkillCycle (an eco-friendly circular economy platform where neighbors buy/sell/repair pre-loved items and book Sunday flea market slots)." },
                { role: "user", content: userMsgText }
              ]
            })
          });
          const data = await response.json();
          botReplyText = data.choices?.[0]?.message?.content || "";
        } catch (e) {
          console.error("OpenAI API call failed, falling back to rules...", e);
        }
      }

      // If no API key or API call failed, use Rule-based engine
      if (!botReplyText) {
        botReplyText = getSmartReply(userMsgText);
      }

      const botMsg = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: botReplyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, botMsg]);
    }, 850);
  };

  const handleQuickOption = (optionText) => {
    handleSend(optionText);
  };

  const handleReset = () => {
    setMessages([
      {
        id: "init",
        sender: "bot",
        text: "Hello! I am your SkillCycle helper. 🌿 I can guide you through the Sunday Flea Market, Stall Booking, Skill Assessment, Buying, Selling, and registration or login processes. What would you like to know?",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Helper to render message text containing markdown style links [text](url)
  const renderMessageContent = (text) => {
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(text)) !== null) {
      // Add plain text before match
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }
      
      const linkText = match[1];
      const linkUrl = match[2];

      // Add clickable react-router or external link
      parts.push(
        <button
          key={match.index}
          onClick={() => {
            if (linkUrl.startsWith("/")) {
              navigate(linkUrl);
              setIsOpen(false); // auto-close chatbot on navigation
            } else {
              window.open(linkUrl, "_blank");
            }
          }}
          className="text-green-700 font-bold hover:underline cursor-pointer bg-transparent border-0 p-0 inline align-baseline"
        >
          {linkText}
        </button>
      );
      lastIndex = linkRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts.length > 0 ? parts : text;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div
          className={`bg-white rounded-3xl shadow-2xl border border-slate-150 flex flex-col overflow-hidden transition-all duration-300 mb-4 ${
            isMaximized
              ? "w-[90vw] md:w-[600px] h-[80vh] md:h-[650px]"
              : "w-[85vw] sm:w-[360px] h-[500px]"
          }`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-teal-700 text-white p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Bot className="w-4.5 h-4.5 text-green-200" />
              </div>
              <div>
                <p className="font-extrabold text-sm tracking-tight flex items-center gap-1.5">
                  SkillCycle Assistant
                  <span className="w-2 h-2 rounded-full bg-green-400 inline-block animate-ping"></span>
                </p>
                <p className="text-[10px] text-green-100 font-medium">Online Helper</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {/* Reload Button */}
              <button
                onClick={handleReset}
                title="Restart Chat"
                className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-white transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              {/* Maximize/Minimize Toggle */}
              <button
                onClick={() => setIsMaximized(!isMaximized)}
                title={isMaximized ? "Restore Size" : "Maximize Chat"}
                className="hidden sm:flex w-8 h-8 rounded-lg hover:bg-white/10 items-center justify-center text-white transition cursor-pointer"
              >
                {isMaximized ? <Minus className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>

              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                title="Close Chat"
                className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
            {messages.map((msg) => {
              const isBot = msg.sender === "bot";
              return (
                <div key={msg.id} className={`flex items-start gap-2.5 ${isBot ? "" : "flex-row-reverse"}`}>
                  {/* Avatar bubble */}
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] uppercase font-bold shrink-0 ${
                      isBot ? "bg-green-100 text-green-700 border border-green-200" : "bg-green-600 text-white"
                    }`}
                  >
                    {isBot ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                  </div>

                  {/* Message Bubble */}
                  <div className="flex flex-col max-w-[75%]">
                    <div
                      className={`px-3.5 py-2.5 text-xs font-medium leading-relaxed shadow-xs ${
                        isBot
                          ? "bg-white text-slate-800 rounded-2xl rounded-tl-xs border border-slate-100"
                          : "bg-green-600 text-white rounded-2xl rounded-tr-xs"
                      }`}
                    >
                      {/* Handle text rendering (with bold and custom links support) */}
                      {typeof msg.text === "string" ? (
                        <div className="whitespace-pre-line">
                          {renderMessageContent(msg.text)}
                        </div>
                      ) : (
                        msg.text
                      )}
                    </div>
                    <span className={`text-[9px] text-gray-400 mt-1 font-semibold ${isBot ? "" : "text-right"}`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex items-start gap-2.5">
                <div className="w-7 h-7 rounded-full bg-green-100 text-green-700 border border-green-200 flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-tl-xs flex items-center gap-1 shadow-xs">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Options Suggestions */}
          {!isTyping && (
            <div className="p-3 border-t border-slate-100 bg-white flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none select-none">
              <button
                onClick={() => handleQuickOption("what is SkillCycle")}
                className="px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 rounded-full text-[10px] font-bold border border-green-150 transition cursor-pointer"
              >
                🌿 What is SkillCycle?
              </button>
              <button
                onClick={() => handleQuickOption("how to buy")}
                className="px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 rounded-full text-[10px] font-bold border border-green-150 transition cursor-pointer"
              >
                🛍️ How do I Buy/Sell?
              </button>
              <button
                onClick={() => handleQuickOption("book stall")}
                className="px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 rounded-full text-[10px] font-bold border border-green-150 transition cursor-pointer"
              >
                📅 Book Sunday Stall
              </button>
              <button
                onClick={() => handleQuickOption("take skill assessment")}
                className="px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 rounded-full text-[10px] font-bold border border-green-150 transition cursor-pointer"
              >
                📝 Take Assessment
              </button>
            </div>
          )}

          {/* Input Footer Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 border-t border-slate-100 bg-white flex gap-2 items-center"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me a question..."
              className="flex-1 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-green-400 transition"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="w-8.5 h-8.5 rounded-xl bg-green-600 hover:bg-green-700 text-white flex items-center justify-center transition disabled:opacity-40 cursor-pointer shadow-xs"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl hover:scale-105 transition transform cursor-pointer border border-green-500 relative animate-bounce"
        style={{ animationDuration: "3s" }}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>
    </div>
  );
}
