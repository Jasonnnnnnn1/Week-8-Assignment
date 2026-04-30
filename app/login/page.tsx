'use client';

import { useState } from 'react';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      window.location.href = '/dashboard';
    } catch (e:any) {
      alert(e.message);
    }
  };

  const googleLogin = async () => {
    await signInWithPopup(auth, googleProvider);
    window.location.href = '/dashboard';
  };

  return (
    <div className="flex flex-col gap-3 p-10 max-w-sm mx-auto">
      <h1 className="text-2xl font-bold">Login</h1>
      <input className="border p-2" placeholder="email" onChange={e=>setEmail(e.target.value)} />
      <input className="border p-2" type="password" onChange={e=>setPassword(e.target.value)} />
      <button className="bg-blue-500 text-white p-2" onClick={login}>Login</button>
      <button className="bg-red-500 text-white p-2" onClick={googleLogin}>Login with Google</button>
    </div>
  );
}
