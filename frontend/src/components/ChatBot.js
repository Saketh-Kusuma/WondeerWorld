import React, { useState, useRef, useEffect } from 'react';
import { X, Send, MessageCircle } from 'lucide-react';
import { chatbotResponses } from '../mock';
import { motion, AnimatePresence } from 'framer-motion';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm WonderBot, your virtual park assistant! Ask me about rides, tickets, shows, or anything else!",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (inputValue.trim() === '') return;

    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);
    setInputValue('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(inputValue);
      const botMessage = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 800);
  };

  const getBotResponse = (question) => {
    const lowerQuestion = question.toLowerCase();
    
    // Find matching response
    const match = chatbotResponses.find(item => 
      lowerQuestion.includes('toddler') || lowerQuestion.includes('kid') ? item.question.includes('toddler') :
      lowerQuestion.includes('hour') || lowerQuestion.includes('time') || lowerQuestion.includes('open') ? item.question.includes('hours') :
      lowerQuestion.includes('fastlane') || lowerQuestion.includes('skip') ? item.question.includes('FastLane') :
      lowerQuestion.includes('show') || lowerQuestion.includes('parade') || lowerQuestion.includes('firework') ? item.question.includes('shows') :
      lowerQuestion.includes('food') || lowerQuestion.includes('dining') || lowerQuestion.includes('restaurant') ? item.question.includes('dining') :
      false
    );

    if (match) {
      return match.answer;
    }

    return "That's a great question! For detailed information, please check our website sections or call us at 1-800-WONDER. I can help with rides, tickets, shows, and dining info!";
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const quickQuestions = [
    "What are the best rides for toddlers?",
    "What are the park hours?",
    "Tell me about the FastLane Pass",
    "What shows are available?"
  ];

  return (
    <>
      {/* Chat Button */}
      <motion.button
        className="chat-button"
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
      >
        <MessageCircle size={28} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chat-window"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="chat-header">
              <div className="chat-header-content">
                <div className="chat-avatar">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h3 className="chat-title">WonderBot</h3>
                  <p className="chat-status">Online • Ready to help</p>
                </div>
              </div>
              <button className="chat-close" onClick={() => setIsOpen(false)}>
                <X size={24} />
              </button>
            </div>

            {/* Messages */}
            <div className="chat-messages">
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  className={`message ${message.sender}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="message-content">
                    {message.text}
                  </div>
                  <span className="message-time">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </motion.div>
              ))}
              
              {/* Quick Questions */}
              {messages.length === 1 && (
                <div className="quick-questions">
                  <p className="quick-questions-title">Quick questions:</p>
                  {quickQuestions.map((q, index) => (
                    <motion.button
                      key={index}
                      className="quick-question-btn"
                      onClick={() => {
                        setInputValue(q);
                        setTimeout(() => handleSend(), 100);
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {q}
                    </motion.button>
                  ))}
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="chat-input-container">
              <input
                type="text"
                className="chat-input"
                placeholder="Ask me anything..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button className="chat-send" onClick={handleSend}>
                <Send size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;