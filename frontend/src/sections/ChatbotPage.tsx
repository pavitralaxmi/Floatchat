import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
}

const ChatbotPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Hello! How can I help you today?',
      sender: 'assistant',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Static response for every prompt
    setTimeout(() => {
      const staticResponse = `Summary & Insights: Average salinity is likely between 35.04 PSU and 35.11 PSU.

Bayesian Statistical Report: 📊 Bayesian analysis based on 508 data points from 1 unique floats.
- Salinity: Estimated mean of **35.08**.
- The 95% **Credible Interval is [35.04, 35.11]**.

Provenance Trail (Narrative Weaving):
NLU Agent: Extracted structured parameters from query
Output: Success, found: {'time_range': 'August 22 2025', 'variables': ['salinity'], 'location': 'Arabian Sea', 'intent': 'find salinity'}

Geo-RAG Agent: Retrieved candidate profiles via semantic search
Output: Found 10 potential matches.

SQL Agent: Generated SQL query
Output: Query: SELECT longitude, timestamp, platform_id, latitude, salinity FROM argo_data WHERE platform_id IN ('8503','11335','8376','11341','24035','1334','9037','8366','7026','7911') AND DATE(timestamp) = '2025-08-22';`;

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: staticResponse,
        sender: 'assistant',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);
    }, 1000); // Simulate a 1-second delay for response
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="w-full h-full bg-softgrey/5">
      {/* Main Content */}
      <div className="flex flex-col p-6 h-full">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-deepblue">Chatbot</h1>
          <p className="text-gray-600">Ask me anything and I'll try to help!</p>
        </div>

        {/* Chat Container */}
        <div className="flex-1 bg-white rounded-xl shadow-md p-6 mb-4 overflow-y-auto">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                    message.sender === 'user'
                      ? 'bg-aqua text-white'
                      : 'bg-softgrey/30 text-deepblue'
                  }`}
                >
                  <p>{message.content}</p>
                  <div
                    className={`text-xs mt-1 ${
                      message.sender === 'user' ? 'text-white/70' : 'text-gray-500'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[70%] rounded-2xl px-4 py-3 bg-softgrey/30 text-deepblue">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 rounded-full bg-deepblue/40 animate-bounce"></div>
                    <div className="w-2 h-2 rounded-full bg-deepblue/40 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 rounded-full bg-deepblue/40 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="flex items-center bg-white rounded-full shadow-md p-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message here..."
            className="flex-1 px-4 py-2 bg-transparent focus:outline-none text-deepblue"
          />
          <Button
            onClick={handleSendMessage}
            disabled={isLoading || !input.trim()}
            variant="primary"
            className="rounded-full px-4 py-2"
          >
            <span className="mr-2">Send</span>
            <span>➤</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatbotPage;