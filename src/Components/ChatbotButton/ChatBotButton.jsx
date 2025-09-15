// src/components/ChatbotButton/ChatbotButton.jsx
import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function ChatbotButton() {
  // Replace with your hosted chatbot link
  const chatbotLink = "https://gpt-clone-hqxu.vercel.app/";

  return (
    <a
      href={chatbotLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors z-50"
    >
      <MessageCircle className="w-8 h-8" />
    </a>
  );
}
