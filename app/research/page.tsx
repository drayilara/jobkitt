"use client";
import MessageList from "@/app/components/chat/MessageList";
import MessageInput from "@/app/components/chat/MessageInput";
import { useEffect, useRef, useState } from 'react';
import { useChat } from 'ai/react';
import ChatHeading from "@/app/components/chat/ChatHeading";
import useUser from "@/app/hooks/useUser";
import { useRouter, useSearchParams } from "next/navigation";
import { createNewChat, updateChatMessages, fetchChatMessages, fetchUserChats, updateChatField } from "@/app/lib/db";
import _ from "lodash";
import { useGlobalContext } from "@/app/context/GlobalContext";
import ListModal from "@/app/components/shared/ListModal";
import WideCardModal from "@/app/components/shared/WideCardModal"
import useAI from "@/app/hooks/useAI";
import PricingModal from "@/app/components/shared/PricingConversion";
import toast from "react-hot-toast";
import { updateUser } from "@/app/lib/db";


const ChatWindow = () => {
  const { messages, input, handleInputChange, handleSubmit, setMessages, isLoading } = useChat({ api: "/api/research/chat"});
  const messagesContainerRef = useRef(null);
  const [isEditing, setIsEditing] = useState(false);
  const [chatName, setChatName] = useState("");
  const {user} = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [modalOpen, setModalOpen] = useState(false);
  const {
    chats,
    newChatCreated,
    setChats,
    setNewChatCreated,
    openPricingModal,
    setOpenPricingModal,
  } = useGlobalContext();
  const [isNewChat, setIsNewChat] = useState(false);
  const [isWideCardModalOpen, setIsWideCardModalOpen] = useState(false);
  const { canUseAI, remainingCredits } = useAI();

  const handleHistory = () => {
    setModalOpen(true);
  }

   const handleNewChat = async () => {
    if (user) {
      try {
        if(messages.length === 0) {
          return;
        }
        const newChatId = await createNewChat(user.uid);
        setMessages([])
        setChatName("");
        setNewChatCreated((prev) => !prev);
        setIsNewChat(true);
        router.push(`/research?chatId=${newChatId}`);
      } catch (error) {
        console.error("Failed to create new chat:", error);
      }
    }
  };

   const handleChatSelect = (chat) => {
    setModalOpen(false);
    setChatName(chat.name);
    router.push(`/research?chatId=${chat.id}`);
  };

   
   const debouncedUpdateMessages = useRef(
    _.debounce(async (chatId, messages) => {
      try {
        await updateChatMessages(chatId, messages);
        console.log("Messages updated in the database");
      } catch (error) {
        console.error("Failed to update messages in the database:", error);
      }
    }, 2000)
   ).current;
  
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [messages]);

    useEffect(() => {
    if (user && messages.length > 0) {
      const chatId = searchParams.get('chatId');
      if (chatId) {
        debouncedUpdateMessages(chatId, messages);
      }
    }
  }, [messages, user, searchParams]);

  useEffect(() => {
    const fetchMessages = async () => {
      if (user) {
        const chatId = searchParams.get('chatId');
        if (chatId) {
          try {
            const fetchedMessages = await fetchChatMessages(chatId);
            setMessages(fetchedMessages);
          } catch (error) {
            console.error("Failed to fetch messages:", error);
          }
        }
      }
    };

    fetchMessages();
  }, [user, searchParams]);

    useEffect(() => {
    const fetchChats = async () => {
      if (user) {
        try {
          const userChats = await fetchUserChats(user.uid);
          /* @ts-ignore */
          setChatName(userChats[0].name);
          setChats(userChats);
        } catch (error) {
          console.error("Failed to fetch user chats:", error);
        }
      }
    };

    fetchChats();
  }, [user, newChatCreated]);

   useEffect(() => {
    const fetchChatName = async () => {
      if (isNewChat && !isLoading && messages.length === 2) {
        try {
          const response = await fetch('/api/research/naming', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ messages }),
          });

          if (!response.ok) {
            throw new Error('Failed to fetch chat name');
          }

          const reader = response.body.getReader();
          const decoder = new TextDecoder('utf-8');
          let result = '';

          const processStream = async () => {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              result += decoder.decode(value, { stream: true });
              setChatName(result.trim());
            }
          };

          await processStream();
          await updateChatField(searchParams.get('chatId'), "name", result.trim());
          setNewChatCreated((prev) =>!prev);
          setIsNewChat(false);
        } catch (error) {
          console.error("Failed to fetch chat name:", error);
        }
      }
    };

    fetchChatName();
  }, [isLoading, messages]);

  const handleUseChat = () => {
      router.push(`/resume-builder/dashboard?chatId=${searchParams.get('chatId')}`)
  }

  const handleClosePricingModal = () => {
    setOpenPricingModal(false);
  };


  return (
    <div className="flex flex-col h-screen w-full">
      <style jsx global>{`
        body {
          overflow: hidden;
        }
      `}</style>
      <ChatHeading
        chatName={chatName}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        setChatName={setChatName}
        handleNewChat={handleNewChat}
        messages={messages}
        handleHistory={handleHistory}
        handleWideCardModal={() => setIsWideCardModalOpen(true)}
      />

      {/* Scrollable Content Area */}
      <div
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto px-4 pt-8 pb-[160px]"
      >
        <div className="max-w-4xl mx-auto">
          <MessageList messages={messages} />
        </div>
      </div>

      {/* Sticky Input Container */}
      <div className="sticky bottom-0 bg-white/90 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto p-4 w-full">
          <div className="relative">
            <MessageInput
              input={input}
              handleSubmit={async () => {
                if (!canUseAI) {
                  toast.error(
                    "You do not have sufficient credits to use AI. Please upgrade your plan."
                  );
                  setTimeout(() => {
                    setOpenPricingModal(true);
                  }, 2000);
                  return;
                }
                handleSubmit();
                const credits = remainingCredits - 1;
                await updateUser(user.uid, "aiCredits", credits);
              }}
              handleInputChange={handleInputChange}
            />
            <small className="block text-center text-gray-500 text-xs mt-2">
              AI can make mistakes. Check important information
            </small>
          </div>
        </div>
      </div>

      <ListModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Select a Chat"
        items={chats}
        onSelect={handleChatSelect}
      />

      <PricingModal
        open={openPricingModal}
        handleClose={handleClosePricingModal}
      />

      <WideCardModal
        open={isWideCardModalOpen}
        onClose={() => setIsWideCardModalOpen(false)}
        onClick={handleUseChat}
      />
    </div>
  );
};

export default ChatWindow;