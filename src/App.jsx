import React, { useEffect, useState } from 'react'
import ChecklistList from './components/ChecklistList'
import ChecklistForm from './components/ChecklistForm'


export default function App() {
  const STORAGE_KEY = 'checklists_v1'

  const [checklists, setChecklists] = useState([])
  const [editing, setEditing] = useState(null) 


  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        setChecklists(JSON.parse(raw))
      } catch (e) {
        console.error('Error parsing stored checklists', e)
      }
    }
  }, [])


  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checklists))
  }, [checklists])


  function handleAdd(title) {
    const newChecklist = {
      id: Date.now(),
      title: title.trim(),
      items: []
    }
    setChecklists(prev => [newChecklist, ...prev])
  }
  function handleUpdate(updated) {
    setChecklists(prev => prev.map(c => c.id === updated.id ? updated : c))
    setEditing(null)
  }


  function handleDelete(id) {
    setChecklists(prev => prev.filter(c => c.id !== id))
  }

  return (
    <div className="container">
      <h1>Listas de Chequeo</h1>
      <div className="small">Módulo frontend - React (persistencia local)</div>
      <hr style={{margin:'12px 0'}}/>
      <ChecklistForm onAdd={handleAdd} editing={editing} onUpdate={handleUpdate} />
      <ChecklistList
        checklists={checklists}
        onEdit={setEditing}
        onDelete={handleDelete}
        onUpdate={handleUpdate}
      />
    </div>
  )
}
