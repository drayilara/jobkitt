import React from 'react';
import Message from './Message';

const MessageList = ({messages}) => {
  return (
    <div className="space-y-4">
      {messages.map((message) => (
        <Message key={message.id} content={message.content} role={message.role} />
      ))}
    </div>
  );
};

export default MessageList;