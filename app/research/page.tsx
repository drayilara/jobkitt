"use client";
import MessageList from "@/app/components/chat/MessageList";
import MessageInput from "@/app/components/chat/MessageInput";
import { useChat } from 'ai/react';

const ChatWindow = () => {
  const { messages, input, handleInputChange, handleSubmit } = useChat({ api: "/api/research/chat"});

  return (
    <div className="flex flex-col h-screen bg-jkitt-neutral-50 rounded-lg shadow-lg">
      <div className="flex-1 overflow-y-auto p-4">
        <MessageList messages={messages}/>
      </div>
      <div className="p-4 border-t border-jkitt-neutral-200 fixed bottom-0 w-max bg-jkitt-neutral-50">
        <MessageInput input={input} handleSubmit={handleSubmit} handleInputChange={handleInputChange}/>
      </div>
    </div>
  );
};

export default ChatWindow;
