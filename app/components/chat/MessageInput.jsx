import React from 'react';

const MessageInput = ({handleSubmit, handleInputChange, input}) => {

  return (
    <div className="flex items-center">
      <input
        type="text"
        className="flex-1 p-2 border border-jkitt-neutral-300 rounded-l-lg"
        placeholder="Type your message..."
        value={input}
        onChange={handleInputChange}
      />
      <button
        type="submit"
        className="bg-jkitt-purple-500 text-white px-4 py-2 rounded-r-lg"
        onClick={handleSubmit}
      >
        Send
      </button>
    </div>
  );
};

export default MessageInput;