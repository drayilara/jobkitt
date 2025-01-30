import React from 'react';


const MessageInput = ({ handleSubmit, handleInputChange, input }) => {
  const isInputEmpty = input.trim() === '';

   const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (!isInputEmpty) handleSubmit(event);
    }
  };

  return (
    <div className="flex items-center rounded-xl border gap-2 p-2 w-full mb-1 shadow-md bg-white">
      <textarea
        type="text"
        className="flex-1 p-2 outline-none border-0 rounded-lg focus:ring-0 focus:outline-none focus:border-0 resize-none"
        placeholder="Ask anything"
        value={input}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown} 
        rows={1}
      />
      <button
        type="submit"
        className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
          isInputEmpty ? 'bg-gray-400 text-white' : 'bg-jkitt-purple-500 text-white'
        }`}
        onClick={handleSubmit}
        disabled={isInputEmpty}
      >
        <SendIcon />
      </button>
    </div>
  );
};

const SendIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15.1918 8.90615C15.6381 8.45983 16.3618 8.45983 16.8081 8.90615L21.9509 14.049C22.3972 14.4953 22.3972 15.2189 21.9509 15.6652C21.5046 16.1116 20.781 16.1116 20.3347 15.6652L17.1428 12.4734V22.2857C17.1428 22.9169 16.6311 23.4286 15.9999 23.4286C15.3688 23.4286 14.8571 22.9169 14.8571 22.2857V12.4734L11.6652 15.6652C11.2189 16.1116 10.4953 16.1116 10.049 15.6652C9.60265 15.2189 9.60265 14.4953 10.049 14.049L15.1918 8.90615Z"
      fill="currentColor"
    />
  </svg>
);

export default MessageInput;
