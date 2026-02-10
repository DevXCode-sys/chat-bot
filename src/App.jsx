import React from "react"
import './App.css'

function ChatInput({ chatMessages, setChatMessages }) {

  const [message, setMessage] = React.useState('');

  function handleInput(event) {
    setMessage(event.target.value)
  }

  function handleSend() {

    if (message.trim() === '') {
      return
    }
    
    setChatMessages(prev => [
      ...prev,
      {
        message: message,
        sender: 'user',
        id: crypto.randomUUID()
      }
    ])

    setMessage('')

    async function handleRobotResponse() {

      try {
        const response = await fetch('http://localhost:5000/api/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ message })
        })

        if (!response.ok) {
          throw new Error('Failed to fetch response')
        }
        const data = await response.json()
        setChatMessages(prev => [
          ...prev,
          {
            message: data.reply,
            sender: 'robot',
            id: crypto.randomUUID()
          }
        ])
      }
      catch (error) {
        console.log(error)
      }
    }

    handleRobotResponse()

  }

  function handleKeydown(event) {
    if (event.key === 'Enter') {
      handleSend()
    }
  }

  return (
    <>
      <input type="text" placeholder="Type your message..." value={message} onChange={handleInput} onKeyDown={handleKeydown} />
      <button onClick={handleSend}>Send</button>
    </>
  )
}


function ChatMessages({ message, sender }) {
  return (
    <>
      <div className={`chat-message ${sender}-container`}>
        <div className={sender === 'robot' ? 'robot' : 'user'}>
          {sender === 'robot' ? <img src="/robot.png" /> : null}
          <p>{message}</p>
          {sender === 'user' ? <img src="/user.png" /> : null}
        </div>
      </div>
    </>

  )
}

function ChatMessage({ chatMessages }) {
  return (
    <>
      {chatMessages.map((item) => {
        return (
          <ChatMessages message={item.message} sender={item.sender} key={item.id} />
        )
      })}
    </>
  )
}


export default function App() {


  const [chatMessages, setChatMessages] = React.useState([]);

  return (
    <>
      <div className="total-container">

        <div className="chat-input-container">
          <ChatInput chatMessages={chatMessages} setChatMessages={setChatMessages} />
        </div>

        <div className="chat-container">
          <ChatMessage chatMessages={chatMessages} />
        </div>

      </div>
    </>
  )
}