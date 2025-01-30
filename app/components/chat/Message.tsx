import React from 'react';
import { marked } from 'marked';

const Message = ({ content, role }) => {
  const isUser = role === 'user';

  // Function to convert URLs in the content to clickable links
  const renderContentWithLinks = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.split(urlRegex).map((part, index) => {
      if (part.match(urlRegex)) {
        return (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline"
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };

  const htmlContent = marked(content);

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <p
        className={`max-w-full break-words p-3 rounded-lg ${
          isUser ? 'bg-jkitt-purple-500 text-white' : 'bg-jkitt-neutral-300 text-jkitt-dark-500'
        }`}
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    </div>
  );
};

export default Message;