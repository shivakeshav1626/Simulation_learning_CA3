"use client"
import {useState} from 'react'

export default function ContactForm(){
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [message,setMessage] = useState('')
  const [status,setStatus] = useState(null)

  async function handleSubmit(e){
    e.preventDefault()
    setStatus('sending')
    try{
      const res = await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,message})})
      if(res.ok){
        setStatus('sent')
        setName('');setEmail('');setMessage('')
      } else {
        setStatus('error')
      }
    }catch(err){
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Contact</h2>
      <label>Name</label>
      <input value={name} onChange={e=>setName(e.target.value)} required />
      <label>Email</label>
      <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
      <label>Message</label>
      <textarea rows={6} value={message} onChange={e=>setMessage(e.target.value)} required />
      <button type="submit">Send</button>
      {status === 'sending' && <p style={{color:'#666'}}>Sending…</p>}
      {status === 'sent' && <p style={{color:'green'}}>Message sent — check server console.</p>}
      {status === 'error' && <p style={{color:'red'}}>Error sending message.</p>}
    </form>
  )
}
