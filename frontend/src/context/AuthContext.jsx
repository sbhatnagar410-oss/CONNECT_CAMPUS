import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user,setUser] = useState(null); const [loading,setLoading] = useState(true);
  useEffect(() => { if (localStorage.getItem('cp_token')) api.get('/auth/me').then(r=>setUser(r.data.user)).catch(()=>localStorage.removeItem('cp_token')).finally(()=>setLoading(false)); else setLoading(false); },[]);
  const login = async (data, path='/auth/login') => { const r=await api.post(path,data); localStorage.setItem('cp_token',r.data.token); setUser(r.data.user); return r.data.user; };
  const logout = () => { localStorage.removeItem('cp_token'); setUser(null); };
  const refresh = async () => { const r=await api.get('/auth/me'); setUser(r.data.user); };
  return <AuthContext.Provider value={{user,loading,login,logout,refresh}}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
