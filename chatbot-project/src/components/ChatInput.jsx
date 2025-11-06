import { useState } from "react";
import { Chatbot } from "supersimpledev";
import './ChatInput.css'

export function ChatInput({chatMessages, setChatMessages}) {
  const [text, setText] = useState('')

  function saveInputText(event) {
    setText(event.target.value);
  }

  function sendMessage() {
    const newMessages = [
      ...chatMessages,
      {
        message: text,
        sender: 'user'
      }
    ]

    const response = Chatbot.getResponse(text);

    setChatMessages([
      ...newMessages,
      {
        message: response,
        sender: 'bot'
      }
    ])

    setText('')
  }

  return (
    <div className="container-input">
      <input className="chat-input" placeholder="Send a message to Chatbot" size="30" onChange={saveInputText} value={text}/>
      <button className="send-button" onClick={sendMessage}>Send</button>
    </div>
  );
}