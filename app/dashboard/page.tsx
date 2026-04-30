'use client';

import { useEffect, useState } from 'react';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';

export default function Dashboard() {
  const [todos, setTodos] = useState<any[]>([]);
  const [title, setTitle] = useState('');

  const fetchTodos = async () => {
    const res = await fetch('/api/todos');
    const data = await res.json();
    setTodos(data);
  };

  const addTodo = async () => {
    if (!title) return alert("Title required");
    await fetch('/api/todos/create', {
      method:'POST',
      body: JSON.stringify({ title })
    });
    setTitle('');
    fetchTodos();
  };

  const toggle = async (todo:any) => {
    await fetch('/api/todos/update', {
      method:'POST',
      body: JSON.stringify({ id: todo.id, completed: !todo.completed })
    });
    fetchTodos();
  };

  const del = async (id:string) => {
    await fetch('/api/todos/delete', {
      method:'POST',
      body: JSON.stringify({ id })
    });
    fetchTodos();
  };

  useEffect(()=>{ fetchTodos(); },[]);

  return (
    <div className="p-10 max-w-xl mx-auto">
      <div className="flex justify-between mb-4">
        <h1 className="text-xl font-bold">Todo App</h1>
        <button onClick={()=>signOut(auth)}>Logout</button>
      </div>

      <div className="flex gap-2 mb-4">
        <input className="border p-2 flex-1" value={title} onChange={e=>setTitle(e.target.value)} />
        <button className="bg-green-500 text-white px-4" onClick={addTodo}>Add</button>
      </div>

      {todos.length === 0 && <p>No todos</p>}

      {todos.map(t=>(
        <div key={t.id} className="flex justify-between border p-2 mb-2">
          <span onClick={()=>toggle(t)} className={t.completed ? "line-through" : ""}>
            {t.title}
          </span>
          <button onClick={()=>del(t.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
