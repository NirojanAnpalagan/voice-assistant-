
import React, { useRef, useEffect } from 'react';
import { Message as MessageType } from '../types';
import Message from './Message';

interface ChatWindowProps {
  messages: MessageType[];
  isAiResponding: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isAiResponding }) => {
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAiResponding]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.map((msg) => (
        <Message key={msg.id} message={msg} />
      ))}
      {isAiResponding && (
        <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-purple-500 rounded-full flex-shrink-0 flex items-center justify-center">
                <i className="fas fa-robot text-white"></i>
            </div>
            <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-purple-300 rounded-full animate-pulse delay-75"></div>
                <div className="w-2 h-2 bg-purple-300 rounded-full animate-pulse delay-150"></div>
                <div className="w-2 h-2 bg-purple-300 rounded-full animate-pulse delay-300"></div>
            </div>
        </div>
      )}
      <div ref={endOfMessagesRef} />
    </div>
  );
};

export default ChatWindow;
