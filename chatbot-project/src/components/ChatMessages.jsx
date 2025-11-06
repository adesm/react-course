import { useEffect, useRef } from "react";
import { ChatMessage } from "./ChatMessage";
import './ChatMessages.css'

function ChatMessages({chatMessages}) {
  const refChatMessages = useRef(null);
  refChatMessages
  useEffect(() => {
    const containerEl = refChatMessages.current
    if (containerEl) {
      containerEl.scrollTop = containerEl.scrollHeight
    }
  }, [chatMessages]);

  return (
    <div className="container-chat" ref={refChatMessages}>
      {chatMessages.map((chat, i) => {
        return (
          <ChatMessage key={i} message={chat.message} sender={chat.sender}/>
        );
      })}
    </div>
  );
}

export default ChatMessages