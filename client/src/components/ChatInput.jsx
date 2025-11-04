import React, { useState } from 'react';
import { useChatStore } from '../store/useChatStore';
import { motion } from 'framer-motion';
import { Send, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

const ChatInput = () => {
  const [message, setMessage] = useState('');
  const { sendMessage, isSending } = useChatStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    await sendMessage(message);
    setMessage('');
  };

  const handleKeyDown = async (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!isSending && message.trim()) {
        await handleSubmit(e);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 sm:p-6">
      <div className="w-full flex items-stretch gap-3">
        {/* Input 75% */}
        <div className="relative w-3/4">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
            disabled={isSending}
            rows={1}
            className={cn(
              "w-full px-4 py-3 rounded-xl border border-gray-300",
              "focus:ring-2 focus:ring-primary-500 focus:border-transparent",
              "bg-white text-gray-900 placeholder-gray-500",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              "transition-all duration-200",
              // Single-line height with no visible scrollbar
              "h-12 min-h-[3rem] max-h-[3rem] overflow-y-hidden resize-none"
            )}
          />
        </div>
        {/* Button 25% */}
        <div className="w-1/4">
          <motion.button
            type="submit"
            disabled={isSending || !message.trim()}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "w-full h-12 rounded-xl font-semibold",
              "bg-gradient-to-r from-primary-600 to-secondary-600 text-white",
              "hover:shadow-lg transition-all duration-200",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              "flex items-center justify-center gap-2"
            )}
          >
            {isSending ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span className="hidden sm:inline">Sending...</span>
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                <span className="hidden sm:inline">Send</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </form>
  );
};

export default ChatInput;
