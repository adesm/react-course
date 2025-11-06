import { useState } from 'react'
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import './App.css'

function App() {
  const [chatMessages, setChatMessages] = useState([
    {
      message: 'a',
      sender: 'user'
    },
    {
      message: 'b',
      sender: 'bot'
    }
  ])

  return (
    <div className="container">
      <ChatMessages chatMessages={chatMessages}/>
      <ChatInput chatMessages={chatMessages} setChatMessages={setChatMessages}/>
    </div>
  );
}


export default App
