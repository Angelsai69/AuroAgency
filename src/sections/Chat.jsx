
import { useState } from "react"

export default function Chat(){
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState("")

  const send = () => {
    if(!input) return
    setMessages([...messages, {role:"user", content:input}])
    setInput("")
  }

  return (
    <section style={{padding:"80px 20px"}}>
      <h2>AI Consultant</h2>
      <div style={{margin:"20px 0"}}>
        {messages.map((m,i)=>(
          <div key={i}>{m.content}</div>
        ))}
      </div>
      <input value={input} onChange={e=>setInput(e.target.value)} />
      <button onClick={send}>Send</button>
    </section>
  )
}
