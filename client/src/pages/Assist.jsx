import React, { useEffect } from 'react';
import ChatMessages from '../components/ChatMessages';
import ChatInput from '../components/ChatInput';
import { useChatStore } from '../store/useChatStore';
import { motion } from 'framer-motion';
import { Bot, Sparkles } from 'lucide-react';

const Assist = () => {
  const { fetchChatHistory } = useChatStore();

  useEffect(() => {
    fetchChatHistory();
  }, [fetchChatHistory]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-lg"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">AI Assistant</h1>
              <p className="text-sm text-white/80">Ask me anything about skills and tests</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Chat Body */}
      <div className="flex-1 overflow-hidden">
        <ChatMessages />
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 bg-white">
        <ChatInput />
      </div>
    </div>
  );
};

export default Assist;
