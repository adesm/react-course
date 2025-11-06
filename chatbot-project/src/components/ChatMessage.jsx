import robot from '../assets/robot.jpg'
import ava from '../assets/ava.png'
import './ChatMessage.css'

export function ChatMessage({ message, sender }) {
  return (
    <div className={sender === 'bot' ? 'chat-left' : 'chat-right'}>
      {sender === 'bot' && (
        <img src={robot} className="chat-ava"/>
      )}
      <div className="chat-message">{message}</div>
      {sender === 'user' && (
        <img src={ava} className="chat-ava"/>
      )}
    </div>
  );
}