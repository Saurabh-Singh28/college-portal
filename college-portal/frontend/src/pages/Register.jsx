import React, {useState, useContext} from 'react'
import axios from 'axios'
import AuthContext from '../context/AuthContext'

export default function Register(){
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [name,setName] = useState('');
  const {login} = useContext(AuthContext);

  async function handle(e){
    e.preventDefault();
    const res = await axios.post(`${import.meta.env.VITE_API_URL||'http://localhost:4000'}/api/auth/register`, {email,password,name});
    login({token: res.data.accessToken, role: res.data.role});
  }

  return (
    <form onSubmit={handle} className="max-w-md">
      <h2 className="text-xl mb-4">Register</h2>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="input mb-2 block" />
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="input mb-2 block" />
      <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="input mb-4 block" />
      <button className="btn bg-green-600 text-white px-4 py-2">Register</button>
    </form>
  )
}
