import React, {createContext, useState, useEffect} from 'react'
import axios from 'axios'

const AuthContext = createContext();

export function AuthProvider({children}){
  const [user, setUser] = useState(null);

  useEffect(()=>{
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if(token){
      setUser({token, role});
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  },[])

  const login = ({token, role}) => {
    localStorage.setItem('token', token);
    localStorage.setItem('role', role);
    setUser({token, role});
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  const logout = ()=>{ localStorage.removeItem('token'); localStorage.removeItem('role'); setUser(null); }

  return <AuthContext.Provider value={{user, login, logout}}>{children}</AuthContext.Provider>
}

export default AuthContext;
