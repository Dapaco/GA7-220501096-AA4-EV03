import React, { useState } from 'react'

/**
 * ChecklistItem - items inside a checklist. Supports add/check/edit/delete items.
 * Props:
 * - checklist: object { id, title, items: [ { id, text, done } ] }
 * - onUpdate(updatedChecklist)
 */
export default function ChecklistItem({ checklist, onUpdate }) {
  const [items, setItems] = useState(checklist.items || [])
  const [text, setText] = useState('')

  // Keep local items in sync when parent checklist changes (e.g. edit title)
  React.useEffect(() => {
    setItems(checklist.items || [])
  }, [checklist.items])

  function persist(updatedItems) {
    const updated = { ...checklist, items: updatedItems }
    setItems(updatedItems)
    onUpdate(updated)
  }

  function handleAddItem(e) {
    e.preventDefault()
    const t = text.trim()
    if (!t) return
    const newItem = { id: Date.now(), text: t, done: false }
    const updated = [...items, newItem]
    persist(updated)
    setText('')
  }

  function toggleDone(id) {
    const updated = items.map(it => it.id === id ? { ...it, done: !it.done } : it)
    persist(updated)
  }

  function removeItem(id) {
    const updated = items.filter(it => it.id !== id)
    persist(updated)
  }

  function editItem(id) {
    const newText = prompt('Editar item:')
    if (newText == null) return
    const trimmed = newText.trim()
    if (!trimmed) return alert('Texto no válido')
    const updated = items.map(it => it.id === id ? { ...it, text: trimmed } : it)
    persist(updated)
  }

  return (
    <div style={{marginTop:10}}>
      <form onSubmit={handleAddItem} className="row">
        <input type="text" placeholder="Nueva tarea..." value={text} onChange={e => setText(e.target.value)} />
        <button type="submit">Agregar</button>
      </form>

      <ul style={{marginTop:8}}>
        {items.map(it => (
          <li key={it.id} style={{display:'flex', alignItems:'center', gap:8, marginBottom:6}}>
            <input type="checkbox" checked={!!it.done} onChange={() => toggleDone(it.id)} />
            <span className={it.done ? 'item-done' : ''}>{it.text}</span>
            <div style={{marginLeft:'auto'}}>
              <button onClick={() => editItem(it.id)}>Editar</button>
              <button onClick={() => removeItem(it.id)} style={{marginLeft:8}}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
