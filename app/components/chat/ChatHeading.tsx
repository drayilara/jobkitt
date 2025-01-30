import { EditIcon } from "@/app/components/icons/EditIcon";
import { HistoryIcon } from "@/app/components/icons/HistoryIcon";
import {NewChatIcon} from "@/app/components/icons/NewChatIcon";
import { Tooltip } from 'react-tooltip';



const ChatHeading = ({ chatName, setChatName, isEditing, setIsEditing, handleNewChat, messages, handleHistory, handleWideCardModal }) => {
  return (
    <header className="sticky top-0 z-10 bg-white/95 backdrop-blur dark:bg-slate-950/80">

      <div className="px-4 sm:px-6 flex items-center justify-between">
        {/* Left Section - New Chat & History */}
        <div className="flex items-center gap-2">
          <button
            data-tooltip-id="new-chat" data-tooltip-content="New chat"
            className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            onClick={handleNewChat}
          >
            <Tooltip id="new-chat" />
            <NewChatIcon className="w-5 h-5" />
          </button>
          <button
            data-tooltip-id="history" data-tooltip-content="History"
            onClick={handleHistory}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Tooltip id="history" />
            <HistoryIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Middle Section - Editable Chat Name */}
        <div className="flex-1 flex items-center justify-center">
          {isEditing ? (
            <input
              value={chatName}
              onChange={(e) => setChatName(e.target.value)}
              onBlur={() => setIsEditing(false)}
              className="w-[100px] text-center text-sm font-medium bg-transparent rounded-md hover:bg-slate-100 px-4 py-1.5 focus:outline-none focus:ring-1 focus:ring-slate-500 dark:focus:ring-slate-400 transition-colors"
              autoFocus
            />
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
            >
              <span  className="
                        text-sm font-medium
                        block 
                        w-[10ch]  
                        overflow-hidden 
                        text-ellipsis 
                        whitespace-nowrap
                        md:w-auto  
                        md:overflow-visible
                        md:whitespace-normal
                    ">
                {chatName}
              </span>
            </button>
          )}
        </div>

        {/* Right Section - Use Chat Button */}
        <button
        className="
            ml-auto hidden md:block
            px-4 py-1.5
            text-sm font-medium
            rounded-md
            bg-jkitt-purple-500
            text-white
            hover:bg-jkitt-purple-400
            active:bg-jkitt-purple-600
            focus:outline-none
            focus:ring-2
            transition-colors
            shadow-sm
        "
        data-tooltip-id="use-chat" data-tooltip-content="Use chat"
        onClick={handleWideCardModal}
        >
          <Tooltip id="use-chat" />
        Use chat
        </button>

        <button
            onClick={handleWideCardModal}
            type="submit"
            className={`flex md:hidden lg:hidden text-white h-8 w-8 items-center justify-center rounded-full transition-colors transform rotate-90 bg-jkitt-purple-500 hover:bg-jkitt-purple-400`}
            >
            <SendIcon />
            </button>

      </div>
    </header>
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

export default ChatHeading;