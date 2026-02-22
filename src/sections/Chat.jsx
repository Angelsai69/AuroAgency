
import { useState } from "react"

export default function Chat(){
  const [msg,setMsg]=useState("")
  return (
    <div>
      <input value={msg} onChange={e=>setMsg(e.target.value)} />
      <button>Send</button>
    </div>
  )
}
