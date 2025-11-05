import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Theme } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

interface ChatbotProps {
  theme: Theme;
}

const Chatbot: React.FC<ChatbotProps> = ({ theme }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'bot', text: 'Hey! How can I help you build your retro site today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { colors } = theme;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const botResponse = await sendMessageToGemini(input);
      const botMessage: ChatMessage = { sender: 'bot', text: botResponse };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: ChatMessage = { sender: 'bot', text: "Oops, something went wrong. Please try again." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[50vh] min-h-[300px]">
      <div className="flex-grow overflow-y-auto p-2 space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
                className={`max-w-xs lg:max-w-md px-3 py-2 rounded-lg`}
                style={{
                    backgroundColor: msg.sender === 'user' ? colors.userChatBubble : colors.botChatBubble,
                    color: msg.sender === 'user' ? colors.userChatText : colors.botChatText,
                }}
            >
              <p className="text-sm break-words">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-xs lg:max-w-md px-3 py-2 rounded-lg" style={{ backgroundColor: colors.botChatBubble, color: colors.botChatText}}>
              <div className="flex items-center space-x-1">
                 <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                 <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                 <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-.5s]"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="mt-4 flex">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask for ideas..."
          className="flex-grow p-2 focus:outline-none"
          style={{
             borderTop: `2px solid ${colors.borderDark}`,
             borderLeft: `2px solid ${colors.borderDark}`,
             borderBottom: `2px solid ${colors.borderLight}`,
             borderRight: `2px solid ${colors.borderLight}`,
             backgroundColor: colors.contentBg,
             color: colors.textPrimary,
          }}
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={isLoading}
          className="w-20 px-4 py-2 hover:bg-gray-400 active:border-t-black active:border-l-black active:border-b-white active:border-r-white"
          style={{
            background: colors.buttonBg,
            color: colors.textPrimary,
            borderTop: `2px solid ${colors.borderLight}`,
            borderLeft: `2px solid ${colors.borderLight}`,
            borderRight: `2px solid ${colors.borderDark}`,
            borderBottom: `2px solid ${colors.borderDark}`,
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chatbot;