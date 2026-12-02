import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import ChatHeader from "./chat/ChatHeader";
import MessageList from "./chat/MessageList";
import ChatInput from "./chat/ChatInput";
import ConversationStarters from "./chat/ConversationStarters";

import useChatHistory from "../hooks/useChatHistory";
import useChatSocket from "../hooks/useChatSocket";
import useConversationStarters from "../hooks/useConversationStarters";
import useChatUsers from "../hooks/useChatUsers";

export default function Chat() {
  const { userId: targetUserID } = useParams();
  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  // User data
  const { currentUsers, targetUser } = useChatUsers(targetUserID);

  // Chat history
  const {
    messages,
    setMessages,
    isLoadingHistory,
    historyError,
    historyTargetId,
    getChatHistory,
  } = useChatHistory(currentUsers?._id, targetUserID);

  // Socket communication
  const { sendMessage } = useChatSocket(
    currentUsers?._id,
    targetUserID,
    setMessages,
  );

  // AI conversation starters
  const { starters, isLoadingStarters, startersError, generateStarters } =
    useConversationStarters(targetUserID);

  // Send message
  const handleSend = () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    const sent = sendMessage(trimmedMessage);

    if (sent) {
      setMessage("");
    }
  };

  const isHistoryReady = !isLoadingHistory && historyTargetId === targetUserID;

  return (
    <main className="flex h-dvh min-h-0 flex-col overflow-hidden bg-slate-50 font-sans text-slate-900">
      {/* Chat header */}
      <ChatHeader
        targetUser={targetUser}
        targetUserID={targetUserID}
        onBack={() => navigate(-1)}
      />

      {/* Messages */}
      <MessageList
        messages={messages}
        currentUserId={currentUsers?._id}
        currentUser={currentUsers}
        targetUser={targetUser}
        isLoading={!isHistoryReady}
        error={historyError}
        onRetry={getChatHistory}
      />

      {/* AI conversation starters */}
      {isHistoryReady && !historyError && messages.length === 0 && (
        <ConversationStarters
          starters={starters}
          isLoading={isLoadingStarters}
          error={startersError}
          onGenerate={generateStarters}
          onPick={setMessage}
        />
      )}

      {/* Message composer */}
      <ChatInput
        message={message}
        setMessage={setMessage}
        onSend={handleSend}
      />
    </main>
  );
}
